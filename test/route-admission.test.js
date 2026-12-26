// 四条路由均声明 auth: required。支持统一准入的 webServer 将已认证的 peer 交给
// handler。插件检查身份后不再重跑 connection.admit，避免桌面转发二次判源。
// 宿主没交 peer 时才回退到 admit，拒绝时不能透传业务读数，也不能把方法抽成裸函数丢掉 this。
import assert from 'node:assert/strict'
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import test from 'node:test'

process.env.DSH_HOME = mkdtempSync(join(tmpdir(), 'dcc-admission-'))
process.on('exit', () => rmSync(process.env.DSH_HOME, { recursive: true, force: true }))

const { apply } = await import('../index.js')

const PATHS = [
  '/plugins/dsh-connect-credits/theme',
  '/plugins/dsh-connect-credits/quota',
  '/plugins/dsh-connect-credits/keywords',
  '/plugins/dsh-connect-credits/snapshot',
]

function usage() {
  return {
    rolling: { status: 'ok', percent: 62, resetsAt: '2026-12-02T03:52:00Z' },
    weekly: { status: 'ok', percent: 47, resetsAt: '2026-12-05T02:00:00Z' },
    monthly: { status: 'ok', percent: 73, resetsAt: '2026-12-14T02:00:00Z' }
  }
}

const operator = { id: 'operator', ctx: {}, async dispose() {} }
const owner = { ...operator, principal: { kind: 'owner' }, signal: new AbortController().signal }

function setup(admission = { peer: operator }, options = {}) {
  const routes = new Map()
  const admitCalls = []
  const gatewayCalls = []
  // 与 dsh 的 HostConnectionService.admit 同构：类方法，内部依赖 this。
  class FakeConnection {
    constructor() { this.owner = 'host-connection' }
    admit(req) {
      if (this.owner !== 'host-connection') throw new Error('lost this')
      admitCalls.push(req)
      if (options.throwAdmit) throw new Error('unavailable')
      return options.missingResult ? undefined : admission
    }
  }
  const connection = options.noConnection ? undefined : new FakeConnection()
  const ctx = {
    logger: { info() {}, warn() {} },
    effect(task) { task() },
    get(name) {
      return name === 'typertGateway'
        ? { invoke: async () => { gatewayCalls.push(1); return { ok: true, value: usage() } } }
        : null
    },
    inject(names, factory) {
      factory({
        effect: task => task(),
        connection,
        webServer: {
          register(route) {
            routes.set(route.path, route)
            return () => {}
          }
        }
      })
    }
  }
  if (options.noAdmit) connection.admit = undefined
  apply(ctx)
  return { routes, connection, admitCalls, gatewayCalls }
}

async function call(route, method = 'GET', body, peer) {
  const req = Readable.from(body === undefined ? [] : [Buffer.from(body)])
  req.method = method
  let status = 0
  let text = ''
  await new Promise(resolve => {
    route.handler(req, {
      writeHead(code) { status = code },
      end(payload) { text = payload; resolve() }
    }, peer)
  })
  return { status, text, json: text && text.startsWith('{') ? JSON.parse(text) : null }
}

test('四条 Host 路由都声明 auth: required', () => {
  const { routes } = setup()
  assert.equal(routes.size, PATHS.length)
  for (const path of PATHS) {
    const route = routes.get(path)
    assert.ok(route, `${path} 没有注册`)
    assert.equal(route.kind, 'exact')
    assert.equal(route.auth, 'required', `${path} 必须走宿主准入`)
  }
})

test('宿主没交 peer 时，admit 拒绝仍透传对应状态且不读业务数据', async () => {
  for (const status of [401, 403, 503]) {
    const { routes, admitCalls, gatewayCalls } = setup({ rejection: status })
    for (const path of PATHS) {
      const result = await call(routes.get(path))
      assert.equal(result.status, status, `${path} 应透传 admit 的 ${status}`)
    }
    assert.equal(admitCalls.length, PATHS.length)
    assert.deepEqual(gatewayCalls, [], '拒绝时不能调远程额度')
  }
})

test('admit 必须作为 connection 的方法调用，保留 this', async () => {
  const { routes, admitCalls } = setup()
  await call(routes.get(PATHS[1]))
  assert.equal(admitCalls.length, 1)
})

test('admit 放行后路由照常工作', async () => {
  const { routes, gatewayCalls } = setup()
  const result = await call(routes.get(PATHS[1]))
  assert.equal(result.status, 200)
  assert.equal(result.json.ok, true)
  assert.equal(gatewayCalls.length, 1)
})

test('宿主交了 peer 就不再重跑 admit：桌面壳 dsh-app:// 转发不再被误判 403', async () => {
  const peer = owner
  // admit 恒拒绝，模拟桌面壳转发时重跑源校验得到的 403；peer 在场必须直接放行。
  const { routes, admitCalls, gatewayCalls } = setup({ rejection: 403 })
  const theme = await call(routes.get(PATHS[0]), 'GET', undefined, peer)
  assert.equal(theme.status, 200)
  const quota = await call(routes.get(PATHS[1]), 'GET', undefined, peer)
  assert.equal(quota.status, 200)
  assert.equal(gatewayCalls.length, 1)
  // 关键词没配置文件是 404，快照空载荷是 400：都不是准入层的 403。
  assert.equal((await call(routes.get(PATHS[2]), 'GET', undefined, peer)).status, 404)
  assert.equal((await call(routes.get(PATHS[3]), 'POST', 'null', peer)).status, 400)
  assert.deepEqual(admitCalls, [], '拿到 peer 后不该再调 admit')
})

test('没有 peer 也调不了 admit 时仍然 fail closed', async () => {
  const { routes, admitCalls } = setup(undefined, { noConnection: true })
  for (const path of PATHS) {
    const result = await call(routes.get(path))
    assert.equal(result.status, 403, `${path} 缺 peer 且缺 connection 时必须拒绝`)
  }
  assert.deepEqual(admitCalls, [])
})

const requests = [[0, 'GET'], [1, 'GET'], [2, 'GET'], [2, 'POST'], [3, 'POST']]
const validBody = JSON.stringify({ groups: [{ words: 'fixture' }] })
const file = name => join(process.env.DSH_HOME, 'dsh-connect-credits', name + '.json')

async function assertDenied(host, status, peer) {
  for (const [i, method] of requests) {
    const result = await call(host.routes.get(PATHS[i]), method, method === 'POST' ? validBody : undefined, peer)
    assert.equal(result.status, status, method + ' ' + PATHS[i])
    assert.equal(result.json, null)
  }
  assert.deepEqual(host.gatewayCalls, [])
  for (const name of ['keywords', 'snapshot']) assert.equal(existsSync(file(name)), false)
}

test('回退只接受明确的准入结果，异常或不明状态一律 403', async () => {
  for (const result of [null, false, true, {}, [], { peer: {} }, { peer: null }, { peer: true },
    { rejection: '401' }, { rejection: 200 }, { rejection: 999 }, { rejection: null, peer: owner },
    Promise.resolve({ peer: owner })]) {
    await assertDenied(setup(result), 403)
  }
  for (const options of [{ missingResult: true }, { throwAdmit: true }, { noAdmit: true }, { noConnection: true }]) {
    await assertDenied(setup(undefined, options), 403)
  }
})

test('不接受异步准入，Promise 拒绝不能变成未处理异常', async () => {
  await assertDenied(setup(Promise.reject(new Error('unexpected async admit'))), 403)
})

test('拒绝先于方法判断，已获准的错误方法才回 405', async () => {
  const host = setup({ rejection: 401 })
  for (const path of PATHS) {
    assert.equal((await call(host.routes.get(path), 'DELETE')).status, 401)
    assert.equal((await call(host.routes.get(path), 'DELETE', undefined, owner)).status, 405)
  }
  assert.deepEqual(host.gatewayCalls, [])
})

test('回退拒绝优先，合法 POST 也不能落盘', async () => {
  for (const rejection of [401, 403, 503]) {
    await assertDenied(setup({ rejection, peer: owner }), rejection)
  }
})

test('第三参只认有效 owner，错误身份不能再回退', async () => {
  for (const peer of [null, false, true, {}, operator, { ...owner, principal: null }, { ...owner, signal: undefined }]) {
    const host = setup()
    await assertDenied(host, 403, peer)
    assert.deepEqual(host.admitCalls, [])
  }
})

test('两条路径都拒绝非 owner 和已撤销的 peer', async () => {
  for (const [peer, status] of [
    [{ ...owner, principal: { kind: 'share-viewer' } }, 403],
    [{ ...owner, signal: AbortSignal.abort() }, 401],
  ]) {
    await assertDenied(setup({ peer }), status)
    const host = setup()
    await assertDenied(host, status, peer)
    assert.deepEqual(host.admitCalls, [])
  }
})

test('宿主 peer、回退 owner 和旧 operator 均能写入，拒绝不能覆盖已有文件', async () => {
  try {
    for (const [words, peer, fallback] of [
      ['direct', owner, owner], ['fallback', undefined, owner], ['legacy', undefined, operator],
    ]) {
      const host = setup({ peer: fallback })
      const body = JSON.stringify({ groups: [{ words }] })
      for (const [i, name] of [[2, 'keywords'], [3, 'snapshot']]) {
        const route = host.routes.get(PATHS[i])
        assert.equal((await call(route, 'POST', body, peer)).status, 200)
        const saved = readFileSync(file(name), 'utf8')
        assert.equal(JSON.parse(saved).groups[0].words, words)
        assert.equal((await call(setup({ rejection: 401 }).routes.get(PATHS[i]), 'POST', validBody)).status, 401)
        assert.equal(readFileSync(file(name), 'utf8'), saved)
      }
      assert.equal(host.admitCalls.length, peer ? 0 : 2)
    }
  } finally {
    for (const name of ['keywords', 'snapshot']) rmSync(file(name), { force: true })
  }
})

test('清单和文档统一声明 DSH 预发布范围', () => {
  const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
  assert.equal(pkg.engines?.dsh, '>=0.2.0-0')
  const doc = readFileSync(new URL('../docs/DETAIL.md', import.meta.url), 'utf8')
  assert.ok(doc.includes('`engines.dsh` = `' + pkg.engines.dsh + '`'))
})
