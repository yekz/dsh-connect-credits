// 账号更新后手动刷新必须立刻拿到新积分：refresht(true) 要绕过 account-credits 的 10 分钟缓存。
//
// 真事故：插件里换了/加了账号，点面板的刷新按钮，积分还是旧账号的旧数字，
// 要等 10 分钟缓存自然过期才变。refresh(true) 的 force 只传给了模型目录缓存，
// 没传到 /account-credits 这一路 —— 而后者才是逐账号读数的来源。
//
// 第二起事故：面板「临期」列全是「—」。workbuddy 的 /usage 里
// pool.accounts[] 根本不带 expiringSoon（池子没启用时连 credits 都不带），
// 而补数逻辑只判 credits、只回填 credits，临期就永远补不上。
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
    id: a.accountId || a.id || null,
    credits: numberOrNull(a.credits),
    expiringSoon: numberOrNull(a.expiringSoon),
  }))
}
function readModels() { return [] }

function makeHarness() {
  const state = { calls: 0, usage: null, credits: null, now: 1_700_000_000_000 }
  const fetchImpl = async url => {
    if (url.includes('/account-credits')) {
      state.calls += 1
      // 老版本连接器没有这条路由：404 不是错误，上层要退到顶层 credits。
      if (state.creditsStatus) return { ok: false, status: state.creditsStatus, json: async () => ({}) }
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

test('usage 只缺临期（credits 齐全）时也要补一次，且把 expiringSoon 填上', async () => {
  const h = makeHarness()
  // workbuddy 的真实形状：账号行有 credits，但没有 expiringSoon 这个键。
  h.state.usage = { pool: { accounts: [{ accountName: '叶冲火', credits: 3635.87 }] } }
  h.state.credits = [{ accountName: '叶冲火', credits: 3635.87, expiringSoon: 267.87 }]

  const read = await h.readSource(sourceDef, false)

  assert.equal(h.state.calls, 1, '缺临期也要打 /account-credits，否则面板永远是「—」')
  assert.equal(read.accounts[0].expiringSoon, 267.87)
  // 已经有值的 credits 不能被补数覆盖（两个路由的读数口径可能差一次刷新）。
  assert.equal(read.accounts[0].credits, 3635.87)
})

test('临期真的是 0 时保留 0，不当成「没读到」', async () => {
  const h = makeHarness()
  h.state.usage = { pool: { accounts: [{ accountName: '157****6291', credits: 2358.55 }] } }
  h.state.credits = [{ accountName: '157****6291', credits: 2358.55, expiringSoon: 0 }]

  const read = await h.readSource(sourceDef, false)

  assert.equal(read.accounts[0].expiringSoon, 0, '真 0 必须落成 0，不能落成 null')
})

test('两个路由都读不到临期时保持 null，让面板画「—」而不是假 0', async () => {
  const h = makeHarness()
  h.state.usage = { pool: { accounts: [{ accountName: '账号A', credits: 100 }] } }
  h.state.credits = [{ accountName: '账号A', credits: 100 }]

  const read = await h.readSource(sourceDef, false)

  assert.equal(read.accounts[0].expiringSoon, null)
})

test('按 accountId 配对，不靠账号名：空名/重名也不会把临期挂错行', async () => {
  const h = makeHarness()
  h.state.usage = {
    pool: {
      accounts: [
        { accountId: 'a1', accountName: '', credits: null },
        { accountId: 'a2', accountName: '同名', credits: null },
      ],
    },
  }
  h.state.credits = [
    { id: 'a1', accountName: '甲', credits: 100, expiringSoon: 11 },
    { id: 'a2', accountName: '同名', credits: 200, expiringSoon: 22 },
  ]

  const read = await h.readSource(sourceDef, false)

  assert.equal(read.accounts[0].expiringSoon, 11, '空名账号只能靠 id 配对')
  assert.equal(read.accounts[1].expiringSoon, 22)
})

test('/account-credits 不存在（老连接器 404）时退到顶层 credits，且只给当前账号', async () => {
  const h = makeHarness()
  h.state.usage = {
    accountId: 'a2',
    accountName: '当前',
    credits: { total: 3635.87, expiringSoon: 267.87 },
    pool: {
      accounts: [
        { accountId: 'a1', accountName: '其他', credits: null },
        { accountId: 'a2', accountName: '当前', credits: null },
      ],
    },
  }
  h.state.creditsStatus = 404

  const read = await h.readSource(sourceDef, false)

  assert.equal(read.accounts[1].credits, 3635.87, '当前账号拿到顶层读数')
  assert.equal(read.accounts[1].expiringSoon, 267.87)
  // 顶层数字是当前账号的账单，不许摊给别的账号。
  assert.equal(read.accounts[0].credits, null)
  assert.equal(read.accounts[0].expiringSoon, null)
})

test('快轮快照缺字段也不调用逐账号上游', async () => {
  const h = makeHarness()
  h.state.usage = { pool: { accounts: [{ accountName: '甲', credits: 5 }] } }
  const result = await h.readSource(sourceDef, false, true)
  assert.equal(result.accounts[0].credits, 5)
  assert.equal(h.state.calls, 0)
})
