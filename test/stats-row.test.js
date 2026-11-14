// 手机端输入区上方那两行状态（模型/权限一行、tok/s·费用·缓存命中一行）的尺度。
//
// 这两行是主题 dsh-claude-style 搭的：inline-stats 的 gap 是桌面的 10px、字号 13px，
// 尾部的上下文圆环还多带一截右内边距。窄屏上它们叠起来就是「宽度吃紧、整块看着偏左」。
// 覆盖只能写在本插件的 CSS 里（dsh-pocket 只管外壳），并且只在 max-width:767px 生效。
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const source = readFileSync(new URL('../client.js', import.meta.url), 'utf8')

/** 取 `@media (max-width:767px){ … '}'` 之间那段（本文件里只有一处）。 */
function mobileBlock() {
  const start = source.indexOf("'@media (max-width:767px){'")
  assert.ok(start >= 0, '缺少手机端媒体查询')
  const end = source.indexOf("'}'", start)
  assert.ok(end > start, '手机端媒体查询没有闭合')
  return source.slice(start, end)
}

test('状态行按手机尺度收紧：组间距 10→6、字号 13→11.5、行高 20→16', () => {
  const block = mobileBlock()
  const rule = /'\.dsh-claude-inline-stats\{([^}]*)\}'/.exec(block)
  assert.ok(rule, '状态行必须在手机媒体查询里被覆盖')
  assert.match(rule[1], /gap:6px!important/)
  assert.match(rule[1], /font-size:11\.5px!important/)
  assert.match(rule[1], /line-height:16px!important/)
})

test('收尾那颗上下文圆环不带右外边距，居中才不被推偏', () => {
  const block = mobileBlock()
  assert.match(block, /'\[data-dsh-claude-context-meter\]\{[^}]*margin-right:0!important/)
  assert.match(block, /'\[data-dsh-claude-context-meter\] button\{[^}]*padding-right:0!important/)
  assert.match(block, /'\[data-dsh-claude-context-meter\] svg\{[^}]*margin-right:0!important/)
})

test('两行之间的竖直留白收成 2px', () => {
  assert.match(mobileBlock(), /'\[data-composer-card="true"\]\{row-gap:2px!important\}'/)
})

test('这些覆盖不落到桌面上', () => {
  // 桌面块（媒体查询之外）不许出现同名覆盖。
  const outside = source.replace(mobileBlock(), '')
  assert.doesNotMatch(outside, /\.dsh-claude-inline-stats\{gap:6px/)
})
