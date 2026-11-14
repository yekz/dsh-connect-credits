// 收掉大肥鱼军械库（dsh-armory）的悬浮圆钮：规则与放行条件。
//
// 圆钮由 armory 自己 `position: fixed` 画在右下角，Host 侧没有开关，只能从样式侧收。
// 它的入口档位存在 armory 自己的 localStorage（`dsh-armory/entry`）；只有 `fab`
// 这一档圆钮是唯一入口，藏了等于把 armory 关死，必须放过。
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const source = readFileSync(new URL('../client.js', import.meta.url), 'utf8')

test('读取 armory 自己的入口档位键名', () => {
  assert.match(source, /var ARMORY_ENTRY_KEY = 'dsh-armory\/entry'/)
})

test('除 fab 档外注入隐藏圆钮的规则（!important 压过 armory 的定位样式）', () => {
  assert.match(source, /mode === 'fab' \? '' : '\.dsh-mcp-fab\{display:none!important\}'/)
})

test('规则只针对圆钮，不误伤 armory 的快捷入口与面板', () => {
  const rule = /\.dsh-mcp-fab\{display:none!important\}/
  assert.match(source, rule)
  assert.doesNotMatch(source, /\.dsh-mcp-quick[^{]*\{display:none/)
  assert.doesNotMatch(source, /\.dsh-mcp-menu[^{]*\{display:none/)
})

test('跟随 storage 变化重算，并在卸载时移除注入的 style', () => {
  assert.match(source, /window\.addEventListener\('storage', sync\)/)
  assert.match(source, /window\.removeEventListener\('storage', sync\)/)
  assert.match(source, /tag\.parentNode\.removeChild\(tag\)/)
})
