import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const client = readFileSync(new URL('../client.js', import.meta.url), 'utf8')
function section(start, end) {
  const a = client.indexOf(start)
  const b = client.indexOf(end, a)
  assert.ok(a > 0 && b > a)
  return client.slice(a, b)
}
const flush = () => new Promise(resolve => setImmediate(resolve))
const account = (credits, id = 'A') => ({ id, name: '同名', credits, expiringSoon: 1 })
const group = (key, credits) => ({ key, blocks: [{ ok: true, accounts: [account(credits)] }] })

function harness() {
  const state = { groups: [group('doubao', 10)], updatedAt: 123 }
  const calls = []
  const writes = []
  const patches = []
  const timers = new Set()
  const noop = () => {}
  const deps = {
    SOURCES: [{ channel: 'wb', regionCode: 'cn' }, { channel: 'wb', regionCode: 'intl' }],
    store: { get: () => state },
    patch: change => { patches.push(change); Object.assign(state, change) },
    writeCreditsCache: s => writes.push(s.totals.credits),
    sourceHasFreeModel: () => false, countLimitFor: () => false,
    buildModelTags: noop, buildModelLimits: noop, applyModelTags: noop, applyKeywordHighlight: noop,
    addMissingPlugin: noop, t: key => key,
    setTimeout: (fn, ms) => { assert.equal(ms, 100); timers.add(fn); return fn },
    clearTimeout: fn => timers.delete(fn),
    readSource: async (source, force, fast) => {
      calls.push([source.regionCode, force, fast])
      return source.regionCode === 'cn' ? { ok: true, accounts: [account(fast ? 0 : 20)] } : { missing: true, ok: false }
    },
    readGoQuota: async () => null, readTraeCatalog: async () => [],
    readFreeModel: async () => ({ ok: true, groups: [] }),
    readDoubao: async () => group('doubao', 5),
    readMiniMaxCode: async () => group('minimaxcode', 2),
    readQwenWork: async () => [], readQoderConnect: async () => [],
  }
  let release
  const slow = new Promise(resolve => { release = resolve })
  deps.readDoubao = () => slow
  const starts = []
  for (const name of Object.keys(deps).filter(k => k.startsWith('read'))) {
    const read = deps[name]
    deps[name] = (...args) => { starts.push(name); return read(...args) }
  }
  const api = new Function(...Object.keys(deps), 'var modelTags, modelLimits;\n' +
    section('function buildGroups(', '// ── 侧边栏底部') +
    'return {refresh, keepKnownBalances, dispose: () => { alive = false }}')(...Object.values(deps))
  return { ...api, state, calls, writes, patches, timers, starts,
    release: () => release(group('doubao', 5)) }
}

test('完整刷新同时启动各组，慢渠道沿用旧值，预览不写缓存也不推进时间', async () => {
  const h = harness()
  const done = h.refresh()
  assert.equal(new Set(h.starts).size, 8)
  await flush()
  assert.equal(h.timers.size, 1)
  for (const fn of h.timers) fn()
  assert.equal(h.state.totals.credits, 32)
  assert.equal(h.state.updatedAt, 123)
  assert.equal(h.state.status, 'refreshing')
  assert.deepEqual(h.writes, [])
  h.release()
  await done
  assert.deepEqual(h.writes, [27])
  assert.equal(h.state.status, 'ready')
  assert.equal(h.state.totals.credits, 27)
})

test('快轮跳过缺失区域和额外渠道，0 覆盖旧余额，未变不重绘', async () => {
  const h = harness()
  h.release()
  await h.refresh()
  const stamp = h.state.updatedAt
  h.starts.length = 0
  await h.refresh(false, true)
  assert.deepEqual(h.starts, ['readSource'])
  assert.deepEqual(h.calls.at(-1), ['cn', false, true])
  assert.equal(h.state.totals.credits, 7)
  assert.equal(h.state.updatedAt, stamp)
  const count = h.patches.length
  await h.refresh(false, true)
  assert.equal(h.patches.length, count)
  assert.deepEqual(h.writes, [27])
  const result = { accounts: [account(null), account(null, 'B')] }
  h.keepKnownBalances(result, { ok: true, accounts: [account(15)] })
  assert.deepEqual(result.accounts.map(row => row.credits), [15, null])
})

test('刷新中多次手动点击只追加一轮强制读取，普通轮询不排队', async () => {
  const h = harness()
  const done = h.refresh()
  await Promise.all([h.refresh(true), h.refresh(true), h.refresh()])
  assert.equal(h.calls.length, 2)
  h.release()
  await done
  await flush()
  assert.deepEqual(h.calls.map(call => call[1]), [false, false, true, true])
  assert.deepEqual(h.writes, [27, 27])
})

test('卸载后不再预览、写缓存或补跑', async () => {
  const h = harness()
  const done = h.refresh()
  await h.refresh(true)
  h.dispose()
  await flush()
  for (const fn of h.timers) fn()
  h.release()
  await done
  assert.equal(h.patches.length, 1)
  assert.equal(h.calls.length, 2)
  assert.deepEqual(h.writes, [])
})

test('channel-pack 忽略 abort 时仍在指定期限内结束等待', async () => {
  let expire
  const rpc = new Function('connectionOf', 'setTimeout', 'clearTimeout', 't',
    section('async function channelRpc(', 'function expiringOf(') + 'return channelRpc')(
    () => ({ rpc: { call: () => new Promise(() => {}) } }),
    (fn, ms) => { assert.equal(ms, 8000); expire = fn; return 1 }, () => {}, key => key)
  const result = rpc('provider.status', {}, 8000)
  expire()
  assert.deepEqual(await result, { ok: false, reason: 'reason.timeout' })
})

test('可见时三次快轮后完整读取，隐藏暂停，重新可见立即完整读取并重新计数', () => {
  const document = {
    visibilityState: 'visible',
    addEventListener: (_, fn) => { document.change = fn },
    removeEventListener: () => {},
  }
  let tick
  const calls = []
  const setup = new Function('refresh', 'document', 'setInterval', 'clearInterval',
    section('var POLL_MS =', 'var FETCH_TIMEOUT_MS') +
    'var alive = true; return function () { refresh();' +
    section('var tick = 0;\n          var timer = setInterval', "}, 'dsh-connect-credits: polling'") + '}')
  const dispose = setup((_, fast) => calls.push(fast ? 'fast' : 'full'), document,
    (fn, ms) => { assert.equal(ms, 30000); tick = fn }, () => {})()
  for (let i = 0; i < 6; i++) tick()
  document.visibilityState = 'hidden'
  document.change()
  tick()
  tick()
  document.visibilityState = 'visible'
  document.change()
  tick()
  tick()
  dispose()
  assert.deepEqual(calls, ['full', 'fast', 'fast', 'fast', 'full', 'fast', 'fast', 'full', 'fast', 'fast'])
})
