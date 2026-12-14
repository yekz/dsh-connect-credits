// MiniMax Code（dsh-connect-minimaxcode）/status 接入积分面板的归一化。
//
// 数据面是插件自己的只读状态路由（Host 侧已把桌面 App 的余额卡片算好），
// readMiniMaxCode() 把它归一化成 group/block/account，复用面板渲染。
// 这里钉住：credits.total 作积分、expiringSoon 作临期、state 非 ok 不画假 0、
// 404 缺插件静默降级，以及 providerCredits 按 minimaxcode provider 挂徽标。
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { i18nPrelude } from './helpers/i18n.js'

const source = readFileSync(new URL('../client.js', import.meta.url), 'utf8')

function sliceFn(name, next) {
  const a = source.indexOf('function ' + name)
  const b = source.indexOf(next, a)
  assert.ok(a > 0 && b > a, 'client.js 里找不到函数 ' + name)
  return source.slice(a, b)
}

const START = '// ── MiniMax Code 连接器'
const END = 'function buildGroups'
const startAt = source.indexOf(START)
const endAt = source.indexOf(END, startAt)
assert.ok(startAt > 0 && endAt > startAt, 'client.js 里找不到 MiniMax Code 数据源代码块')

const helpers =
  sliceFn('numberOrNull', 'function fmt') +
  sliceFn('fmt', 'function roughCountdown') +
  sliceFn('untilText', '// ── dsh-opencode-go') +
  'var MINIMAX_CODE_STATUS_URL = "/plugins/dsh-connect-minimaxcode/status";\n'

function makeHarness(fetchImpl) {
  const body = source.slice(startAt, endAt) + helpers + 'return { readMiniMaxCode };'
  return new Function('fetch', 'FETCH_TIMEOUT_MS', i18nPrelude() + body)(fetchImpl, 10000)
}

function okResponse(data) {
  return Promise.resolve({ ok: true, json: () => Promise.resolve(data) })
}

const STATUS_OK = {
  state: 'signed-in',
  credits: {
    state: 'ok',
    total: 1580.5,
    free: 1200,
    purchased: 380.5,
    expiring: 120,
    expiringSoon: 640,
    nextExpiryAtMs: Date.now() + 3 * 24 * 60 * 60 * 1000,
  },
  plan: { active: true, tier: 'Go' },
}

test('只读 /status，一个分组一个账号，credits.total 作积分', async () => {
  const urls = []
  const h = makeHarness(url => { urls.push(url); return okResponse(STATUS_OK) })
  const group = await h.readMiniMaxCode()
  assert.deepEqual(urls, ['/plugins/dsh-connect-minimaxcode/status'])
  assert.equal(group.key, 'minimaxcode')
  assert.equal(group.provider, 'minimaxcode')
  assert.equal(group.minimaxCode, true)
  const account = group.blocks[0].accounts[0]
  assert.equal(account.credits, 1580.5)
  assert.equal(account.limit, null)
})

test('expiring（3 天）作临期，30 天口径与最近到期时间只进 tooltip', async () => {
  const h = makeHarness(() => okResponse(STATUS_OK))
  const group = await h.readMiniMaxCode()
  const account = group.blocks[0].accounts[0]
  // 临期列取 3 天窗口：30 天口径会让「临期」永远等于「积分」。
  assert.equal(account.expiringSoon, 120)
  assert.match(account.tipExtra, /30 天内到期 640/)
  assert.match(account.tipExtra, /到期/)
  assert.equal(group.tag, 'Go')
})

test('只有 30 天字段（老版本连接器）时退回它，仍然画得出临期', async () => {
  const credits = { ...STATUS_OK.credits }
  delete credits.expiring
  const h = makeHarness(() => okResponse({ ...STATUS_OK, credits }))
  const account = (await h.readMiniMaxCode()).blocks[0].accounts[0]
  assert.equal(account.expiringSoon, 640)
})

test('临期没给（账本读不到）时留 null，不冒充 0', async () => {
  const credits = { ...STATUS_OK.credits }
  delete credits.expiring
  delete credits.expiringSoon
  delete credits.nextExpiryAtMs
  const h = makeHarness(() => okResponse({ ...STATUS_OK, credits }))
  const account = (await h.readMiniMaxCode()).blocks[0].accounts[0]
  assert.equal(account.expiringSoon, null)
  assert.equal(account.tipExtra, '')
})

test('credits.state 不是 ok 时整组不画，不画假 0', async () => {
  for (const state of ['signed-out', 'expired', 'unavailable']) {
    const h = makeHarness(() => okResponse({ ...STATUS_OK, credits: { state } }))
    const group = await h.readMiniMaxCode()
    assert.equal(group.blocks[0].ok, false, state + ' 必须判成读不到')
    assert.notEqual(group.missingPlugin, true, state + ' 不是「插件没装」')
  }
})

test('没有 credits 文档（未登录 / 上游失败）时给原因，不画 0', async () => {
  const signedOut = makeHarness(() => okResponse({ state: 'signed-out' }))
  assert.match((await signedOut.readMiniMaxCode()).blocks[0].reason, /未登录/)
  const expired = makeHarness(() => okResponse({ state: 'expired' }))
  assert.match((await expired.readMiniMaxCode()).blocks[0].reason, /过期/)
})

test('total 非法时返回 ok:false，不冒充 0', async () => {
  const h = makeHarness(() => okResponse({ ...STATUS_OK, credits: { ...STATUS_OK.credits, total: 'many' } }))
  const group = await h.readMiniMaxCode()
  assert.equal(group.blocks[0].ok, false)
  assert.match(group.blocks[0].reason, /积分不可用/)
})

test('插件没装（404）只标 missingPlugin 并提示安装', async () => {
  const h = makeHarness(() => Promise.resolve({ ok: false, status: 404 }))
  const group = await h.readMiniMaxCode()
  assert.equal(group.missingPlugin, true)
  assert.equal(group.blocks[0].ok, false)
  assert.match(group.blocks[0].reason, /未安装.*dsh-connect-minimaxcode/)
})

test('HTTP 失败 / fetch 抛错返回 ok:false，不冒泡', async () => {
  const failed = makeHarness(() => Promise.resolve({ ok: false, status: 503 }))
  assert.equal((await failed.readMiniMaxCode()).blocks[0].ok, false)
  const thrown = makeHarness(() => Promise.reject(new Error('boom')))
  assert.equal((await thrown.readMiniMaxCode()).blocks[0].ok, false)
})

test('401 / 403（非 loopback 访问）静默隐藏，不挂错误也不标缺插件', async () => {
  for (const status of [401, 403]) {
    const h = makeHarness(() => Promise.resolve({ ok: false, status }))
    const group = await h.readMiniMaxCode()
    assert.deepEqual(group.blocks, [], status + ' 不该画出错误行')
    assert.notEqual(group.missingPlugin, true)
  }
})

test('plugin label 表覆盖 MiniMax Code 连接器', () => {
  const block = source.slice(source.indexOf('var PLUGIN_LABELS = {'), source.indexOf('function missingPlugin'))
  assert.match(block, /'dsh-connect-minimaxcode': 'plugin.minimaxCode'/)
})

test('refresh() 把 MiniMax Code 并进 extras 与 missingPlugins', () => {
  assert.match(source, /var miniMaxCode = await readMiniMaxCode\(\)/)
  assert.match(source, /if \(miniMaxCode\.missingPlugin\) addMissingPlugin\(missing, 'dsh-connect-minimaxcode'\)/)
  assert.match(source, /freeModel\.groups\.concat\(\[doubao\], qwenWork, \[miniMaxCode\](, qoderConnect)?\)/)
})

test('providerCredits 把 minimaxcode 分组映射成模型分组头徽标数据', () => {
  const helpersForCredits =
    sliceFn('numberOrNull', 'function fmt') +
    sliceFn('fmt', 'function roughCountdown') +
    sliceFn('poolTotal', 'function creditsKnown') +
    sliceFn('creditsKnown', 'function providerCreditTitle') +
    sliceFn('providerCreditTitle', 'function providerCredits') +
    sliceFn('providerCredits', 'function applyProviderCredits')
  const { providerCredits } = new Function('SOURCES', 'OFM_CHANNELS',
    i18nPrelude() + helpersForCredits + 'return { providerCredits };')([], [])
  const group = {
    key: 'minimaxcode', label: 'MiniMax Code', minimaxCode: true, provider: 'minimaxcode',
    blocks: [{ ok: true, accounts: [{ name: '当前账号', credits: 1580.5, expiringSoon: 640 }] }],
  }
  const out = providerCredits({ groups: [group] })
  assert.ok(out.minimaxcode)
  assert.equal(out.minimaxcode.credits, 1580.5)
  assert.equal(out.minimaxcode.expiringSoon, 640)
  assert.equal(out.minimaxcode.accounts, 1)
  assert.match(out.minimaxcode.title, /MiniMax Code/)
})
