// i18n 词典：15 种语言、键集合与占位符一致、回退规则、locale 生成物同步。
// 单源在 client.js 的 dcc-i18n-catalog 标记之间，locale/*.json 由 tools/gen-locales.mjs 生成。
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { test } from 'node:test'
import { i18n } from './helpers/i18n.js'
import { checkLocaleFiles, renderLocaleJson } from '../tools/gen-locales.mjs'

const {
  I18N, I18N_META, I18N_LOCALES, I18N_LABELS, I18N_SHORT, I18N_RTL, I18N_FALLBACK,
  translateIn, normalizeLocaleId, dataLanguage,
} = i18n
const root = new URL('..', import.meta.url)
const read = (rel) => readFileSync(new URL(rel, root), 'utf8')
const placeholders = (text) => [...String(text).matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort()

test('15 种语言固定顺序，回退中文', () => {
  assert.deepEqual([...I18N_LOCALES], ['zh', 'en', 'ja', 'ko', 'ru', 'hi', 'es', 'fr', 'ar', 'bn', 'pt', 'ur', 'id', 'de', 'tr'])
  assert.equal(I18N_FALLBACK, 'zh')
  assert.deepEqual([...I18N_RTL], ['ar', 'ur'])
  for (const id of I18N_LOCALES) {
    assert.equal(typeof I18N[id], 'object', `${id} 词典缺失`)
    assert.equal(typeof I18N_LABELS[id], 'string')
    assert.equal(typeof I18N_SHORT[id], 'string')
    assert.ok(I18N_SHORT[id].length <= 3, `${id} 短标签过长`)
  }
})

test('每种语言的键集合、占位符、非空性与中文母版完全一致', () => {
  const base = Object.keys(I18N.zh).sort()
  assert.ok(base.length >= 160, `词条数异常（${base.length}）`)
  for (const id of I18N_LOCALES) {
    assert.deepEqual(Object.keys(I18N[id]).sort(), base, `${id} 的键与 zh 不一致`)
    for (const key of base) {
      const value = I18N[id][key]
      assert.equal(typeof value, 'string', `${id}/${key} 必须是字符串`)
      assert.ok(value.trim().length > 0, `${id}/${key} 不能为空`)
      assert.ok(!/[\u200b\ufeff]/.test(value), `${id}/${key} 含零宽字符或 BOM`)
      assert.deepEqual(placeholders(value), placeholders(I18N.zh[key]), `${id}/${key} 占位符不一致`)
    }
  }
})

test('15 份市场元数据齐全，detail 指向存在的文件', () => {
  const files = readdirSync(new URL('locale', root)).filter((name) => name.endsWith('.json')).sort()
  assert.deepEqual(files, I18N_LOCALES.map((id) => `${id}.json`).sort())
  for (const id of I18N_LOCALES) {
    const meta = I18N_META[id]
    assert.equal(typeof meta.title, 'string')
    assert.ok(meta.title.trim().length > 0)
    assert.equal(typeof meta.description, 'string')
    assert.ok(meta.description.trim().length > 0)
    assert.ok(existsSync(new URL(meta.detail, root)), `${id} 的 meta.detail 不存在`)
    assert.equal(read(`locale/${id}.json`), renderLocaleJson(id), `locale/${id}.json 与单源不一致`)
  }
  assert.deepEqual(checkLocaleFiles(), [], 'locale 生成物过期，请跑 npm run gen:locales')
})

test('locale 归一：地区后缀归到主语言，未支持语言回退中文', () => {
  assert.equal(normalizeLocaleId('ja-JP'), 'ja')
  assert.equal(normalizeLocaleId('ko-KR'), 'ko')
  assert.equal(normalizeLocaleId('pt-BR'), 'pt')
  assert.equal(normalizeLocaleId('de-DE'), 'de')
  assert.equal(normalizeLocaleId('ar-EG'), 'ar')
  assert.equal(normalizeLocaleId('xx'), null)
  assert.equal(translateIn('it', 'panel.title'), I18N.zh['panel.title'])
  assert.equal(translateIn('es-MX', 'panel.title'), I18N.es['panel.title'])
  assert.equal(translateIn('ar', 'panel.title'), I18N.ar['panel.title'])
})

test('translateIn 替换占位符、保留未知占位符、缺键回显 key', () => {
  assert.equal(translateIn('en', 'tooltip.credits', { value: '12.5' }), 'Credits 12.5')
  assert.equal(translateIn('zh', 'tooltip.credits', { value: '12.5' }), '积分 12.5')
  assert.equal(translateIn('en', 'panel.accountsCount', { n: 3 }), 'Accounts: 3')
  assert.equal(translateIn('en', 'panel.accountsCount', { n: 3, extra: 'x' }), 'Accounts: 3')
  assert.equal(translateIn('en', 'missing-key'), 'missing-key')
})

test('地域短徽标不超过 4 个字符（窄面板里不许撑列）', () => {
  for (const id of I18N_LOCALES) {
    for (const key of ['region.cnShort', 'region.intlShort']) {
      assert.ok([...I18N[id][key]].length <= 4, `${id}/${key} 超过 4 字符：${I18N[id][key]}`)
    }
  }
})

test('连接器只给中/英营销文案：中文界面取 zh，其它语言取 en', () => {
  assert.equal(dataLanguage(), 'zh')
})

