// 默认主题下积分面板和设置弹窗必须和 DSH 原生菜单表面一致，不能是一块灰。
// DSH 原生菜单用 --dsw-specific-menu（半透明 fill）+ --dsw-menu-backdrop-filter
// （40px 背景模糊），明暗主题各自给值。插件原来用 --dsw-alias-bg-overlay，
// 是一块不透明的灰蓝板。这里钉住两处浮层都用新令牌链。
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const source = readFileSync(new URL('../client.js', import.meta.url), 'utf8')

function cssRule(selector) {
  const line = source.split('\n').find(item => item.includes(`'.${selector.slice(1)}{`))
  assert.ok(line, `client.js 里找不到 CSS 规则 ${selector}`)
  return line
}

test('.dcc-panel 积分面板用 DSH 原生菜单表面令牌', () => {
  const rule = cssRule('.dcc-panel')
  assert.ok(rule.includes('--dsw-specific-menu'), '积分面板应使用 DSH 原生菜单表面令牌')
  assert.ok(rule.includes('--dsh-claude-card'), 'claude 主题令牌仍优先')
  assert.ok(rule.includes('backdrop-filter'), '积分面板应带背景模糊，和 DSH 原生菜单一致')
  assert.ok(!/background:[^;]*--dsw-alias-bg-overlay/.test(rule), '不能把 bg-overlay 当主背景')
})

test('.dcc-settings 用 DSH 原生菜单表面令牌，不直接用 bg-overlay', () => {
  const rule = cssRule('.dcc-settings')
  assert.ok(rule.includes('--dsw-specific-menu'), '弹窗应使用 DSH 原生菜单表面令牌')
  assert.ok(rule.includes('--dsh-claude-card'), 'claude 主题令牌仍优先')
  assert.ok(rule.includes('backdrop-filter'), '弹窗应带背景模糊，和 DSH 原生菜单一致')
})

test('.dcc-kwinput 背景跟主题层色，不用硬编码', () => {
  const rule = cssRule('.dcc-kwinput')
  assert.ok(rule.includes('--dsh-claude-chip'), 'claude 主题层色优先')
  assert.ok(rule.includes('--dsw-alias-bg-layer-1'), '默认主题回落到宿主层色')
})

test('.dcc-btn 背景跟主题层色，不用硬编码', () => {
  const rule = cssRule('.dcc-btn')
  assert.ok(rule.includes('--dsh-claude-chip'), 'claude 主题层色优先')
  assert.ok(rule.includes('--dsw-alias-bg-layer-1'), '默认主题回落到宿主层色')
})

// 回归：主按钮曾写死 color:#fff，而底色取 --dsw-alias-brand-primary。
// 暗色主题下该令牌是近白色（neutral-bluish-50），白字白底就成了一个白块。
test('主按钮前景跟底色成对取，不写死白色', () => {
  const line = source.split('\n').find(item => item.includes('.dcc-btn[data-primary="true"]{'))
  assert.ok(line, 'client.js 里找不到主按钮规则')
  assert.ok(!/color:#fff(;|\})/.test(line), '主按钮不能写死 #fff 前景')
  assert.ok(line.includes('--dsw-alias-label-primary-foreground'), '前景应取宿主的按钮前景令牌')
  assert.ok(line.includes('--dsw-alias-button-primary-fill'), '底色应取宿主的按钮填充令牌')
})
