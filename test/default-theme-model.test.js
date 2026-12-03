// 默认主题（未启用 dsh-claude-style）下模型列表仍能高亮、贴胶囊、显示分组积分。
//
// 默认主题的行把 provider/model 标识写在行内名字节点 data-provider-id/data-model-id 上，
// claude 主题则写在行元素 data-dsh-claude-provider/model 上。这里钉住两件事：
//   ① 统一的行/分组遍历同时认两套 DOM，且从稳定属性取值；
//   ② 高亮 CSS 不依赖主题的哈希类名/专属类，默认主题下也能着色。
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const source = readFileSync(new URL('../client.js', import.meta.url), 'utf8')

function slice(start, end) {
  const a = source.indexOf(start)
  const b = source.indexOf(end, a)
  assert.ok(a > 0 && b > a, `client.js 里找不到代码段 ${start} → ${end}`)
  return source.slice(a, b)
}

// ── 统一行遍历：两套 DOM 都返回行描述符 ────────────────────────────
const modelRowsCode = slice('function modelRows()', 'function modelHacksActive()')
const { modelRows } = new Function('document', modelRowsCode + 'return { modelRows };')(fakeDocument())

function fakeElement({ attrs = {}, className = '', children = [], tag = 'button' } = {}) {
  const node = {
    tagName: tag.toUpperCase(),
    attrs,
    className,
    children: [],
    parentNode: null,
    getAttribute(name) { return Object.prototype.hasOwnProperty.call(this.attrs, name) ? this.attrs[name] : null },
    hasAttribute(name) { return Object.prototype.hasOwnProperty.call(this.attrs, name) },
    querySelector(sel) { return this.children.find(child => matches(child, sel)) || null },
    querySelectorAll(sel) { return this.children.filter(child => matches(child, sel)) },
    appendChild(child) { child.parentNode = this; this.children.push(child); return child },
    insertBefore(child, ref) {
      child.parentNode = this
      const at = ref ? this.children.indexOf(ref) : -1
      if (at < 0) this.children.push(child)
      else this.children.splice(at, 0, child)
      return child
    },
    get nextSibling() {
      if (!this.parentNode) return null
      const at = this.parentNode.children.indexOf(this)
      return this.parentNode.children[at + 1] || null
    },
    closest(sel) { return matches(this, sel) ? this : (this.parentNode ? this.parentNode.closest(sel) : null) },
  }
  for (const child of children) { child.parentNode = node; node.children.push(child) }
  return node
}

function matches(node, sel) {
  if (sel.startsWith('.')) return String(node.className).split(/\s+/).includes(sel.slice(1))
  if (sel.includes('[')) {
    const tag = sel.slice(0, sel.indexOf('[')).toUpperCase()
    if (tag && tag !== node.tagName) return false
    const attrs = [...sel.matchAll(/\[([\w-]+)(?:="([^"]*)")?\]/g)]
    return attrs.every(([, name, value]) => {
      if (!node.hasAttribute(name)) return false
      return value === undefined || node.getAttribute(name) === value
    })
  }
  return sel.toUpperCase() === node.tagName
}

function fakeDocument() {
  const name = fakeElement({ tag: 'span', attrs: { 'data-provider-id': 'workbuddy', 'data-model-id': 'V4.1-Flash' } })
  const optionCopy = fakeElement({ tag: 'span', className: 'optionCopy', children: [name] })
  const nativeButton = fakeElement({ tag: 'button', className: 'option', attrs: { role: 'menuitemradio' }, children: [optionCopy] })
  const line = fakeElement({ tag: 'span', className: 'dsh-claude-model-line' })
  const claudeRow = fakeElement({ tag: 'div', attrs: { 'data-dsh-claude-provider': 'trae', 'data-dsh-claude-model': 'seed' }, children: [line] })
  const menu = fakeElement({ tag: 'div', attrs: { 'data-model-menu': '' } })
  menu.appendChild(nativeButton)
  return {
    querySelectorAll(sel) {
      if (sel.includes('[data-dsh-claude-provider]')) return [claudeRow]
      if (sel.includes('[data-provider-id]')) return [name]
      return []
    },
    querySelector(sel) { return this.querySelectorAll(sel)[0] || null },
  }
}

test('modelRows 同时返回 claude 行与默认主题行，标识取自各自稳定属性', () => {
  const rows = modelRows()
  assert.equal(rows.length, 2)
  const claude = rows.find(row => row.provider === 'trae')
  const native = rows.find(row => row.provider === 'workbuddy')
  assert.ok(claude && native, '两套 DOM 都应返回行描述符')
  assert.equal(claude.model, 'seed')
  assert.equal(native.model, 'V4.1-Flash')
})

test('默认主题的胶囊插在名字节点之后，不改写宿主节点', () => {
  const rows = modelRows()
  const native = rows.find(row => row.provider === 'workbuddy')
  const chip = fakeElement({ tag: 'span' })
  native.insert(chip)
  assert.notEqual(native.name, chip, '名字节点不能被替换')
  assert.equal(native.name.nextSibling, chip, '胶囊应跟在名字节点后面')
})

// ── 高亮 CSS 与早退开关 ────────────────────────────────────────────
test('两套主题都只给名字容器下发文字色，不依赖主题易变的类名', () => {
  // 名字、倍率、促销标签挤在同一段文字里，CSS 拆不开；不拆 DOM，给容器上色。
  assert.match(source, /\[data-provider-id\]\[data-dcc-kw="1"\] \[data-slot\]{color:#5686fe/)
  assert.match(source, /\[data-provider-id\]\[data-dcc-kw="4"\] \[data-slot\]{color:#9e56fe/)
  assert.match(source, /\.dsh-claude-model-option \[data-dcc-kw="1"\] \.dsh-claude-model-label{color:#5686fe/)
  assert.doesNotMatch(source, /\.dsh-claude-model-line \.dsh-claude-model-name\[data-dcc-kw\]/)
})

test('高亮只改文字色，不加底色', () => {
  // 底色会把行尾的倍率/标签一起框成色块，所以一条 background 都不该有。
  assert.doesNotMatch(source, /\[data-provider-id\]\[data-dcc-kw="1"\][^{]*\{[^}]*background/)
  assert.doesNotMatch(source, /\.dsh-claude-model-option \[data-dcc-kw="1"\]{background/)
})

test('连接器自己的促销标签与徽标保住原色', () => {
  assert.match(source, /\[data-provider-id\]\[data-dcc-kw\] \[class\*="badge"\]/)
  assert.match(source, /\[class\*="promo"\] \*\{color:revert!important\}/)
  assert.match(source, /\.dsh-claude-model-option \[data-dcc-kw\] \[class\*="badge"\]/)
})

test('高亮不拆宿主 DOM，只打属性', () => {
  // 拆 span 会破坏连接器标签结构，也会让 display:contents 链上的文字失去盒子。
  assert.doesNotMatch(source, /data-dcc-name/)
  assert.doesNotMatch(source, /data-dcc-split/)
  assert.doesNotMatch(source, /NAME_RATE/)
})

test('积分徽标用主题强调色，不用在默认主题下发白的 brand-primary', () => {
  assert.match(source, /--dsw-alias-brand-primary-new-colorprimary-new-color/)
  assert.doesNotMatch(source, /\.dcc-gcredits\{[^}]*color:var\(--dsw-alias-brand-primary, #d97757\)/)
})

test('供应商分组头整行带实色底与圆角，积分徽标右对齐', () => {
  // 底色要实色：透明叠加在深色菜单上区分度不够。
  assert.match(source, /\[data-menu-group-heading\]{display:flex!important[^}]*background:var\(--dsw-alias-interactive-bg-hover-solid/)
  assert.doesNotMatch(source, /\[data-menu-group-heading\]{[^}]*background:color-mix/)
  assert.match(source, /\[data-menu-group-heading\]{[^}]*border-radius/)
  assert.match(source, /\[data-menu-group-heading\] \.dcc-gcredits{margin-left:auto!important/)
})


test('三处模型 DOM hack 都先检查统一开关 modelHacksActive', () => {
  assert.equal((source.match(/if \(!modelHacksActive\(\)\) return;/g) || []).length, 3)
})

test('模型弹层观察器认默认主题节点', () => {
  assert.match(source, /data-model-menu\], \[data-provider-id\]/)
})

test('分组头遍历同时认 claude 的 rule 与默认主题的 menu group heading', () => {
  assert.match(source, /querySelectorAll\('\.dsh-claude-model-group-section'\)/)
  assert.match(source, /querySelectorAll\('\[data-model-menu\] section\[data-menu-group\]'\)/)
  assert.match(source, /data-menu-group-heading/)
})
