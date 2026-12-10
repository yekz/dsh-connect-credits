// 测试辅助：把 client.js 的 i18n 单源块原样切出来。
// 「切函数跑」的用例把 i18nPrelude() 拼在切片前面，就能拿到与生产同一份 t()。
import { readFileSync } from 'node:fs'

const source = readFileSync(new URL('../../client.js', import.meta.url), 'utf8')
const START = '// >>> dcc-i18n-catalog'
const END = '// <<< dcc-i18n-catalog'

const start = source.indexOf(START)
const end = source.indexOf(END)
if (start < 0 || end < 0 || end < start) throw new Error('client.js 里找不到 i18n 单源块')

const block = source.slice(start, end)
export const i18nBlock = block
export const i18n = new Function(block + 'return { I18N, I18N_META, I18N_LOCALES, I18N_LABELS, I18N_SHORT, I18N_RTL, I18N_NS, I18N_FALLBACK, t, translateIn, normalizeLocaleId, dataLanguage, isRtlLocale };')()

/**
 * 拼在切片代码前面的 i18n 前导：默认按中文渲染（t() 与生产同源）。
 * @param locale 需要固定成其它语言时传入，例如 'ar'。
 */
export function i18nPrelude(locale = 'zh') {
  return block + `\nlocaleRuntime = { getLocale: function () { return { active: ${JSON.stringify(locale)} }; } };\n`
}
