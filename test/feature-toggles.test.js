// 功能开关：会话图片条与模型关键词高亮，默认开启，持久化在本机 localStorage。
// 这里用「切出纯函数跑」验证读写与默认值，再用源码断言钉住 UI 与功能联动。
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const source = readFileSync(new URL('../client.js', import.meta.url), 'utf8')

// ── 切出配置助手来跑 ────────────────────────────────────────────
const START = 'function defaultFeatures()'
const END = '// 位置 = 面板左上角占视口的比例'
const startAt = source.indexOf(START)
const endAt = source.indexOf(END)
assert.ok(startAt > 0 && endAt > startAt, 'client.js 里找不到功能开关助手')

function harness(initial) {
  const store = new Map(initial ? Object.entries(initial) : [])
  const window = {
    localStorage: {
      getItem: key => (store.has(key) ? store.get(key) : null),
      setItem: (key, value) => store.set(key, value),
    },
  }
  const api = new Function(
    'win',
    'var FEATURE_KEY = "dsh-connect-credits:features";' +
      'var window = win;' +
      source.slice(startAt, endAt) +
      "return { defaultFeatures, readFeatures, writeFeatures, featureOn, getFeatures: () => features };",
  )(window)
  return { api, store }
}

test('两个功能默认都开启', () => {
  const { api } = harness()
  assert.deepEqual(api.defaultFeatures(), { imageStrip: true, keywordHighlight: true })
  assert.equal(api.featureOn('imageStrip'), true)
  assert.equal(api.featureOn('keywordHighlight'), true)
})

test('没存过 / 坏配置都退回默认开启', () => {
  assert.deepEqual(harness().api.readFeatures(), { imageStrip: true, keywordHighlight: true })
  const broken = harness({ 'dsh-connect-credits:features': '{nope' })
  assert.deepEqual(broken.api.readFeatures(), { imageStrip: true, keywordHighlight: true })
})

test('显式 false 才关闭；其余值都当开启', () => {
  const saved = harness({
    'dsh-connect-credits:features': JSON.stringify({ imageStrip: false, keywordHighlight: 1 }),
  }).api.readFeatures()
  assert.deepEqual(saved, { imageStrip: false, keywordHighlight: true })
})

test('写入持久化且只保留两个布尔字段', () => {
  const { api, store } = harness()
  api.writeFeatures({ imageStrip: false, keywordHighlight: true, junk: 1 })
  assert.deepEqual(JSON.parse(store.get('dsh-connect-credits:features')), {
    imageStrip: false,
    keywordHighlight: true,
  })
  assert.equal(api.featureOn('imageStrip'), false)
})

// ── 功能联动（与 UI 形态无关）────────────────────────────────────
test('关键词高亮开关关闭后清掉上一次着色', () => {
  assert.match(source, /var rules = featureOn\('keywordHighlight'\) && hasKeywords\(\) \? keywordRules\(\) : \[\]/)
  assert.match(source, /if \(name === 'keywordHighlight'\) applyKeywordHighlight\(\)/)
})

test('图片条开关关闭后立刻摘掉已挂的条子，开启后立刻重画', () => {
  assert.match(source, /if \(!featureOn\('imageStrip'\)\) \{ if \(strip\) detach\(\); return; \}/)
})

test('跨标签页改动 storage 后同步两个功能', () => {
  assert.match(source, /event\.key !== FEATURE_KEY/)
  assert.match(source, /features = readFeatures\(\)/)
  assert.match(source, /applyKeywordHighlight\(\)/)
})

// ── 齿轮打开设置的兜底：绝不能点到会话行操作 ────────────────────
test('齿轮兜底排除会话行操作，账号词表与设置词表分开', () => {
  const fn = source.slice(source.indexOf('function openCreditsSettings()'), source.indexOf('function renderPanel(node, state)'))
  // 会话行的 aria-label 形如「会话“xxx”的操作」，还有 data-context-menu-trigger。
  assert.match(fn, /function isSessionAction\(el\)/)
  assert.match(fn, /data-context-menu-trigger/)
  assert.match(fn, /if \(isSessionAction\(all\[index\]\)\) continue/)
  assert.match(fn, /if \(isSessionAction\(menuBtn\)\) continue/)
  // 根因：账号词表曾复用 labelsFor()，把「设置」也塞进去，于是标题含
  // 「设置按钮与菜单重复问题」的会话行被当成账号入口。
  assert.match(fn, /function accountLabels\(\)/)
  assert.doesNotMatch(fn, /var accountLabels = labelsFor\(/)
})
test('桌面快捷键是 ⌘,，Web 才带 altKey', () => {
  const fn = source.slice(source.indexOf('function openCreditsSettings()'), source.indexOf('function renderPanel(node, state)'))
  assert.match(fn, /dsh-desktop/i)
  assert.match(fn, /altKey: !desktop/)
})

// ── DSH 设置窗口「积分总览」页 ──────────────────────────────────
const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
test('package.json 与 client 模块都声明 slots inject（不能是 []）', () => {
  assert.ok(pkg.dsh.client.inject.includes('@deepseek-ai/dsh-client-ui-slots'))
  // 根因回归：模块返回对象的 inject 必须是服务名（slots），写包名会让 boot 等不到服务
  assert.match(source, /inject: \['slots'/) 
  assert.doesNotMatch(source, /inject: \[[^\]]*@deepseek-ai\//)
  assert.doesNotMatch(source, /inject: \[\],\s*\n\s*apply: function/)
})

test('settings.section 注册积分总览，且用 settings.notice 桥接打开函数', () => {
  assert.match(source, /slots\.inject\('settings\.section'/)
  assert.match(source, /id: 'credits-overview'/)
  assert.match(source, /label: function \(\) \{ return t\('panel\.title'\); \}/)
  assert.match(source, /slots\.inject\('settings\.notice'/)
  assert.match(source, /slots\.register\(\{ name: 'settings\.notice', priority: 100 \}, function SettingsNoticeBridge/)
  // 齿轮按钮改为打开 DSH 设置页对应 section
  assert.match(source, /openDshSettings\('credits-overview'\)/)
  // slots 通过 ctx.get 兜底拿到（未声明 inject 时 ctx.slots 会抛）
  assert.match(source, /ctx\.get\('slots'\)/)
})

test('面板齿轮不再打开旧浮层，旧设置窗口已删除', () => {
  assert.doesNotMatch(source, /function toggleSettings\(\)/)
  assert.doesNotMatch(source, /function renderSettings\(node\)/)
  assert.doesNotMatch(source, /function keywordGroupNode\(index\)/)
  assert.doesNotMatch(source, /\.dcc-settings\{position:fixed/)
})

// ── 瑞士网格定稿 + 插件状态 ─────────────────────────────────────
test('设置页采用瑞士网格报头与编号分区', () => {
  assert.match(source, /dcc-set-masthead/)
  assert.match(source, /dcc-set-mast-index' \}, '00 \/ ' \+ t\('settings\.overview'\)/)
  assert.match(source, /dcc-set-section-no' \}, '01'\)/)
  assert.match(source, /dcc-set-section-no' \}, '02'\)/)
  // 词表只用一个输入框
  assert.match(source, /rows: 1, spellCheck: false/)
})

test('插件状态列出所有插件及英文原名，OpenCode Go 用 goQuota 判定', () => {
  // 显示名收进 i18n 词典：这里是键，渲染时按当前语言取文案。
  assert.match(source, /'dsh-opencode-go': 'plugin\.opencodeGo'/)
  assert.match(source, /dcc-set-plugin-id' \}, item\.entry/)
  assert.match(source, /if \(entry === 'dsh-opencode-go'\) \{ on = !!state\.goQuota; unknown = !state\.goQuota; \}/)
  // 设置页必须订阅积分快照，否则显示挂载时的旧状态
  assert.match(source, /setState\(store\.get\(\)\)/)
})

test('00 概览里有 dsh-pocket-app 引导条', () => {
  assert.match(source, /dcc-set-pocket/)
  assert.match(source, /github\.com\/yekz\/dsh-pocket-app/)
  assert.match(source, /t\('settings\.pocketTitle'\)/)
})

test('面板最大高度限制为 80vh，汇总区不再显示合计积分字样', () => {
  assert.match(source, /max-height:80vh/)
  assert.doesNotMatch(source, /合计积分/)
})
