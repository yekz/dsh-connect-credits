import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'

import { inspectTheme, patchThemeOnStartup, resolveThemeEntry } from './lib/theme-patch.js'
import { quotaResponse } from './lib/go-quota.mjs'

/**
 * Host half.
 *
 * The credits themselves are never fetched here: every number this plugin shows
 * is already maintained by the connector plugins (`/plugins/<entry>/usage`) and
 * by the free-model channel pack (its `channel-pack` RPC). This side owns one
 * thing: the theme patch. `dsh-claude-style` renders model rows without any
 * provider or model identity, so the browser half cannot tell which promo chip
 * belongs to which row. The patch adds those two attributes inside the theme
 * bundle, and this half re-applies it on startup because a theme upgrade
 * silently wipes it.
 *
 * The `/theme` route exposes the patch result so the state can be inspected from
 * outside. There is deliberately no diagnostics inbox: the temporary report /
 * state channels and their log file were removed once the plugin settled.
 */

const THEME_PATH = '/plugins/dsh-connect-credits/theme'
const KEYWORDS_PATH = '/plugins/dsh-connect-credits/keywords'
const QUOTA_PATH = '/plugins/dsh-connect-credits/quota'
const SNAPSHOT_PATH = '/plugins/dsh-connect-credits/snapshot'
/** 全量积分快照文件：浏览器侧写完，dsh-pocket 的 Node 侧直读，不走鉴权。 */
function snapshotFile() {
  const home = process.env.DSH_HOME || join(homedir(), '.dsh')
  return join(home, 'dsh-connect-credits', 'snapshot.json')
}
function writeSnapshot(payload) {
  if (!payload || typeof payload !== 'object') return null
  const file = snapshotFile()
  mkdirSync(dirname(file), { recursive: true })
  const body = { at: Date.now(), status: payload.status || 'ready', totals: payload.totals || {}, groups: Array.isArray(payload.groups) ? payload.groups : [] }
  if (payload.goQuota && Array.isArray(payload.goQuota.windows) && payload.goQuota.windows.length === 3) body.goQuota = payload.goQuota
  const temp = `${file}.${process.pid}.tmp`
  writeFileSync(temp, `${JSON.stringify(body, null, 2)}\n`, 'utf8')
  renameSync(temp, file)
  return body.at
}

const KEYWORD_GROUPS = 4
const MAX_KEYWORD_BODY = 64 * 1024

/** 宿主准入拒绝：回原始状态码，不把业务读数透出去。 */
function reject(res, status) {
  const text = status === 401 ? 'unauthorized' : status === 403 ? 'forbidden' : 'service unavailable'
  res.writeHead(status, { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' })
  res.end(text)
}

function json(res, status, payload) {
  const body = JSON.stringify(payload)
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' })
  res.end(body)
}

/**
 * 关键词高亮配置存这里。
 *
 * 原来它只存在浏览器 localStorage，而 localStorage 按 origin 隔离：桌面 App 与
 * 手机（经 dsh-pocket 从局域网/公网地址进来）是两个 origin，手机上永远读不到电脑
 * 那份配置，高亮就是「电脑上有、手机上没有」。配置文件放在 $DSH_HOME 下，所有
 * 客户端共用一个权威副本；localStorage 退回本机缓存与老配置的迁移源。
 */
function keywordsFile() {
  const home = process.env.DSH_HOME || join(homedir(), '.dsh')
  return join(home, 'dsh-connect-credits', 'keywords.json')
}

/** 读配置；没有文件返回 null（调用方据此退回本机缓存）。 */
function readKeywords() {
  try {
    const parsed = JSON.parse(readFileSync(keywordsFile(), 'utf8'))
    if (!parsed || !Array.isArray(parsed.groups) || parsed.groups.length === 0) return null
    return { groups: parsed.groups, at: parsed.at ?? null }
  } catch (error) {
    return null
  }
}

/** 只收四组 {on, words}，其余字段一律丢掉：这份文件同时是所有设备的渲染输入。 */
function sanitizeKeywords(input) {
  const list = input && Array.isArray(input.groups) ? input.groups : null
  if (!list) return null
  const groups = []
  for (let index = 0; index < KEYWORD_GROUPS; index += 1) {
    const group = list[index] ?? {}
    groups.push({
      on: group.on === false ? false : true,
      words: typeof group.words === 'string' ? group.words.slice(0, 4000) : ''
    })
  }
  return groups
}

function writeKeywords(groups) {
  const file = keywordsFile()
  mkdirSync(dirname(file), { recursive: true })
  const payload = { groups, at: new Date().toISOString() }
  // 先写临时文件再 rename：读到半个 JSON 的客户端会退回默认配置、高亮整片消失。
  const temp = `${file}.${process.pid}.tmp`
  writeFileSync(temp, `${JSON.stringify(payload, null, 2)}\n`, 'utf8')
  renameSync(temp, file)
  return payload.at
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0
    const chunks = []
    req.on('data', chunk => {
      size += chunk.length
      if (size > MAX_KEYWORD_BODY) {
        reject(new Error('body too large'))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')))
      } catch (error) {
        reject(new Error('invalid json'))
      }
    })
    req.on('error', reject)
  })
}

/** Result of the last theme-patch attempt, served to the browser half. */
let themePatch = { state: 'unknown', path: null, message: null, at: null }

/**
 * 主题升级会整目录替换依赖，补丁随之消失，而失效是静默的 —— 界面照跑，只是一颗
 * 促销胶囊、一处关键词高亮都画不出来。所以除了启动时补一次，还要在运行期自己发现
 * 「主题已经换掉、补丁不在」并把补丁补回去：升级主题不必重启 DSH。
 */
const RECHECK_MS = 5 * 60 * 1000

export function apply(ctx) {
  ctx.effect(() => {
    const log = message => ctx.logger?.info?.(`dsh-connect-credits: ${message}`)
    const warn = message => ctx.logger?.warn?.(`dsh-connect-credits: ${message}`)

    const patchNow = reason => {
      const outcome = patchThemeOnStartup(ctx, { log, warn })
      themePatch = {
        state: outcome.state,
        path: outcome.path,
        message: outcome.message ?? null,
        patchedNow: outcome.patchedNow === true,
        reason,
        at: new Date().toISOString()
      }
      if (outcome.patchedNow === true) log(`主题补丁已重放（${reason}）`)
      else if (outcome.state !== 'patched') warn(`主题补丁没能打上（${reason}）：${outcome.message ?? outcome.state}`)
      return outcome
    }

    patchNow('startup')

    // 主题可能在运行期被升级（插件更新流程整目录替换依赖）。每五分钟看一眼：
    // 只有「可补但没补」才动手，已经打过的一次读文件就返回，代价可以忽略。
    const timer = setInterval(() => {
      try {
        if (inspectTheme(resolveThemeEntry(ctx)).state !== 'patchable') return
        patchNow('theme-updated')
      } catch (error) {
        warn(`主题补丁复查失败：${error?.message ?? String(error)}`)
      }
    }, RECHECK_MS)
    timer.unref?.()

    return () => clearInterval(timer)
  }, 'dsh-connect-credits: theme patch')

  ctx.inject(['webServer', 'connection'], scoped => {
    scoped.effect(() => {
      // 这里处理的是共享配置、主题和账户数据。身份只能来自宿主，不能从请求推断。
      // 旧版 OperatorPeer 没有 principal 和 signal，只允许从同步 admit 的成功分支进入。
      const peerRejection = (peer, allowOperator) => {
        if (!peer || typeof peer !== 'object' || Array.isArray(peer)) return 403
        if (typeof peer.id !== 'string' || !peer.id || !peer.ctx || typeof peer.dispose !== 'function') return 403
        if (allowOperator && !('principal' in peer) && !('signal' in peer)) return undefined
        if (peer.principal?.kind !== 'owner') return 403
        if (peer.signal?.aborted === true) return 401
        return peer.signal?.aborted === false ? undefined : 403
      }

      const admissionRejection = (req, peer) => {
        try {
          // 新版 webServer 已执行 required。不能重跑源校验，也不能给无效身份第二次机会。
          if (peer !== undefined) return peerRejection(peer, false)
          const connection = scoped.connection
          if (typeof connection?.admit !== 'function') return 403
          const admission = connection.admit(req)
          if (!admission || typeof admission !== 'object' || Array.isArray(admission)) return 403
          // admit 是同步契约。异常的异步实现不可放行，也不能留下未处理的拒绝。
          if (typeof admission.then === 'function') {
            void Promise.resolve(admission).catch(() => {})
            return 403
          }
          if ('rejection' in admission) {
            const status = admission.rejection
            return [401, 403, 503].includes(status) ? status : 403
          }
          if (!Object.hasOwn(admission, 'peer')) return 403
          return peerRejection(admission.peer, true)
        } catch {
          return 403
        }
      }

      // 主题补丁状态：外部可据此确认「重开界面后促销标签是否生效」。
      const disposeTheme = scoped.webServer.register({
        kind: 'exact',
        path: THEME_PATH,
        auth: 'required',
        handler: async (req, res, peer) => {
          const rejection = admissionRejection(req, peer)
          if (rejection !== undefined) return reject(res, rejection)
          if (req.method !== 'GET') return json(res, 405, { error: 'method not allowed' })
          const entry = resolveThemeEntry(ctx)
          let live = inspectTheme(entry)
          // 主题刚升级、补丁还没重放的窗口里，问一次就把补丁补上再回读状态。
          if (live.state === 'patchable') {
            const outcome = patchThemeOnStartup(ctx, { log: () => {}, warn: () => {} })
            themePatch = {
              state: outcome.state,
              path: outcome.path,
              message: outcome.message ?? null,
              patchedNow: outcome.patchedNow === true,
              reason: 'theme-route',
              at: new Date().toISOString()
            }
            live = inspectTheme(entry)
          }
          json(res, 200, {
            package: 'dsh-claude-style',
            entry,
            during: themePatch,
            now: { state: live.state, message: live.message ?? null }
          })
        }
      })

      // 三窗口额度：只读的展示数据，和另外两条路由一样走宿主准入。
      // 网关没装、invoke 失败或字段不全一律 {ok:false}；不记日志、不碰凭据。
      const disposeQuota = scoped.webServer.register({
        kind: 'exact',
        path: QUOTA_PATH,
        auth: 'required',
        handler: async (req, res, peer) => {
          const rejection = admissionRejection(req, peer)
          if (rejection !== undefined) return reject(res, rejection)
          if (req.method !== 'GET') return json(res, 405, { error: 'method not allowed' })
          try {
            let result = null
            const gateway = typeof ctx.get === 'function' ? ctx.get('typertGateway') : null
            if (gateway && typeof gateway.invoke === 'function') {
              result = await gateway.invoke({ namespace: 'opencodeGoUsage', method: 'read', args: {} })
            } else {
              // 有些宿主不暴露 typertGateway，但浏览器侧同款 remote.opencodeGoUsage
              // 已经注册成功。宿主路由走这条只读远程，三窗口数据与面板完全一致。
              const remote = typeof ctx.get === 'function' ? ctx.get('remote') : null
              const usage = remote && remote.opencodeGoUsage
              if (!usage || typeof usage.read !== 'function') return json(res, 200, { ok: false })
              result = await usage.read()
            }
            return json(res, 200, quotaResponse(result, Date.now()))
          } catch (error) {
            return json(res, 200, { ok: false })
          }
        }
      })

      // 全量积分快照：浏览器侧 publishCredits 后写文件，pocket Node 侧直读。
      // 走宿主准入（与 keywords 同源），只收展示数据，不回显凭据。
      const disposeSnapshot = scoped.webServer.register({
        kind: 'exact', path: SNAPSHOT_PATH, auth: 'required',
        handler: async (req, res, peer) => {
          const rejection = admissionRejection(req, peer)
          if (rejection !== undefined) return reject(res, rejection)
          if (req.method !== 'POST') return json(res, 405, { ok: false, error: 'method not allowed' })
          try {
            const body = await readJsonBody(req)
            const at = writeSnapshot(body && body.credits ? body.credits : body)
            if (!at) return json(res, 400, { ok: false, error: 'bad payload' })
            return json(res, 200, { ok: true, at })
          } catch (error) {
            return json(res, 400, { ok: false, error: error?.message ?? 'bad request' })
          }
        },
      })

      // 关键词配置：GET 读权威副本（没有则 404，客户端退回本机缓存），
      // POST 覆盖写入。高亮只是渲染提示，但仍走宿主准入，不接受匿名写入。
      const disposeKeywords = scoped.webServer.register({
        kind: 'exact',
        path: KEYWORDS_PATH,
        auth: 'required',
        handler: async (req, res, peer) => {
          const rejection = admissionRejection(req, peer)
          if (rejection !== undefined) return reject(res, rejection)
          if (req.method === 'GET') {
            const saved = readKeywords()
            if (!saved) return json(res, 404, { error: 'not configured' })
            return json(res, 200, saved)
          }
          if (req.method !== 'POST') return json(res, 405, { error: 'method not allowed' })
          try {
            const groups = sanitizeKeywords(await readJsonBody(req))
            if (!groups) return json(res, 400, { error: 'groups required' })
            return json(res, 200, { ok: true, groups, at: writeKeywords(groups) })
          } catch (error) {
            return json(res, 400, { error: error?.message ?? 'bad request' })
          }
        }
      })

      return () => {
        disposeSnapshot()
        disposeKeywords()
        disposeQuota()
        disposeTheme()
      }
    })
  })
}
