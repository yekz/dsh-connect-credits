// 「临期没读到」不许画成 0。
//
// 真事故：workbuddy 的 /usage 里 pool.accounts[] 不带 expiringSoon，补数逻辑
// 又只回填 credits，于是每个账号的 expiringSoon 都是 null。面板的 fmt(null)
// 会画「—」（没问题），但分组合计和总计是从 0 累加上去的，一旦某条渠道
// 真给了 0，整列就分不清「确实没有要过期的」和「根本没读到」。
// 这里钉住 buildGroups() 的 hasExpiring 口径。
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

const helpers =
  sliceFn('sourceHasFreeModel', 'function countLimitFor') +
  sliceFn('countLimitFor', 'function limitOfAccount')

const START = 'function buildGroups'
const END = 'var alive = true'
const startAt = source.indexOf(START)
const endAt = source.indexOf(END, startAt)
assert.ok(startAt > 0 && endAt > startAt, 'client.js 里找不到 buildGroups')

// buildGroups() 是按 SOURCES 的顺序给 results 配对的，空数组等于一个分组都不建。
const SOURCES = [{ channel: 'workbuddy', channelLabel: 'WorkBuddy', regionCode: 'cn' }]

function build(results, extraGroups) {
  const body = source.slice(startAt, endAt) + 'return { buildGroups };'
  const factory = new Function('SOURCES', 'ACCOUNT_LEVEL_LIMITS', i18nPrelude() + helpers + body)
  const api = factory(SOURCES, { 'out-of-credit': true, 'credential-rejected': true, 'account-restricted': true })
  return api.buildGroups(results, extraGroups)
}

function sourceResult(accounts) {
  return { ok: true, accounts, models: [{ rate: 0 }] }
}

test('临期没读到：合计留 0 但 hasExpiring 为假，渲染层据此画「—」', () => {
  const built = build([sourceResult([{ name: 'A', credits: 100, expiringSoon: null }])])
  assert.equal(built.totals.expiringSoon, 0)
  assert.equal(built.totals.hasExpiring, false, '没读到不许置真')
  assert.equal(built.groups[0].hasExpiring, false)
})

test('临期真读到 0：hasExpiring 为真，合计照画 0', () => {
  const built = build([sourceResult([{ name: 'A', credits: 100, expiringSoon: 0 }])])
  assert.equal(built.totals.expiringSoon, 0)
  assert.equal(built.totals.hasExpiring, true, '真 0 必须置真，否则会画成「—」')
  assert.equal(built.groups[0].hasExpiring, true)
})

test('只有部分账号读到临期时也置真，合计只累加读到的', () => {
  const built = build([sourceResult([
    { name: 'A', credits: 100, expiringSoon: 32.27 },
    { name: 'B', credits: 200, expiringSoon: null },
  ])])
  assert.equal(built.totals.hasExpiring, true)
  assert.equal(built.totals.expiringSoon, 32.27)
})

test('一个账号都没读到临期时总计仍是「没读到」', () => {
  const built = build([sourceResult([
    { name: 'A', credits: 100, expiringSoon: null },
    { name: 'B', credits: 200 },
  ])])
  assert.equal(built.totals.hasExpiring, false)
  assert.equal(built.totals.expiringSoon, 0)
})
