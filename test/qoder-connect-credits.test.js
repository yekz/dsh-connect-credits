// dsh-qoder-connect（masknull 版 Qoder 连接器）/status 接入积分面板的归一化。
//
// 数据面是插件自己的只读状态路由：cn=/status、global=/global/status。
// readQoderConnectVariant() 把它归一化成 group/block/account，复用面板渲染。
// 这里钉住：credits.accounts[].remain 作积分、total（占用百分比）不当积分、
// 临期按 packageEndTime 7 天窗口算、unlimited 不画 0、404 缺插件提示安装。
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

const START = '// ── dsh-qoder-connect（masknull 版 Qoder 连接器）'
const END = 'function buildGroups'
const startAt = source.indexOf(START)
const endAt = source.indexOf(END, startAt)
assert.ok(startAt > 0 && endAt > startAt, 'client.js 里找不到 qoder-connect 数据源代码块')

const helpers =
  sliceFn('numberOrNull', 'function fmt') +
  'var EXPIRING_WINDOW_MS = 7 * 24 * 60 * 60 * 1000;\n' +
  'var QODER_CONNECT_VARIANTS = [\n' +
  '  { site: "cn", labelKey: "channel.qoderConnect", provider: "qoder", path: "/plugins/dsh-qoder-connect/status" },\n' +
  '  { site: "global", labelKey: "channel.qoderConnectIntl", provider: "qoder-global", path: "/plugins/dsh-qoder-connect/global/status" }\n' +
  '];\n'

const groupsEnd = source.indexOf('var alive = true', endAt)
assert.ok(groupsEnd > endAt, 'client.js 里找不到 buildGroups 结束位置')
const groupHelpers =
  sliceFn('sourceHasFreeModel', 'function countLimitFor') +
  sliceFn('countLimitFor', 'function limitOfAccount')

function makeHarness(fetchImpl) {
  const body = source.slice(startAt, groupsEnd) + helpers + groupHelpers +
    'return { readQoderConnect, readQoderConnectVariant, buildGroups };'
  return new Function('fetch', 'FETCH_TIMEOUT_MS', 'SOURCES', i18nPrelude() + body)(fetchImpl, 10000, [])
}

function okResponse(data) {
  return Promise.resolve({ ok: true, json: () => Promise.resolve(data) })
}

test('cn / global 两条只读状态路由分别读取，provider 各归各', async () => {
  const requested = []
  const api = makeHarness((url) => {
    requested.push(url)
    return okResponse({ status: 'signed-in', credits: {
      accounts: [{ packageName: '个人额度', remain: 100, size: 200 }],
      total: 50
    } })
  })
  const groups = await api.readQoderConnect()
  assert.equal(groups.length, 2)
  assert.deepEqual(requested, [
    '/plugins/dsh-qoder-connect/status',
    '/plugins/dsh-qoder-connect/global/status'
  ])
  assert.equal(groups[0].provider, 'qoder')
  assert.equal(groups[1].provider, 'qoder-global')
})

test('credits.accounts[].remain 作积分；total 是占用百分比，绝不当积分', async () => {
  const api = makeHarness(() => okResponse({ status: 'signed-in', credits: {
    accounts: [
      { packageName: '个人额度', remain: 1200.5, size: 2000 },
      { packageName: '赠送额度', remain: 300, size: 500 },
    ],
    total: 25
  } }))
  const group = (await api.readQoderConnect())[0]
  assert.equal(group.blocks[0].ok, true)
  assert.equal(group.blocks[0].accounts.length, 2)
  assert.deepEqual(group.blocks[0].accounts.map((a) => a.credits), [1200.5, 300])
})

test('多个资源包的 7 天临期只计入各自行，分组和总计不重复', async () => {
  const now = Date.now()
  const day = 24 * 60 * 60 * 1000
  const api = makeHarness(() => okResponse({ status: 'signed-in', credits: {
    accounts: [
      { packageName: '3天后到期', remain: 120, packageEndTime: new Date(now + 3 * day).toISOString() },
      { packageName: '30天后到期', remain: 400, packageEndTime: new Date(now + 30 * day).toISOString() },
    ],
  } }))
  const [group] = await api.readQoderConnect()
  const { groups, totals } = api.buildGroups([], [group])
  assert.equal(groups[0].expiringSoon, 120)
  assert.equal(totals.expiringSoon, 120)
  assert.equal(totals.hasExpiring, true)
  assert.equal(totals.credits, 520)
  assert.deepEqual(group.blocks[0].accounts.map((a) => a.expiringSoon), [120, null])
})

test('没有符合 7 天窗口的积分时，临期留空，不画假 0', async () => {
  const now = Date.now()
  const day = 24 * 60 * 60 * 1000
  const api = makeHarness(() => okResponse({ status: 'signed-in', credits: {
    accounts: [
      { packageName: '30天后到期', remain: 400, packageEndTime: new Date(now + 30 * day).toISOString() },
      { packageName: '已过期', remain: 500, packageEndTime: new Date(now - day).toISOString() },
      { packageName: '永不到期', remain: 888, packageEndTime: '9999-12-31 23:59:59' },
      { packageName: '未提供到期日', remain: 100 },
      { packageName: '无剩余', remain: 0, packageEndTime: new Date(now + day).toISOString() },
    ],
  } }))
  const [group] = await api.readQoderConnect()
  const { groups, totals } = api.buildGroups([], [group])
  assert.ok(group.blocks[0].accounts.every((a) => a.expiringSoon === null))
  assert.equal(groups[0].hasExpiring, false)
  assert.equal(totals.hasExpiring, false)
})

test('unlimited 画一行不限量，不画 0；signed-out 与缺 credits 整组不画', async () => {
  const unApi = makeHarness(() => okResponse({ status: 'signed-in', credits: {
    accounts: [], unlimited: true, total: 0
  } }))
  const unGroup = (await unApi.readQoderConnect())[0]
  assert.equal(unGroup.blocks[0].ok, true)
  assert.equal(unGroup.blocks[0].accounts.length, 1)
  assert.equal(unGroup.blocks[0].accounts[0].credits, null)
  assert.equal(unGroup.blocks[0].accounts[0].expiringSoon, null)

  const outApi = makeHarness(() => okResponse({ status: 'signed-out' }))
  const outGroup = (await outApi.readQoderConnect())[0]
  assert.equal(outGroup.blocks[0].ok, false)
  assert.deepEqual(outGroup.blocks[0].accounts, [])

  const noCreditsApi = makeHarness(() => okResponse({ status: 'signed-in', creditsError: 'upstream down' }))
  const noCredits = (await noCreditsApi.readQoderConnect())[0]
  assert.equal(noCredits.blocks[0].ok, false)
})

test('404 = 插件没装只提示安装；401/403 静默隐藏', async () => {
  const missApi = makeHarness(() => Promise.resolve({ ok: false, status: 404 }))
  const miss = (await missApi.readQoderConnect())[0]
  assert.equal(miss.missingPlugin, true)
  assert.equal(miss.blocks[0].ok, false)

  const denyApi = makeHarness(() => Promise.resolve({ ok: false, status: 403 }))
  const deny = (await denyApi.readQoderConnect())[0]
  assert.equal(deny.blocks.length, 0)
  assert.notEqual(deny.missingPlugin, true)
})

test('refresh() 把 qoder-connect 并进 extras 与 missingPlugins', () => {
  assert.match(source, /var qoderConnect = await readQoderConnect\(\)/)
  assert.match(source, /freeModel\.groups\.concat\(\[doubao\], qwenWork, \[miniMaxCode\], qoderConnect\)/)
  assert.match(source, /addMissingPlugin\(missing, 'dsh-qoder-connect'\)/)
})

test('plugin label 表覆盖 dsh-qoder-connect', () => {
  const block = source.slice(source.indexOf('var PLUGIN_LABELS = {'), source.indexOf('function missingPlugin'))
  assert.match(block, /'dsh-qoder-connect': 'plugin.qoderConnect'/)
})
