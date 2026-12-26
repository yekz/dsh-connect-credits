// 关键词路由：GET 读权威副本、POST 覆盖写、坏输入拒绝。
// 直接给 apply() 一个假 ctx 拿路由处理器，走真实 HTTP 语义（req 流 + res 写头）。
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import test from 'node:test'

process.env.DSH_HOME = mkdtempSync(join(tmpdir(), 'dcc-keywords-'))
process.on('exit', () => rmSync(process.env.DSH_HOME, { recursive: true, force: true }))

const { apply } = await import('../index.js')

/** 捕获 webServer 注册的路由，返回 (method, body) => {status, json} 的调用器。 */
function routesFromHost() {
  const routes = new Map()
  const ctx = {
    logger: { info() {}, warn() {} },
    effect(task) { task() },
    inject(names, factory) {
      factory({
        effect: task => task(),
        connection: { admit: () => ({ peer: { id: 'operator', ctx: {}, async dispose() {} } }) },
        webServer: {
          register(route) {
            routes.set(route.path, route.handler)
            return () => {}
          }
        }
      })
    }
  }
  apply(ctx)
  return async (path, method, body) => {
    const handler = routes.get(path)
    if (!handler) throw new Error(`route not registered: ${path}`)
    const req = Readable.from(body === undefined ? [] : [Buffer.from(body)])
    req.method = method
    let status = 0
    let text = ''
    await new Promise(resolve => {
      handler(req, {
        writeHead(code) { status = code },
        end(payload) { text = payload; resolve() }
      })
    })
    return { status, json: text ? JSON.parse(text) : null }
  }
}

const KEYWORDS = '/plugins/dsh-connect-credits/keywords'
const call = routesFromHost()

test('没配置过时 GET 返回 404，客户端据此退回本机缓存', async () => {
  const result = await call(KEYWORDS, 'GET')
  assert.equal(result.status, 404)
})

test('POST 收四组开关+词表，多余组与字段被丢掉', async () => {
  const result = await call(KEYWORDS, 'POST', JSON.stringify({
    groups: [
      { on: true, words: 'V4.1', junk: 'x' },
      { on: false, words: 'free, 免费' },
      { words: 'flash' },
      { on: true, words: 'Claude' },
      { on: true, words: 'должно исчезнуть' }
    ]
  }))
  assert.equal(result.status, 200)
  assert.equal(result.json.ok, true)
  assert.deepEqual(result.json.groups.map(group => group.words), ['V4.1', 'free, 免费', 'flash', 'Claude'])
  assert.equal(result.json.groups[1].on, false)
})

test('写盘后再 GET 拿到同一份（跨 origin 共享的就是这个文件）', async () => {
  const result = await call(KEYWORDS, 'GET')
  assert.equal(result.status, 200)
  assert.deepEqual(result.json.groups.map(group => group.words), ['V4.1', 'free, 免费', 'flash', 'Claude'])
  const file = join(process.env.DSH_HOME, 'dsh-connect-credits', 'keywords.json')
  assert.deepEqual(JSON.parse(readFileSync(file, 'utf8')).groups, result.json.groups)
})

test('坏输入不覆盖已有配置', async () => {
  const missing = await call(KEYWORDS, 'POST', JSON.stringify({ nope: true }))
  assert.equal(missing.status, 400)
  const broken = await call(KEYWORDS, 'POST', '{ not json')
  assert.equal(broken.status, 400)
  const result = await call(KEYWORDS, 'GET')
  assert.deepEqual(result.json.groups.map(group => group.words), ['V4.1', 'free, 免费', 'flash', 'Claude'])
})

test('其它方法 405', async () => {
  const result = await call(KEYWORDS, 'PUT')
  assert.equal(result.status, 405)
})
