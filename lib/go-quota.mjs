/**
 * dsh-opencode-go 三窗口额度的纯归一化（Host 侧）。
 *
 * 字段契约与浏览器侧 client.js、App 侧消费方一致：固定三项 windows 加一个
 * monthlyHigh。读不到、字段不全或远程失败一律返回 null，由调用方回 {ok:false}，
 * 绝不写空对象或假 0。这里不取服务、不记日志、不碰凭据。
 */
export const GO_QUOTA_WINDOWS = [
  { key: 'rolling', label: '5 小时' },
  { key: 'weekly', label: '每周' },
  { key: 'monthly', label: '每月' }
]

function resetText(resetMs, nowMs) {
  const left = resetMs - nowMs
  if (!(left > 0)) return '即将重置'
  const minutes = Math.ceil(left / 60000)
  if (minutes < 60) return minutes + 'm 重置'
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  if (hours < 24) return (rest === 0 ? hours + 'h' : hours + 'h' + rest) + ' 重置'
  return Math.ceil(hours / 24) + 'd 重置'
}

/** 原始远程读数 → 契约对象；任何一项不合法就整份丢弃，不返回半套。 */
export function normalizeGoQuota(input, nowMs = Date.now()) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null
  const windows = []
  for (const def of GO_QUOTA_WINDOWS) {
    const row = input[def.key]
    if (!row || typeof row !== 'object' || Array.isArray(row)) return null
    if (typeof row.percent !== 'number' || !Number.isFinite(row.percent)) return null
    if (typeof row.resetsAt !== 'string') return null
    const resetMs = Date.parse(row.resetsAt)
    if (!Number.isFinite(resetMs)) return null
    const percent = Math.min(100, Math.max(0, row.percent))
    const level = row.status === 'rate-limited' || percent >= 100 ? 'limited'
      : percent >= 80 ? 'high' : 'ok'
    windows.push({
      key: def.key,
      label: def.label,
      percent: percent,
      level: level,
      resetText: resetText(resetMs, nowMs)
    })
  }
  return { windows: windows, monthlyHigh: windows[2].level !== 'ok' }
}

/** 兼容三种信封：裸 value、{ok,value}、宿主网关 {result:{ok,value}}。ok:false 或无 value 都按读不到处理。 */
export function goQuotaFromResult(result, nowMs = Date.now()) {
  if (!result || typeof result !== 'object') return null
  const envelope = Object.hasOwn(result, 'result') && result.result && typeof result.result === 'object'
    ? result.result
    : result
  if (envelope.ok === false) return null
  const value = Object.hasOwn(envelope, 'value') ? envelope.value : envelope
  return normalizeGoQuota(value, nowMs)
}

/** 路由响应：成功 {ok:true, windows, monthlyHigh}，否则 {ok:false}。 */
export function quotaResponse(result, nowMs = Date.now()) {
  const quota = goQuotaFromResult(result, nowMs)
  return quota ? { ok: true, ...quota } : { ok: false }
}
