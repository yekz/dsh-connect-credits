// i18n 单源与接入守卫：文案只在 client.js 的 dcc-i18n-catalog 里定义，
// 语言只跟随 DSH locale，页头切换位置与 dsh-pocket-plugin 同款，长译文不许撑坏面板。
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { i18n } from './helpers/i18n.js'

const source = readFileSync(new URL('../client.js', import.meta.url), 'utf8')
const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8')
const { I18N, I18N_LOCALES } = i18n
const READMES = ['README.md', ...I18N_LOCALES.filter((id) => id !== 'zh').map((id) => `README.${id}.md`)]

test('单源块只出现一次，15 份词典都在块内', () => {
  assert.equal(source.split('// >>> dcc-i18n-catalog').length, 2)
  assert.equal(source.split('// <<< dcc-i18n-catalog').length, 2)
  assert.equal(I18N_LOCALES.length, 15)
  for (const id of I18N_LOCALES) assert.ok(source.includes('      ' + id + ': {'), `${id} 词典不在单源块里`)
})

test('用户可见文案不再硬编码在渲染代码里', () => {
  for (const literal of [
    "'未读到'", "'未命名账号'", "'正在读取'", "'当前账号'",
    "'复制图片'", "'下载图片'", "'上一张'", "'下一张'", "'插入输入框'", "'关闭'", "'会话图片'",
    "'可用' + ", "'限' + ",
  ]) {
    assert.equal(source.includes(literal), false, `仍有硬编码文案：${literal}`)
  }
  assert.doesNotMatch(source, /'第 ' \+ \(index \+ 1\) \+ ' 组'/)
})

test('源码引用的 t() key 都在词典里', () => {
  const used = new Set()
  for (const match of source.matchAll(/\bt\('([^']+)'/g)) used.add(match[1])
  const missing = [...used].filter((key) => !Object.hasOwn(I18N.zh, key))
  assert.deepEqual(missing, [], '源码引用了词典里不存在的 key')
  assert.ok(used.size >= 100, `t() key 数量异常（${used.size}）`)
})

test('跟随 DSH locale：注册 15 语词典、补缺的语言包、切换后重渲染', () => {
  assert.match(source, /inject: \['slots', 'connection', 'layout', 'locale'\]/)
  assert.match(source, /localeService\.register\(I18N_NS, I18N\)/)
  assert.match(source, /addLanguage\(\{ id: packId, label: I18N_LABELS\[packId\], fallback: 'en' \}\)/)
  assert.match(source, /localeService\.getLocale\(\)\.locales/)
  assert.match(source, /localeService\.subscribe\(function \(\) \{/)
  assert.match(source, /if \(panelNode\) renderPanel\(panelNode, store\.get\(\)\)/)
  assert.match(source, /applyModelTags\(\)/)
  assert.doesNotMatch(source, /localStorage[^\n]*(?:locale|language)/i, '不得把语言偏好写进插件 localStorage')
})

test('页头一键切换与 dsh-pocket-plugin 同位置：页头分割线之上的 topbar', () => {
  const topbarAt = source.indexOf("className: 'dcc-set-topbar'")
  const mastAt = source.indexOf("className: 'dcc-set-masthead'")
  assert.ok(topbarAt > 0 && mastAt > topbarAt, '语言栏必须在 masthead 之前')
  assert.match(source, /className: 'dcc-set-langs'/)
  assert.match(source, /className: 'dcc-set-lang-sep'/)
  assert.match(source, /'data-active': activeCopy === langId/)
  assert.match(source, /'aria-pressed': activeCopy === langId/)
  assert.match(source, /localeRuntime\.setLocale\(langId\)/)
  assert.match(source, /I18N_LOCALES\.length/)
  assert.match(source, /dcc-set-lang:focus-visible/)
})

test('长译文版式护栏：地域短徽标、标题/列头省略、页脚可换行', () => {
  assert.match(source, /\.dcc-tag\{[^}]*max-width:52px[^}]*text-overflow:ellipsis/)
  assert.match(source, /\.dcc-title\{[^}]*text-overflow:ellipsis/)
  assert.match(source, /\.dcc-colhead span\{[^}]*text-overflow:ellipsis/)
  assert.match(source, /\.dcc-foot\{[^}]*flex-wrap:wrap/)
  assert.match(source, /\.dcc-limit\{[^}]*text-overflow:ellipsis/)
  assert.match(source, /regionText\(block\.regionCode, true\)/, '账号行地域徽标用短写')
  assert.match(source, /if \(isRtlLocale\(\)\) node\.setAttribute\('dir', 'rtl'\)/)
})

test('locale/*.json 由 gen:locales 生成，package 声明生成脚本', () => {
  assert.equal(pkg.scripts['gen:locales'], 'node tools/gen-locales.mjs')
  assert.ok(existsSync(new URL('../tools/gen-locales.mjs', import.meta.url)))
  assert.ok(pkg.files.includes('locale/*.json'))
  assert.ok(pkg.dsh.client.inject.includes('@deepseek-ai/dsh-client-locale'))
})

test('BUILD 与 package.json 版本一致', () => {
  assert.match(source, new RegExp("var BUILD = '" + pkg.version.replace(/\./g, '\\.') + "'"))
})

test('README 15 个语言版本齐全，且每份都链接到其它 14 份', () => {
  assert.equal(READMES.length, 15)
  for (const file of READMES) {
    assert.ok(existsSync(new URL('../' + file, import.meta.url)), `缺少 ${file}`)
    const body = file === 'README.md' ? readme : readFileSync(new URL('../' + file, import.meta.url), 'utf8')
    for (const target of READMES) {
      if (target === file) continue
      assert.match(body, new RegExp('href=["\']' + target.replace(/\./g, '\\.') + '["\']'), `${file} 缺少到 ${target} 的链接`)
    }
  }
})

