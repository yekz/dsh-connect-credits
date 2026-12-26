// 宿主额度路由：当前 DSH 宿主没有 typertGateway，但 remote.opencodeGoUsage 可用。
// 路由必须优先走浏览器侧同款 remote，返回三窗口契约；读不到仍 {ok:false}。
import assert from 'node:assert/strict'
import { Readable } from 'node:stream'
import test from 'node:test'

const QUOTA = '/plugins/dsh-connect-credits/quota'
const NOW = Date.parse('2026-12-07T12:00:00Z')
const routes = new Map()
let services = {}
const calls = []

const ctx = {
  logger: { info() {}, warn() {} },
  effect(task) { task() },
  get(name) { return services[name] ?? null },
  inject(names, factory) {
    factory({
      effect: task => task(),
      connection: { admit: () => ({ peer: { id: 'operator', ctx: {}, async dispose() {} } }) },
      webServer: { register(route) { routes.set(route.path, route.handler); return () => {} } },
    })
  },
}
const { apply } = await import('../index.js')
apply(ctx)

function usage() {
  return {
    rolling: { status: 'ok', percent: 62, resetsAt: '2026-12-07T13:52:00Z' },
    weekly: { status: 'ok', percent: 47, resetsAt: '2026-12-10T12:00:00Z' },
    monthly: { status: 'ok', percent: 73, resetsAt: '2026-12-19T12:00:00Z' },
  }
}

async function call() {
  const handler = routes.get(QUOTA)
  assert.ok(handler, 'quota 路由没有注册')
  const req = Readable.from([])
  req.method = 'GET'
  let status = 0
  let text = ''
  await new Promise(resolve => {
    handler(req, { writeHead(code) { status = code }, end(payload) { text = payload; resolve() } })
  })
  return { status, json: text ? JSON.parse(text) : null }
}

test('宿主只提供 remote.opencodeGoUsage 时，额度路由返回三窗口契约', async () => {
  services = { remote: { opencodeGoUsage: { read: async () => { calls.push('remote'); return { ok: true, value: usage() } } } } }
  const real = Date.now
  Date.now = () => NOW
  try {
    const result = await call()
    assert.equal(result.status, 200)
    assert.equal(result.json.ok, true)
    assert.equal(result.json.windows.length, 3)
    assert.equal(result.json.windows[0].label, '5 小时')
    assert.deepEqual(calls, ['remote'])
  } finally { Date.now = real }
})

test('网关 {result:{ok:true,value}} 信封能解析成三窗口额度', async () => {
  services = { typertGateway: { invoke: async () => ({ result: { ok: true, value: usage() } }) } }
  const real = Date.now
  Date.now = () => NOW
  try {
    const result = await call()
    assert.equal(result.json.ok, true, '网关 result 信封必须被拆开，不能吞掉三圆环')
    assert.equal(result.json.windows.length, 3)
  } finally { Date.now = real }
})

test('没有 typertGateway 也没有 remote 时仍 {ok:false}', async () => {
  services = {}
  assert.deepEqual((await call()).json, { ok: false })
})
