// 账号更新后手动刷新必须立刻拿到新积分：refresht(true) 要绕过 account-credits 的 10 分钟缓存。
//
// 真事故：插件里换了/加了账号，点面板的刷新按钮，积分还是旧账号的旧数字，
// 要等 10 分钟缓存自然过期才变。refresh(true) 的 force 只传给了模型目录缓存，
// 没传到 /account-credits 这一路 —— 而后者才是逐账号读数的来源。
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const source = readFileSync(new URL('../client.js', import.meta.url), 'utf8')
const START = 'var ACCOUNT_CREDITS_TTL_MS'
const END = '// ── our-free-model 的渠道'
const startAt = source.indexOf(START)
const endAt = source.indexOf(END, startAt)
assert.ok(startAt > 0 && endAt > startAt, 'client.js 里找不到 account-credits 段')

function numberOrNull(value) {
  return typeof value === 'number' && isFinite(value) ? value : null
}
function readAccounts(_source, data) {
  return (data && data.pool && Array.isArray(data.pool.accounts) ? data.pool.accounts : []).map(a => ({
    name: a.accountName || a.id,
    credits: numberOrNull(a.credits),
  }))
}
function readModels() { return [] }

function makeHarness() {
  const state = { calls: 0, usage: null, credits: null, now: 1_700_000_000_000 }
  const fetchImpl = async url => {
    if (url.includes('/account-credits')) {
      state.calls += 1
      return { ok: true, json: async () => ({ accounts: state.credits }) }
    }
    return { ok: true, json: async () => state.usage }
  }
  const factory = new Function(
    'fetch', 'numberOrNull', 'readAccounts', 'readModels', 'encodeURIComponent',
    'Date', 'AbortController', 'setTimeout', 'clearTimeout', 'FETCH_TIMEOUT_MS',
    source.slice(startAt, endAt) + 'return { readSource, readAccountCredits };',
  )
  const api = factory(
    fetchImpl, numberOrNull, readAccounts, readModels, encodeURIComponent,
    { now: () => state.now }, undefined, () => 0, () => {}, 10_000,
  )
  return { state, ...api }
}

const sourceDef = { entry: 'dsh-connect-workbuddy', region: 'cn' }

test('自动刷新沿用 10 分钟缓存，避免轮询把上游账号读满', async () => {
  const h = makeHarness()
  h.state.usage = { pool: { accounts: [{ accountName: '旧账号', credits: null }] } }
  h.state.credits = [{ accountName: '旧账号', credits: 100 }]

  const first = await h.readSource(sourceDef, false)
  assert.equal(first.accounts[0].credits, 100)
  assert.equal(h.state.calls, 1)

  // 两分钟后同一份数据：不该再打 /account-credits。
  h.state.credits = [{ accountName: '旧账号', credits: 999 }]
  const second = await h.readSource(sourceDef, false)
  assert.equal(second.accounts[0].credits, 100)
  assert.equal(h.state.calls, 1)
})

test('账号更新后强制刷新绕过缓存，立刻读到新账号与新积分', async () => {
  const h = makeHarness()
  h.state.usage = { pool: { accounts: [{ accountName: '旧账号', credits: null }] } }
  h.state.credits = [{ accountName: '旧账号', credits: 100 }]
  await h.readSource(sourceDef, false)
  assert.equal(h.state.calls, 1)

  // 插件里换了账号：usage 快照里已经是新账号，credits 仍为 null，靠 /account-credits 补。
  h.state.usage = { pool: { accounts: [{ accountName: '新账号', credits: null }] } }
  h.state.credits = [{ accountName: '新账号', credits: 456 }]
  const forced = await h.readSource(sourceDef, true)

  assert.equal(h.state.calls, 2, '手动刷新必须重新请求 /account-credits')
  assert.equal(forced.accounts[0].credits, 456, '新账号的积分必须立刻同步')
})
