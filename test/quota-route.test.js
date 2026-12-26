// 宿主只读额度路由：走 typertGateway 的只读远程，失败一律 {ok:false}。
import assert from 'node:assert/strict'
import { Readable } from 'node:stream'
import test from 'node:test'

const QUOTA = '/plugins/dsh-connect-credits/quota'
const NOW = Date.parse('2026-12-02T02:00:00Z')
const routes = new Map()
const calls = []
const logs = []
let gateway = null
const ctx = {
  logger: { info(message) { logs.push(message) }, warn(message) { logs.push(message) } },
  effect(task) { task() },
  get(name) { return name === 'typertGateway' ? gateway : null },
  inject(names, factory) {
    factory({
      effect: task => task(),
      connection: { admit: () => ({ peer: { id: 'operator', ctx: {}, async dispose() {} } }) },
      webServer: { register(route) { routes.set(route.path, route.handler); return () => {} } }
    })
  }
}
const { apply } = await import('../index.js')
apply(ctx)
logs.length = 0

function usage() {
  return {
    rolling: { status: 'ok', percent: 62, resetsAt: '2026-12-02T03:52:00Z' },
    weekly: { status: 'ok', percent: 47, resetsAt: '2026-12-05T02:00:00Z' },
    monthly: { status: 'ok', percent: 73, resetsAt: '2026-12-14T02:00:00Z' }
  }
}

async function call(method = 'GET') {
  const handler = routes.get(QUOTA)
  assert.ok(handler, 'quota 路由没有注册')
  const req = Readable.from([])
  req.method = method
  let status = 0
  let text = ''
  await new Promise(resolve => {
    handler(req, { writeHead(code) { status = code }, end(payload) { text = payload; resolve() } })
  })
  return { status, json: text ? JSON.parse(text) : null }
}

async function withClock(fn) {
  const real = Date.now
  Date.now = () => NOW
  try { return await fn() } finally { Date.now = real }
}

test('没装 typertGateway 时 GET 返回 {ok:false}，不记日志', async () => {
  gateway = null
  const result = await call()
  assert.deepEqual(result, { status: 200, json: { ok: false } })
  assert.deepEqual(logs, [])
})

test('invoke 抛错或返回 ok:false 都降级成 {ok:false}', async () => {
  gateway = { invoke() { throw new Error('offline') } }
  assert.deepEqual((await call()).json, { ok: false })
  gateway = { invoke: async () => ({ ok: false, error: 'rate-limited' }) }
  assert.deepEqual((await call()).json, { ok: false })
  assert.deepEqual(logs, [])
})

test('invoke 参数固定，成功返回 windows/monthlyHigh 契约字段', async () => {
  calls.length = 0
  gateway = { invoke: async args => { calls.push(args); return { ok: true, value: usage() } } }
  const result = await withClock(() => call())
  assert.equal(result.status, 200)
  assert.deepEqual(result.json, {
    ok: true,
    windows: [
      { key: 'rolling', label: '5 小时', percent: 62, level: 'ok', resetText: '1h52 重置' },
      { key: 'weekly', label: '每周', percent: 47, level: 'ok', resetText: '3d 重置' },
      { key: 'monthly', label: '每月', percent: 73, level: 'ok', resetText: '12d 重置' }
    ],
    monthlyHigh: false
  })
  assert.deepEqual(calls, [{ namespace: 'opencodeGoUsage', method: 'read', args: {} }])
  assert.deepEqual(logs, [])
})

test('字段不全时返回 {ok:false}，不冒充 0', async () => {
  const partial = usage()
  delete partial.monthly
  gateway = { invoke: async () => ({ ok: true, value: partial }) }
  assert.deepEqual((await call()).json, { ok: false })
  assert.deepEqual(logs, [])
})

test('非 GET 返回 405，且不去调远程', async () => {
  calls.length = 0
  gateway = { invoke: async args => { calls.push(args); return { ok: true, value: usage() } } }
  assert.equal((await call('POST')).status, 405)
  assert.deepEqual(calls, [])
})
