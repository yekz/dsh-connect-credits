// 额度 RPC 永远不回时，积分刷新不能被它拖死。
//
// 真事故：readGoQuota() 直接 await 远程 opencodeGoUsage.read()，没有超时。
// 那一路一挂，refresh() 就卡在 await quotaPromise：refreshing 一直是 true，
// 后面所有轮询和手动刷新都被「if (refreshing) return」吃掉 —— 面板时间戳
// 停在最后那次成功，账号/新渠道（opencode、qwenwork）再也不出现。
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const source = readFileSync(new URL('../client.js', import.meta.url), 'utf8')
const START = 'async function readGoQuota()'
const END = '// 一个账号当前的限流结论'
const startAt = source.indexOf(START)
const endAt = source.indexOf(END, startAt)
assert.ok(startAt > 0 && endAt > startAt, 'client.js 里找不到 readGoQuota')

test('额度 RPC 挂住时，readGoQuota 必须超时降级为 null，不能让刷新永久等待', async () => {
  const factory = new Function(
    'clientService', 'ctxRef', 'goQuotaFromResult', 'Date', 'AbortController', 'setTimeout', 'clearTimeout',
    'FETCH_TIMEOUT_MS',
    source.slice(startAt, endAt) + 'return { readGoQuota };',
  )
  // 服务端永远不 resolve，也不理 signal —— 最坏情况：远端连接僵死。
  let timerFired = false
  const { readGoQuota } = factory(
    () => ({ opencodeGoUsage: { read: () => new Promise(() => {}) } }),
    {},
    () => null,
    Date,
    class { constructor() { this.signal = {} } abort() {} },
    (fn) => { timerFired = true; return 1 },
    () => {},
    10_000,
  )

  const result = await Promise.race([
    readGoQuota().then(value => ({ done: true, value })),
    new Promise(resolve => setTimeout(() => resolve({ done: false }), 50)),
  ])
  assert.equal(result.done, true, 'readGoQuota 不能无限等待挂死的额度 RPC')
  assert.equal(result.value, null, '超时后返回 null，让整块额度卡静默隐藏')
  assert.equal(timerFired, true, '必须给额度 RPC 设超时')
})
