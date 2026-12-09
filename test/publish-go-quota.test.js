// window.__DCC_CREDITS__.goQuota：App 右侧栏消费的结构化额度字段。
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const source = readFileSync(new URL('../client.js', import.meta.url), 'utf8')
const START = 'function publishCredits(state)'
const END = '// 三圆环只画在展开态'
const startAt = source.indexOf(START)
const endAt = source.indexOf(END)
assert.ok(startAt > 0 && endAt > startAt, 'client.js 里找不到 publishCredits')

const win = {}
const harness = new Function('window', source.slice(startAt, endAt) + 'return { publishCredits };')
const { publishCredits } = harness(win)

const goQuota = {
  windows: [
    { key: 'rolling', label: '5 小时', percent: 62, level: 'ok', resetText: '1h52 重置' },
    { key: 'weekly', label: '每周', percent: 84, level: 'high', resetText: '3d 重置' },
    { key: 'monthly', label: '每月', percent: 100, level: 'limited', resetText: '12d 重置' }
  ],
  monthlyHigh: true
}

test('读到的 goQuota 原样发布到 window', () => {
  publishCredits({ status: 'ready', totals: {}, groups: [], goQuota })
  assert.deepEqual(win.__DCC_CREDITS__.goQuota, goQuota)
  assert.equal(win.__DCC_CREDITS__.goQuota.monthlyHigh, true)
})

test('publishCredits 每次都写 Host 快照文件，积分数据一变就落盘', () => {
  const calls = [];
  const harnessWithFetch = new Function('window', 'fetch',
    source.slice(startAt, endAt) + 'return { publishCredits };');
  const posted = harnessWithFetch({}, async (url, opts) => { calls.push({ url, opts }); });
  posted.publishCredits({ status: 'ready', totals: { credits: 7 }, groups: [], goQuota });
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, '/plugins/dsh-connect-credits/snapshot');
  assert.equal(calls[0].opts.method, 'POST');
  const body = JSON.parse(calls[0].opts.body);
  assert.equal(body.credits.totals.credits, 7);
  assert.deepEqual(body.credits.goQuota, goQuota);
});
test('读不到时 goQuota 字段缺失，不写空对象或假 0', () => {
  publishCredits({ status: 'ready', totals: {}, groups: [], goQuota: null })
  assert.equal(Object.hasOwn(win.__DCC_CREDITS__, 'goQuota'), false)
  publishCredits({ status: 'ready', totals: {}, groups: [], goQuota: {} })
  assert.equal(Object.hasOwn(win.__DCC_CREDITS__, 'goQuota'), false)
})
