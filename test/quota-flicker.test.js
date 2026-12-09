// 回归：额度卡「有 → 无 → 有」闪烁在旧客户端上的根因是读额度走了宿主代理的
// remote.opencodeGoUsage.read()（点号 method），网关不认，偶发/持续返回失败。
// 修复要求浏览器侧直接 POST /api/opencodeGoUsage/read，method 用斜杠形式
// opencodeGoUsage/read，payload 只放 args。钉住原始 wire 格式，不碰凭据。
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const source = readFileSync(new URL('../client.js', import.meta.url), 'utf8')
const START = 'async function readGoQuota()'
const END = '// 一个账号当前的限流结论'
const a = source.indexOf(START)
const b = source.indexOf(END, a)
assert.ok(a > 0 && b > a, 'client.js 里找不到 readGoQuota')

test('readGoQuota 直调网关 RPC，不再走宿主代理的点号 method', async () => {
  const calls = []
  const factory = new Function(
    'fetch', 'goQuotaFromResult', 'Date', 'AbortController', 'setTimeout', 'clearTimeout', 'FETCH_TIMEOUT_MS',
    source.slice(a, b) + 'return { readGoQuota };'
  )
  const quota = { windows: [{ key: 'rolling' }, { key: 'weekly' }, { key: 'monthly' }], monthlyHigh: false }
  const { readGoQuota } = factory(
    async (url, init) => {
      calls.push({ url, body: JSON.parse(init.body) })
      return { ok: true, json: async () => ({ result: { ok: true, value: quota } }) }
    },
    result => result && result.value,
    Date,
    class { constructor() { this.signal = {} } abort() {} },
    () => 1,
    () => {},
    10_000
  )
  assert.deepEqual(await readGoQuota(), quota)
  assert.equal(calls.length, 1)
  assert.equal(calls[0].url, '/api/opencodeGoUsage/read')
  assert.equal(calls[0].body.method, 'opencodeGoUsage/read')
  assert.deepEqual(calls[0].body.payload, { args: {} })
})