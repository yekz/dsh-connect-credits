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

// claude-style 的页脚接管把整块 foot-area 嵌进账号浮层。插件已把完整面板
// 嵌进 foot-area，槽位卡再显示就是第二份。两个措施缺一不可：
// 1) 槽位卡打 overlay 标记，主题镜像 walker 跳过它，账号菜单不出现克隆；
// 2) 主题 rk() 会清掉祖先的 footer-hidden 让槽位卡显示，所以接管期用 CSS
//    强制隐藏槽位卡，否则它和嵌入面板叠成两份。
test('页脚接管期隐藏槽位卡 + overlay 标记，避免两份积分', () => {
  assert.match(source, /body\[data-dsh-claude-style\]\[data-dsh-claude-footer-takeover="true"\] \[data-dsh-claude-part~="foot-area"\] \[data-slot="sidebar\.footer\.action"\] \.dcc-slot-mini\[data-dsh-claude-footer-overlay\]\{display:none!important\}/)
  const card = slice("return h('div', {", '}, rows);')
  assert.match(card, /'data-dsh-claude-footer-overlay': ''/)
  assert.match(card, /className: 'dcc-slot-mini'/)
})


// 执行真实的渲染、面板归属与定位代码；DOM 只模拟这些路径用到的 API。
function makePositionHarness() {
  function makeNode(className = '') {
    const attrs = new Map()
    const priorities = new Map()
    const children = []
    return {
      className, children, parentNode: null, isConnected: true,
      get parentElement() { return this.parentNode },
      get firstChild() { return children[0] },
      style: {
        display: '',
        setProperty(name, value, priority = '') { this[name] = value; priorities.set(name, priority) },
        getPropertyValue(name) { return this[name] ?? '' },
        getPropertyPriority(name) { return priorities.get(name) ?? '' },
        removeProperty(name) { delete this[name]; priorities.delete(name) },
      },
      setAttribute(name, value) { attrs.set(name, value) },
      getAttribute(name) { return attrs.get(name) ?? null },
      hasAttribute(name) { return attrs.has(name) },
      removeAttribute(name) { attrs.delete(name) },
      appendChild(child) {
        child.parentNode?.removeChild(child)
        children.push(child)
        child.parentNode = this
      },
      removeChild(child) { children.splice(children.indexOf(child), 1); child.parentNode = null },
    }
  }

  const state = { shown: false, status: 'ready', totals: { hasCredits: true, credits: 13438.07 }, groups: [{}] }
  const layout = { rail: false, mobile: false, slotWidth: 264 }
  const panel = makeNode('dcc-panel')
  const slot = { isConnected: true, getBoundingClientRect: () => ({ width: layout.slotWidth, height: 76 }) }
  const body = makeNode()
  body.appendChild(panel)
  const foot = makeNode()
  foot.querySelector = () => null
  foot.getBoundingClientRect = () => ({ width: 264, height: 96, top: 800 })
  body.appendChild(foot)
  const document = {
    body,
    querySelector(selector) {
      if (selector === '[data-slot="sidebar.footer.action"] .dcc-slot-mini') return slot
      if (selector === '[data-dsh-claude-part~="foot-area"]') return foot
      return null
    },
    querySelectorAll: selector => selector === '.dcc-panel' ? [panel] : [],
  }
  const window = { innerWidth: 1280, innerHeight: 900, getComputedStyle: () => ({ display: 'block', visibility: 'visible' }) }
  const api = new Function('document', 'window', 'panelNode', 'state', 'layout', 'makeNode', `
    var BUILD = 'test', panel = panelNode, store = { get: () => state };
    var console = { log() {} };
    var lastSlotVisible = null, lastRailMode = false, dragging = false;
    var ICONS = {}, POCKET_APP_URL = '';
    var publishCredits = () => {}, isRtlLocale = () => false;
    var t = key => key, fmt = String, goQuotaNode = () => null;
    var make = (tag, cls) => makeNode(cls), makeButton = () => makeNode();
    var groupNode = () => makeNode('group'), buildMiniCard = () => makeNode('dcc-mini-card');
    var isRailLayout = () => layout.rail, isMobileLayout = () => layout.mobile;
    var avatarRowRect = () => null, placeMobile = () => {};
    ${slice('var INSTANCE_ID = BUILD', 'function make(')}
    ${slice('function renderPanel(', 'function avatarRowRect(')}
    ${slice('function positionPanel()', 'var dragPosition =')}
    ${slice('function slotCardVisible()', 'function removeStalePanels')}
    return { positionPanel, render: () => renderPanel(panel, state) };
  `)(document, window, panel, state, layout, makeNode)

  function hidden() {
    // 仅模拟本用例依赖的一条插件 CSS；浏览器优先采用内联 display。
    if (panel.style.display) return panel.style.display === 'none'
    return panel.getAttribute('data-dcc-slot-only') === 'true' &&
      source.includes('.dcc-panel[data-dcc-slot-only="true"]{display:none}')
  }
  return { ...api, state, layout, panel, body, foot, hidden }
}

test('默认主题宽侧栏：有积分的槽位卡可见时，持续定位也不显示折叠空壳，仍可展开', () => {
  const h = makePositionHarness()
  h.render()
  h.positionPanel()
  assert.equal(h.hidden(), true, '首次定位后只显示槽位卡')
  h.positionPanel()
  h.positionPanel()
  assert.equal(h.hidden(), true, '槽位可见性未变化，不应重新显示空壳')

  h.state.shown = true
  h.render()
  h.positionPanel()
  assert.equal(h.hidden(), false, '展开后必须显示完整面板')
  assert.ok(h.panel.children.some(node => node.className === 'dcc-total'))
})

test('折叠时槽位消失、恢复，或进入窄轨，仍只有对应布局的面板', () => {
  const h = makePositionHarness()
  h.positionPanel()
  h.layout.slotWidth = 0
  h.positionPanel()
  assert.equal(h.hidden(), false)
  assert.equal(h.panel.getAttribute('data-dcc-fallback'), 'slot')
  assert.ok(h.panel.children.some(node => node.className === 'dcc-mini-card'))

  h.layout.slotWidth = 264
  h.positionPanel()
  assert.equal(h.hidden(), true)

  h.layout.rail = true
  h.positionPanel()
  assert.equal(h.hidden(), false)
  assert.equal(h.panel.getAttribute('data-rail'), 'true')

  h.layout.rail = false
  h.positionPanel()
  assert.equal(h.hidden(), true)

  h.layout.mobile = true
  h.render()
  h.positionPanel()
  assert.equal(h.hidden(), false)
  assert.ok(h.panel.children.some(node => node.className === 'dcc-mobile-line'))
})

test('Claude-style 页脚接管后再回到默认主题，不会露出折叠空壳', () => {
  const h = makePositionHarness()
  h.positionPanel()

  h.body.setAttribute('data-dsh-claude-footer-takeover', 'true')
  h.layout.slotWidth = 0
  h.positionPanel()
  h.positionPanel()
  assert.equal(h.panel.parentNode, h.foot)
  assert.equal(h.hidden(), false)

  h.body.removeAttribute('data-dsh-claude-footer-takeover')
  h.layout.slotWidth = 264
  h.positionPanel()
  assert.equal(h.panel.parentNode, h.body)
  assert.equal(h.hidden(), true, '解除嵌入时清除内联样式，不应影响槽位独占')
  h.positionPanel()
  assert.equal(h.hidden(), true)
})
