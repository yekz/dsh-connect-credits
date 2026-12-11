// 收起态的面板落点：槽位卡真的占位才躲进槽位，否则浮动兜底。
//
// claude-style 的页脚接管（data-dsh-claude-footer-takeover）会把 sidebar.footer.action
// 里的内容镜像到账号浮层，原地槽位变成 0×0。旧逻辑只看「桌面 + 非窄轨」就
// 把浮动面板 display:none，结果侧栏里没有积分，只剩头像菜单里那一份。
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

function makeCard({ width, height, display = 'block', visibility = 'visible' } = {}) {
  return {
    isConnected: true,
    getBoundingClientRect: () => ({ width: width || 0, height: height || 0 }),
  };
}

function makeCheck(card, style = { display: 'block', visibility: 'visible' }) {
  const code = slice('function slotCardVisible()', 'function removeStalePanels')
  const document = { querySelector: selector => (selector === '[data-slot="sidebar.footer.action"] .dcc-slot-mini' ? card : null) };
  const window = { getComputedStyle: () => style };
  return new Function('document', 'window', code + 'return { slotCardVisible };')(document, window)
}

test('槽位卡 0×0（被主题移到账号浮层）：判定为不可见', () => {
  assert.equal(makeCheck(makeCard({ width: 0, height: 0 })).slotCardVisible(), false)
})

test('槽位卡正常占位：判定为可见', () => {
  assert.equal(makeCheck(makeCard({ width: 264, height: 76 })).slotCardVisible(), true)
})

test('槽位卡被 display:none / visibility:hidden：判定为不可见', () => {
  const card = makeCard({ width: 264, height: 76 })
  assert.equal(makeCheck(card, { display: 'none', visibility: 'visible' }).slotCardVisible(), false)
  assert.equal(makeCheck(card, { display: 'block', visibility: 'hidden' }).slotCardVisible(), false)
})

test('槽位里根本没有卡：判定为不可见', () => {
  assert.equal(makeCheck(null).slotCardVisible(), false)
})

test('收起态：只有槽位可见时才隐藏浮动面板，否则渲染兜底卡', () => {
  assert.match(source, /!isMobileLayout\(\) && !isRailLayout\(\) && slotCardVisible\(\)/)
  assert.match(source, /data-dcc-fallback', 'slot'/)
  assert.match(source, /node\.appendChild\(buildMiniCard\(state\)\)/)
})

test('槽位可见性翻转时 positionPanel 立刻重画', () => {
  assert.match(source, /var slotShown = slotCardVisible\(\)/)
  assert.match(source, /slotShown !== lastSlotVisible[\s\S]*?renderPanel\(node, store\.get\(\)\)/)
})

test('兜底态去掉面板自身的边框与内边距，避免双层卡片', () => {
  assert.match(source, /\.dcc-panel\[data-dcc-fallback="slot"\]\{[^}]*padding:0/)
  assert.match(source, /\.dcc-panel\[data-dcc-fallback="slot"\]\{[^}]*border:0/)
})

test('兜底态给迷你卡补不透明底卡，避免侧栏标题透上来', () => {
  assert.match(source, /\.dcc-panel\[data-dcc-fallback="slot"\] \.dcc-mini-card\{[^}]*box-sizing:border-box/)
  assert.match(source, /\.dcc-panel\[data-dcc-fallback="slot"\] \.dcc-mini-card\{[^}]*background:var\(--dsh-claude-card/)
})

test('兜底面板锚在主题页脚整块的上沿，不压 seat copy', () => {
  assert.match(source, /\[data-dsh-claude-part~="foot-area"\]/)
  assert.match(source, /anchorTop = Math\.min\(anchorTop, footRect\.top\)/)
})

test('页脚接管时面板插进 footArea 流里，不再 fixed 遮挡会话', () => {
  assert.match(source, /function footerEmbedSeat\(\)/)
  assert.match(source, /data-dcc-embed', 'footer'/)
  assert.match(source, /foot\.insertBefore\(node, settings\)/)
  assert.match(source, /setProperty\('display', 'block', 'important'\)/)
  assert.match(source, /function releaseFooterEmbed\(node\)[\s\S]*?removeProperty\('display'\)/)
})

test('嵌入态只占页脚高度，定位分支直接返回', () => {
  assert.match(source, /var embedSeat = footerEmbedSeat\(\);[\s\S]*?embedPanelInFooter\(node, embedSeat\);[\s\S]*?return;/)
  assert.match(source, /\.dcc-panel\[data-dcc-embed="footer"\]\{[^}]*display:block!important/)
})

test('嵌入展开态按侧栏高度 80% 封顶', () => {
  assert.match(source, /side\.height \* 0\.8/)
  assert.match(source, /var capValue = Math\.max\(200, cap\) \+ 'px'/)
  assert.match(source, /setProperty\('max-height', capValue, 'important'\)/)
})

test('面板内滚轮按 deltaY 自己推 scrollTop，到边放回外层', () => {
  assert.match(source, /function onPanelWheel\(event\)/)
  assert.match(source, /var max = node\.scrollHeight - node\.clientHeight/)
  assert.match(source, /node\.scrollTop = next/)
  assert.match(source, /addEventListener\('wheel', onPanelWheel, \{ passive: false \}\)/)
  assert.match(source, /removeEventListener\('wheel', onPanelWheel\)/)
})

// claude-style 的页脚接管把 sidebar.footer.action 镜像进账号浮层。插件自己
// 已把完整面板嵌进 foot-area，浮层里那份镜像就是用户看到的重复积分块。
test('槽位卡打 overlay 标记，主题不再把积分块镜像进账号浮层', () => {
  const card = slice("return h('div', {", '}, rows);')
  assert.match(card, /'data-dsh-claude-footer-overlay': ''/)
  assert.match(card, /className: 'dcc-slot-mini'/)
})

