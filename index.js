import { inspectTheme, patchThemeOnStartup, resolveThemeEntry } from './lib/theme-patch.js'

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

function json(res, status, payload) {
  const body = JSON.stringify(payload)
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' })
  res.end(body)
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

  ctx.inject(['webServer'], scoped => {
    scoped.effect(() => {
      // 主题补丁状态：外部可据此确认「重开界面后促销标签是否生效」。
      const disposeTheme = scoped.webServer.register({
        kind: 'exact',
        path: THEME_PATH,
        handler: async (req, res) => {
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

      return () => {
        disposeTheme()
      }
    })
  })
}
