// 宿主侧纯归一化：三窗口、钳制、告警与只读契约，和浏览器侧同口径。
import assert from 'node:assert/strict'
import test from 'node:test'
import { normalizeGoQuota, goQuotaFromResult } from '../lib/go-quota.mjs'

const NOW = Date.parse('2026-12-02T02:00:00Z')
function usage(overrides) {
  const base = {
    rolling: { status: 'ok', percent: 62, resetsAt: '2026-12-02T03:52:00Z' },
    weekly: { status: 'ok', percent: 47, resetsAt: '2026-12-05T02:00:00Z' },
    monthly: { status: 'ok', percent: 73, resetsAt: '2026-12-14T02:00:00Z' }
  }
  return Object.assign(base, overrides || {})
}

test('三窗口按 rolling/weekly/monthly 固定顺序归一化，只暴露契约字段', () => {
  const parsed = normalizeGoQuota(usage(), NOW)
  assert.deepEqual(Object.keys(parsed).sort(), ['monthlyHigh', 'windows'])
  assert.deepEqual(parsed.windows.map(row => row.key), ['rolling', 'weekly', 'monthly'])
  assert.deepEqual(parsed.windows.map(row => row.label), ['5 小时', '每周', '每月'])
  assert.deepEqual(parsed.windows.map(row => row.percent), [62, 47, 73])
  assert.deepEqual(parsed.windows.map(row => row.level), ['ok', 'ok', 'ok'])
  assert.deepEqual(parsed.windows.map(row => row.resetText), ['1h52 重置', '3d 重置', '12d 重置'])
  assert.equal(parsed.monthlyHigh, false)
})

test('百分比钳在 0-100，非法值整份不可用', () => {
  const parsed = normalizeGoQuota(usage({
    rolling: { status: 'ok', percent: 120, resetsAt: '2026-12-02T03:00:00Z' },
    weekly: { status: 'ok', percent: -5, resetsAt: '2026-12-05T02:00:00Z' }
  }), NOW)
  assert.deepEqual(parsed.windows.map(row => row.percent), [100, 0, 73])
  assert.equal(normalizeGoQuota(usage({ monthly: { status: 'ok', percent: NaN, resetsAt: '2026-12-14T02:00:00Z' } }), NOW), null)
  assert.equal(normalizeGoQuota(usage({ weekly: { status: 'ok', percent: '47', resetsAt: '2026-12-05T02:00:00Z' } }), NOW), null)
})

test('缺一个窗口或重置时间非法就不返回半套额度', () => {
  const broken = usage()
  delete broken.weekly
  assert.equal(normalizeGoQuota(broken, NOW), null)
  assert.equal(normalizeGoQuota(usage({ monthly: { status: 'ok', percent: 10, resetsAt: 'not-a-date' } }), NOW), null)
  assert.equal(normalizeGoQuota(null, NOW), null)
})

test('限流与月度阈值：rate-limited/limited 恒告警，80% 起 high，79% 不告警', () => {
  const limited = normalizeGoQuota(usage({ monthly: { status: 'rate-limited', percent: 60, resetsAt: '2026-12-14T02:00:00Z' } }), NOW)
  assert.equal(limited.windows[2].level, 'limited')
  assert.equal(limited.monthlyHigh, true)
  assert.equal(normalizeGoQuota(usage({ monthly: { status: 'ok', percent: 100, resetsAt: '2026-12-14T02:00:00Z' } }), NOW).windows[2].level, 'limited')
  assert.equal(normalizeGoQuota(usage({ monthly: { status: 'ok', percent: 80, resetsAt: '2026-12-14T02:00:00Z' } }), NOW).monthlyHigh, true)
  assert.equal(normalizeGoQuota(usage({ monthly: { status: 'ok', percent: 79, resetsAt: '2026-12-14T02:00:00Z' } }), NOW).monthlyHigh, false)
})

test('重置时间已过写即将重置，倒计时按分/时/天给文案', () => {
  assert.equal(normalizeGoQuota(usage({ rolling: { status: 'ok', percent: 10, resetsAt: '2026-12-01T00:00:00Z' } }), NOW).windows[0].resetText, '即将重置')
  assert.equal(normalizeGoQuota(usage({ rolling: { status: 'ok', percent: 10, resetsAt: '2026-12-02T02:20:00Z' } }), NOW).windows[0].resetText, '20m 重置')
  assert.equal(normalizeGoQuota(usage({ rolling: { status: 'ok', percent: 10, resetsAt: '2026-12-02T05:00:00Z' } }), NOW).windows[0].resetText, '3h 重置')
})

test('远程信封 ok=false 或字段不全返回 null，成功取 value', () => {
  assert.equal(goQuotaFromResult({ ok: false, error: 'offline' }, NOW), null)
  assert.equal(goQuotaFromResult({ ok: true }, NOW), null)
  assert.equal(goQuotaFromResult(null, NOW), null)
  assert.deepEqual(goQuotaFromResult({ ok: true, value: usage() }, NOW), normalizeGoQuota(usage(), NOW))
})

test('归一化不改上游数据，也不混进积分字段', () => {
  const input = usage()
  const parsed = normalizeGoQuota(input, NOW)
  assert.deepEqual(input, usage())
  assert.equal(Object.hasOwn(parsed, 'credits'), false)
  assert.equal(Object.hasOwn(parsed, 'expiringSoon'), false)
})
