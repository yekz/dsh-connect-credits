// 宿主准入：三条 Host 路由必须先过 connection.admit，再处理业务。
// 拒绝时不能透传业务读数，也不能把方法抽成裸函数丢掉 this。
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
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
]

function usage() {
  return {
    rolling: { status: 'ok', percent: 62, resetsAt: '2026-12-02T03:52:00Z' },
    weekly: { status: 'ok', percent: 47, resetsAt: '2026-12-05T02:00:00Z' },
    monthly: { status: 'ok', percent: 73, resetsAt: '2026-12-14T02:00:00Z' }
  }
}

function setup(admission = { peer: {} }) {
  const routes = new Map()
  const admitCalls = []
  const gatewayCalls = []
  // 与 dsh 的 HostConnectionService.admit 同构：类方法，内部依赖 this。
  class FakeConnection {
    constructor() { this.owner = 'host-connection' }
    admit(req) {
      if (this.owner !== 'host-connection') throw new Error('lost this')
      admitCalls.push(req)
      return admission
    }
  }
  const connection = new FakeConnection()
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
  apply(ctx)
  return { routes, connection, admitCalls, gatewayCalls }
}

async function call(route, method = 'GET', body) {
  const req = Readable.from(body === undefined ? [] : [Buffer.from(body)])
  req.method = method
  let status = 0
  let text = ''
  await new Promise(resolve => {
    route.handler(req, {
      writeHead(code) { status = code },
      end(payload) { text = payload; resolve() }
    })
  })
  return { status, text, json: text && text.startsWith('{') ? JSON.parse(text) : null }
}

test('三条 Host 路由都声明 auth: required', () => {
  const { routes } = setup()
  for (const path of PATHS) {
    const route = routes.get(path)
    assert.ok(route, `${path} 没有注册`)
    assert.equal(route.auth, 'required', `${path} 必须走宿主准入`)
  }
})

test('admit 拒绝时三条路由都返回对应状态，不读业务数据', async () => {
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

test('package.json 声明 engines.dsh >= 0.2.3', () => {
  const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
  const range = pkg.engines && pkg.engines.dsh
  assert.match(range || '', /^>=0\.2\.3(?:-|\s|$)/, `engines.dsh 实际为 ${range}`)
})
