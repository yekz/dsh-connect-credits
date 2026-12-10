// 千问办公（dsh-qwenwork-connect）/status 接入积分面板的归一化。
//
// 数据面是插件自己的只读状态路由（宿主已把官方网关余额算好），
// readQwenWorkSite() 把每个站点归一化成 group/block/account，复用面板渲染。
// 这里钉住：国内/国际两个独立分组、remaining 作积分、404 缺插件静默降级、
// 字段异常/未登录不画假 0，以及 providerCredits 按 qwenwork provider 挂徽标。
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

const START = '// ── 千问办公连接器'
const END = '// ── 豆包连接器'
const startAt = source.indexOf(START)
const endAt = source.indexOf(END, startAt)
assert.ok(startAt > 0 && endAt > startAt, 'client.js 里找不到千问办公数据源代码块')

const helpers =
  sliceFn('numberOrNull', 'function fmt') +
  'var QWENWORK_SITES = [{ site: "cn", labelKey: "channel.qwenwork", provider: "qwenwork" }, { site: "intl", labelKey: "channel.qwenworkIntl", provider: "qwenwork-intl" }];\n' +
  'var QWENWORK_STATUS_URL = "/plugins/dsh-qwenwork-connect/status";\n'

function makeHarness(fetchImpl) {
  const body = source.slice(startAt, endAt) + helpers +
    'return { readQwenWork, readQwenWorkSite, qwenWorkAccountName };'
  return new Function('fetch', 'FETCH_TIMEOUT_MS', i18nPrelude() + body)(fetchImpl, 10000)
}

function okResponse(data) {
  return Promise.resolve({ ok: true, json: () => Promise.resolve(data) })
}

const STATUS_CN = {
  status: 'signed-in',
  provider: 'qwenwork',
  siteId: 'cn',
  siteLabel: 'QwenWork',
  remaining: 1234,
  total: 2000,
  account: 'user@example.com',
  nickname: '张三',
  tierName: '个人版',
  entitlements: [{ key: 'credits', remain: 1234, unit: 'credits' }],
}

test('国内/国际两个站点各一个分组，provider 与站点绑定', async () => {
  const urls = []
  const h = makeHarness(url => {
    urls.push(url)
    return okResponse(url.includes('site=intl')
      ? { ...STATUS_CN, provider: 'qwenwork-intl', siteId: 'intl', remaining: 50 }
      : STATUS_CN)
  })
  const groups = await h.readQwenWork()
  assert.equal(groups.length, 2)
  assert.deepEqual(urls, [
    '/plugins/dsh-qwenwork-connect/status?site=cn',
    '/plugins/dsh-qwenwork-connect/status?site=intl',
  ])
  assert.equal(groups[0].key, 'qwenwork:cn')
  assert.equal(groups[0].provider, 'qwenwork')
  assert.equal(groups[0].blocks[0].accounts[0].credits, 1234)
  assert.equal(groups[1].key, 'qwenwork:intl')
  assert.equal(groups[1].provider, 'qwenwork-intl')
  assert.equal(groups[1].blocks[0].accounts[0].credits, 50)
})

test('remaining 作积分，昵称/账号/套餐进账号行', async () => {
  const h = makeHarness(() => okResponse(STATUS_CN))
  const group = (await h.readQwenWork())[0]
  const account = group.blocks[0].accounts[0]
  assert.equal(account.name, '张三')
  assert.equal(account.credits, 1234)
  assert.equal(account.expiringSoon, 0)
  assert.equal(account.limit, null)
  assert.match(account.tipExtra, /个人版/)
  assert.equal(group.tag, '个人版')
  assert.equal(group.qwenwork, true)
})

test('昵称优先；两者都没有时回落到当前账号', () => {
  const { qwenWorkAccountName } = makeHarness(() => okResponse(STATUS_CN))
  assert.equal(qwenWorkAccountName({ account: 'a@b.c', nickname: '李四' }), '李四')
  assert.equal(qwenWorkAccountName({ account: 'a@b.c' }), 'a@b.c')
  assert.equal(qwenWorkAccountName({}), '当前账号')
})

test('degraded 时保留插件读数，只提示可能过期，不画假 0', async () => {
  const h = makeHarness(() => okResponse({ ...STATUS_CN, degraded: true }))
  const account = (await h.readQwenWork())[0].blocks[0].accounts[0]
  assert.equal(account.credits, 1234)
  assert.match(account.tipExtra, /不是最新/)
})

test('未登录 / remaining 非法返回 ok:false，不冒充 0', async () => {
  const signedOut = makeHarness(() => okResponse({ status: 'signed-out' }))
  const signedOutGroup = (await signedOut.readQwenWork())[0]
  assert.equal(signedOutGroup.blocks[0].ok, false)
  assert.match(signedOutGroup.blocks[0].reason, /未登录/)

  const bad = makeHarness(() => okResponse({ status: 'signed-in', remaining: 'many' }))
  const badGroup = (await bad.readQwenWork())[0]
  assert.equal(badGroup.blocks[0].ok, false)
  assert.match(badGroup.blocks[0].reason, /积分不可用/)
})

test('插件没装（404）只标 missingPlugin 并提示安装', async () => {
  const h = makeHarness(() => Promise.resolve({ ok: false, status: 404 }))
  const groups = await h.readQwenWork()
  assert.equal(groups.length, 2)
  for (const group of groups) {
    assert.equal(group.missingPlugin, true)
    assert.equal(group.blocks[0].ok, false)
    assert.match(group.blocks[0].reason, /未安装.*dsh-qwenwork-connect/)
  }
})

test('HTTP 失败 / fetch 抛错返回 ok:false，不冒泡', async () => {
  const failed = makeHarness(() => Promise.resolve({ ok: false, status: 503 }))
  assert.equal((await failed.readQwenWork())[0].blocks[0].ok, false)

  const thrown = makeHarness(() => Promise.reject(new Error('boom')))
  assert.equal((await thrown.readQwenWork())[0].blocks[0].ok, false)
})

test('plugin label 表覆盖千问办公连接器', () => {
  const block = source.slice(source.indexOf('var PLUGIN_LABELS = {'), source.indexOf('function missingPlugin'))
  assert.match(block, /'dsh-qwenwork-connect':/)
})

test('providerCredits 把 qwenwork 分组映射成模型分组头徽标数据', () => {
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
    key: 'qwenwork:cn', label: '千问办公', qwenwork: true, provider: 'qwenwork',
    blocks: [{ ok: true, accounts: [{ name: '张三', credits: 1234, expiringSoon: 0 }] }],
  }
  const out = providerCredits({ groups: [group] })
  assert.ok(out.qwenwork)
  assert.equal(out.qwenwork.credits, 1234)
  assert.equal(out.qwenwork.accounts, 1)
  assert.match(out.qwenwork.title, /千问办公/)
})
