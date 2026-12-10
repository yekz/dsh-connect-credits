// dsh-opencode-go 的三窗口额度与积分是两套口径：这里钉住解析、钳制、告警与隐藏。
// 取源码里的纯函数，不引入浏览器环境。
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { i18nPrelude } from './helpers/i18n.js'

const source = readFileSync(new URL('../client.js', import.meta.url), 'utf8')
const START = 'var GO_QUOTA_WINDOWS'
const END = 'async function readGoQuota'
const startAt = source.indexOf(START)
const endAt = source.indexOf(END)
assert.ok(startAt > 0 && endAt > startAt, 'client.js 里找不到三窗口额度解析函数')

const harness = new Function(i18nPrelude() + source.slice(startAt, endAt) + 'return { normalizeGoQuota, goQuotaFromResult };')
const { normalizeGoQuota, goQuotaFromResult } = harness()

const NOW = Date.parse('2026-12-02T02:00:00Z')
function usage(overrides) {
  const base = {
    rolling: { status: 'ok', percent: 62, resetsAt: '2026-12-02T03:52:00Z' },
    weekly: { status: 'ok', percent: 47, resetsAt: '2026-12-05T02:00:00Z' },
    monthly: { status: 'ok', percent: 73, resetsAt: '2026-12-14T02:00:00Z' }
  }
  return Object.assign(base, overrides || {})
}

test('三窗口按官方字段解析：5 小时 / 每周 / 每月', () => {
  const parsed = normalizeGoQuota(usage(), NOW)
  assert.deepEqual(parsed.windows.map(row => row.label), ['5 小时', '每周', '每月'])
  assert.deepEqual(parsed.windows.map(row => row.percent), [62, 47, 73])
  assert.deepEqual(parsed.windows.map(row => row.resetText), ['1h52 重置', '3d 重置', '12d 重置'])
})

test('百分比钳在 0–100，非法值不画', () => {
  const parsed = normalizeGoQuota(usage({ rolling: { status: 'ok', percent: 120, resetsAt: '2026-12-02T03:00:00Z' }, weekly: { status: 'ok', percent: -5, resetsAt: '2026-12-05T02:00:00Z' } }), NOW)
  assert.deepEqual(parsed.windows.map(row => row.percent), [100, 0, 73])
  assert.equal(normalizeGoQuota(usage({ monthly: { status: 'ok', percent: NaN, resetsAt: '2026-12-14T02:00:00Z' } }), NOW), null)
})

test('缺一个窗口就不画半套额度', () => {
  const broken = usage()
  delete broken.weekly
  assert.equal(normalizeGoQuota(broken, NOW), null)
})

test('限流与月度 80% 触发告警，79% 不触发', () => {
  const limited = normalizeGoQuota(usage({ monthly: { status: 'rate-limited', percent: 60, resetsAt: '2026-12-14T02:00:00Z' } }), NOW)
  assert.equal(limited.windows[2].level, 'limited')
  assert.equal(limited.monthlyHigh, true)
  assert.equal(normalizeGoQuota(usage({ monthly: { status: 'ok', percent: 80, resetsAt: '2026-12-14T02:00:00Z' } }), NOW).monthlyHigh, true)
  assert.equal(normalizeGoQuota(usage({ monthly: { status: 'ok', percent: 79, resetsAt: '2026-12-14T02:00:00Z' } }), NOW).monthlyHigh, false)
})

test('读取失败与过期重置时间不冒充额度', () => {
  assert.equal(goQuotaFromResult({ ok: false, error: new Error('offline') }, NOW), null)
  assert.equal(goQuotaFromResult({ ok: true, value: usage({ monthly: { status: 'ok', percent: 10, resetsAt: 'not-a-date' } }) }, NOW), null)
  assert.equal(normalizeGoQuota(usage({ rolling: { status: 'ok', percent: 10, resetsAt: '2026-12-01T00:00:00Z' } }), NOW).windows[0].resetText, '即将重置')
})

test('额度读数不进入积分字段，也不改上游数据', () => {
  const input = usage()
  const parsed = normalizeGoQuota(input, NOW)
  assert.deepEqual(input, usage())
  assert.equal(Object.hasOwn(parsed, 'credits'), false)
  assert.equal(Object.hasOwn(parsed, 'expiringSoon'), false)
})

// 渲染层：用最小 DOM 替身钉住「三圆环、告警、未装不画、读取中占位」。
const RENDER_START = '    // 三圆环只画在展开态'
const RENDER_END = '    function renderPanel(node, state)'
const renderAt = source.indexOf(RENDER_START)
const renderEnd = source.indexOf(RENDER_END)
assert.ok(renderAt > 0 && renderEnd > renderAt, 'client.js 里找不到三圆环渲染函数')

function fakeNode(tag, cls, text) {
  return {
    tag, cls, text, children: [], attrs: {},
    style: { props: {}, setProperty(key, value) { this.props[key] = value } },
    appendChild(child) { this.children.push(child); return child },
    setAttribute(key, value) { this.attrs[key] = value }
  }
}
  const renderHarness = new Function('make', 'GO_QUOTA_WINDOWS', i18nPrelude() + source.slice(renderAt, renderEnd) + 'return { goQuotaNode };')
const { goQuotaNode } = renderHarness(fakeNode, ['rolling', 'weekly', 'monthly'].map(key => ({ key })))

test('未装或读不到额度时整块不画', () => {
  assert.equal(goQuotaNode(null, null, false), null)
})

test('三圆环按窗口顺序渲染，圆心值与百分比一致', () => {
  const parsed = normalizeGoQuota(usage(), NOW)
  const card = goQuotaNode(parsed, '09:41', false)
  const rings = card.children[1]
  assert.equal(rings.children.length, 3)
  assert.deepEqual(rings.children.map(item => item.children[0].style.props['--p']), ['62', '47', '73'])
  assert.deepEqual(rings.children.map(item => item.children[1].text), ['5 小时', '每周', '每月'])
  assert.equal(rings.children[0].children[0].attrs['aria-label'], '5 小时已用 62%')
  assert.equal(card.children.length, 2)
})

test('月度告警只在达到阈值时出现，读取中出骨架', () => {
  const high = normalizeGoQuota(usage({ monthly: { status: 'ok', percent: 92, resetsAt: '2026-12-14T02:00:00Z' } }), NOW)
  const card = goQuotaNode(high, '09:41', false)
  assert.equal(card.children[2].text, '月度额度已用 92%')
  assert.equal(card.children[1].children[2].children[0].attrs['data-level'], 'high')
  const loading = goQuotaNode(null, null, true)
  assert.equal(loading.children[2].children.length, 3)
})
