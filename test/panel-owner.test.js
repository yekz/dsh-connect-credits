// 面板归属（window.__dshConnectCreditsPanelOwner）的自愈。
//
// 主题启用/关闭与热重载会让同一份 client 再 apply 一次。旧实例被销毁时可能
// 只留下 window 上的归属字符串，节点已经没了；幸存实例的 positionPanel 会
// 认定自己不是持有者，把面板写成 inline display:none。之后即使它拿到了归属，
// 也没有任何地方会把 display 清回来 —— 于是侧栏唯一的面板永久消失。
//
// 这里钉三条规则：
//   1. 没有别的 .dcc-panel 节点时，归属标记是幽灵，必须无条件接管；
//   2. 接管/持有面板时清掉 display:none；
//   3. 卸载时只释放自己的归属，不覆盖下一份实例。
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

const OWNER_KEY = '__dshConnectCreditsPanelOwner'
const BUILD = '1.12.27'

function makeNode(display) {
  const style = {
    _display: display || '',
    setProperty(name, value) { if (name === 'display') this._display = value },
    removeProperty(name) { if (name === 'display') this._display = '' },
  }
  return { parentNode: {}, style }
}

function makeHarness({ owner = null, selfDisplay = '', foreign = [] } = {}) {
  const code = slice('var INSTANCE_ID = BUILD', 'function make(')
  const self = makeNode(selfDisplay)
  const nodes = [self].concat(foreign)
  const win = {}
  if (owner !== null) win[OWNER_KEY] = owner
  const document = { querySelectorAll: () => nodes }
  // client.js 在这段里除了 Math.random 还会用 Math.max，桩要一起给。
  const Math = { random: () => 0.314159, max: (...args) => globalThis.Math.max(...args), min: (...args) => globalThis.Math.min(...args) };
  const api = new Function(
    'BUILD', 'window', 'document', 'initialPanel', 'Math',
    'var panelNode = initialPanel;' + code +
    'return { claimOwnership, ownsPanel, takeOwnership, releaseOwnership, hideForeignPanels, panelNode: panelNode, INSTANCE_ID: INSTANCE_ID };',
  )(BUILD, win, document, self, Math)
  return { api, win, self, nodes }
}

test('幽灵归属 + 页面上只剩自己：接管并清掉 display:none', () => {
  const h = makeHarness({ owner: '1.12.27:dead', selfDisplay: 'none' })
  h.api.hideForeignPanels()
  assert.equal(h.api.ownsPanel(), true, '没有别人的节点时必须接管')
  assert.equal(h.win[OWNER_KEY], h.api.INSTANCE_ID, '归属应改成当前实例')
  assert.equal(h.self.style._display, '', '接管后必须把隐藏清掉')
})

test('页面上还有别人的面板节点时让位：只藏自己，不动对方', () => {
  const foreign = makeNode('')
  const h = makeHarness({ owner: '1.12.27:dead', foreign: [foreign] })
  h.api.hideForeignPanels()
  assert.equal(h.api.ownsPanel(), false)
  assert.equal(h.self.style._display, 'none', '非持有者藏自己')
  assert.equal(foreign.style._display, '', '不碰别人的节点')
  assert.equal(h.win[OWNER_KEY], '1.12.27:dead', '有活节点时不抢归属')
})

test('已经是持有者但残留 display:none：下一次定位自动恢复', () => {
  const h = makeHarness({ owner: null, selfDisplay: 'none' })
  h.api.hideForeignPanels()
  assert.equal(h.api.ownsPanel(), true)
  assert.equal(h.self.style._display, '', '持有者不该保留 display:none')
})

test('卸载只释放自己的归属', () => {
  const mine = makeHarness({ owner: null })
  mine.api.claimOwnership()
  assert.equal(mine.win[OWNER_KEY], mine.api.INSTANCE_ID)
  mine.api.releaseOwnership()
  assert.equal(OWNER_KEY in mine.win, false, '自己的归属要删掉')

  const other = makeHarness({ owner: '1.12.27:live' })
  other.api.releaseOwnership()
  assert.equal(other.win[OWNER_KEY], '1.12.27:live', '不能替别人清归属')
})

test('同版本后挂载的实例接管旧归属', () => {
  const h = makeHarness({ owner: '1.12.27:older' })
  h.api.claimOwnership()
  assert.equal(h.win[OWNER_KEY], h.api.INSTANCE_ID)
})

test('挂载与卸载都把归属算进去（源码钩子）', () => {
  assert.match(source, /document\.body\.appendChild\(node\);\s*\n\s*\/\/ 上一轮被非持有者藏过的空壳[\s\S]*?node\.style\.removeProperty\('display'\)/)
  assert.match(source, /node\.parentNode\.removeChild\(node\);\s*\n\s*releaseOwnership\(\);/)
})
