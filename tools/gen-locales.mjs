// 从 client.js 的 i18n 单源块生成插件市场元数据 locale/<lang>.json。
// 生成物禁手改：改文案只改 client.js 里的单源块，然后跑 npm run gen:locales。
// DSH 的插件详情页按 locale/<language>.json 读取 meta.title / meta.description / meta.detail。
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const START = '// >>> dcc-i18n-catalog'
const END = '// <<< dcc-i18n-catalog'

/**
 * 切出 client.js 里的 i18n 单源块并求值。
 * 块内只有变量声明与纯函数，不引用 DOM、宿主服务或本文件之外的名字。
 * @param rootDir 仓库根目录。
 */
export function readCatalog(rootDir = root) {
  const source = readFileSync(join(rootDir, 'client.js'), 'utf8')
  const start = source.indexOf(START)
  const end = source.indexOf(END)
  if (start < 0 || end < 0 || end < start) throw new Error('client.js 里找不到 i18n 单源块标记')
  const block = source.slice(start, end)
  const factory = new Function(`${block}\nreturn { I18N, I18N_META, I18N_LOCALES };`)
  return factory()
}

/**
 * 某个语言的 locale/<id>.json 内容。
 * @param id 语言 id。
 * @param catalog readCatalog() 的结果。
 */
export function renderLocaleJson(id, catalog = readCatalog()) {
  const meta = catalog.I18N_META[id]
  if (meta === undefined) throw new Error(`未知语言：${id}`)
  return `${JSON.stringify({ meta }, null, 2)}\n`
}

/** 写入全部语言的 locale 文件。 */
export function writeLocaleFiles(rootDir = root) {
  const catalog = readCatalog(rootDir)
  for (const id of catalog.I18N_LOCALES) {
    writeFileSync(join(rootDir, 'locale', `${id}.json`), renderLocaleJson(id, catalog), 'utf8')
  }
  return catalog.I18N_LOCALES
}

/** 校验已入库的 locale 文件与单源一致（测试/CI 用）。 */
export function checkLocaleFiles(rootDir = root) {
  const catalog = readCatalog(rootDir)
  const stale = []
  for (const id of catalog.I18N_LOCALES) {
    const file = join(rootDir, 'locale', `${id}.json`)
    let actual = null
    try { actual = readFileSync(file, 'utf8') } catch { actual = null }
    if (actual !== renderLocaleJson(id, catalog)) stale.push(`locale/${id}.json`)
  }
  let files = []
  try { files = readdirSync(join(rootDir, 'locale')).filter((name) => name.endsWith('.json')) } catch { files = [] }
  for (const name of files) {
    if (!catalog.I18N_LOCALES.includes(name.replace(/\.json$/, ''))) stale.push(`locale/${name}（多余文件）`)
  }
  return stale
}

function isDirectRun() {
  const entry = process.argv[1]
  return entry !== undefined && fileURLToPath(import.meta.url) === entry
}

if (isDirectRun()) {
  if (process.argv.includes('--check')) {
    const stale = checkLocaleFiles()
    if (stale.length > 0) {
      console.error(`locale 生成物过期：${stale.join(', ')}。请运行 npm run gen:locales`)
      process.exitCode = 1
    } else {
      console.log('locale: 15 个文件与 client.js 单源一致')
    }
  } else {
    const ids = writeLocaleFiles()
    console.log(`locale: 已生成 ${ids.map((id) => `locale/${id}.json`).join(', ')}`)
  }
}
