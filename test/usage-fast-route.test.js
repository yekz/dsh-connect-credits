// 回归：积分面板「国内/国际 · 读取超时」 intermittently.
//
// 真事故：client.js 的 readSource() 用完整 /usage 文档轮询，连接器那条路由
// 冷读上游要 10–20s（本机实测 workbuddy cn 10.6–16.3s、global 4.3–>20s），
// 而 FETCH_TIMEOUT_MS 只有 10s —— 计时器先 abort，面板就把这一路画成「读取超时」；
// 同一路由缓存热了只要 1–2s，于是同一面板刷新一会儿失败一会儿又成功。
//
// 连接器早就提供了 detail=fast 首屏文档：只读本机已缓存的账号/积分，
// 实测 4–17ms，且 pool.accounts[] 带 credits/expiringSoon。修正要求：
//  1) usage URL 必带 detail=fast；
//  2) 即使完整路由要 15s，readSource 也能在超时前拿到 fast 文档并成功返回；
//  3) 未知 detail 值在连接器侧会降级成完整文档 —— 所以必须精确是 fast。
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const source = readFileSync(new URL('../client.js', import.meta.url), 'utf8')

function slice(start, end) {
  const a = source.indexOf(start)
  const b = source.indexOf(end, a)
  assert.ok(a > 0 && b > a, `client.js 里找不到代码段 ${start} → ${end}`)
  return source.slice(a, b)
}

test('readSource 的 usage URL 必须精确带 detail=fast，走首屏文档避开上游冷读', () => {
  const body = slice('async function readSource(source, force, fastOnly)', '// ── our-free-model 的渠道')
  assert.match(body, /region=' \+ encodeURIComponent\(source\.region\) \+ '&detail=fast'/)
  assert.doesNotMatch(body, /region=' \+ encodeURIComponent\(source\.region\) \+ ['"]\s*\n/)

  // 没有拼写错误：连接器只认精确值 fast，别的都降级回慢的完整文档。
  assert.match(body, /&detail=fast(['"])/)
})

test('fast 首屏路由在 5ms 内返回，含 credits/expiringSoon；10s 超时内 readSource 成功', async () => {
  const START = 'var ACCOUNT_CREDITS_TTL_MS'
  const END = '// ── our-free-model 的渠道'
  const code = slice(START, END)

  const usage = {
    status: 'signed-in',
    pool: { accounts: [{ accountName: '甲', credits: 2372.66, expiringSoon: 172.66 }] },
    models: [],
  }
  const requested = []
  // 模拟真实宿主：完整文档冷读 15s，fast 文档 5ms。
  const fetchImpl = async url => {
    requested.push(url)
    const fast = url.includes('detail=fast')
    await new Promise(resolve => setTimeout(resolve, fast ? 5 : 15000))
    return { ok: true, json: async () => usage }
  }
  function numberOrNull(value) {
    return typeof value === 'number' && isFinite(value) ? value : null
  }
  function readAccounts(_source, data) {
    return (data && data.pool && Array.isArray(data.pool.accounts) ? data.pool.accounts : []).map(a => ({
      name: a.accountName || a.id,
      credits: numberOrNull(a.credits),
      expiringSoon: numberOrNull(a.expiringSoon),
    }))
  }
  const factory = new Function(
    'fetch', 'numberOrNull', 'readAccounts', 'readModels', 'encodeURIComponent',
    'Date', 'AbortController', 'setTimeout', 'clearTimeout', 'FETCH_TIMEOUT_MS',
    code + 'return { readSource };',
  )
  const api = factory(fetchImpl, numberOrNull, readAccounts, () => [], encodeURIComponent, Date, undefined, setTimeout, clearTimeout, 10000)

  const result = await Promise.race([
    api.readSource({ entry: 'dsh-connect-workbuddy', region: 'cn', regionCode: 'cn', channel: 'workbuddy' }, false),
    new Promise(resolve => setTimeout(() => resolve({ ok: false, reason: 'TEST-TIMEOUT' }), 1000)),
  ])
  assert.equal(result.ok, true, 'fast 首屏路由必须在 10s 超时前成功，不能画成「读取超时」')
  assert.deepEqual(result.accounts[0].credits, 2372.66)
  assert.deepEqual(result.accounts[0].expiringSoon, 172.66)
  assert.equal(requested.length, 1)
  assert.match(requested[0], /detail=fast$/)
})
