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

export function apply(ctx) {
  ctx.effect(() => {
    const log = message => ctx.logger?.info?.(`dsh-connect-credits: ${message}`)
    const warn = message => ctx.logger?.warn?.(`dsh-connect-credits: ${message}`)
    const outcome = patchThemeOnStartup(ctx, { log, warn })
    themePatch = {
      state: outcome.state,
      path: outcome.path,
      message: outcome.message ?? null,
      patchedNow: outcome.patchedNow === true,
      at: new Date().toISOString()
    }
    return undefined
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
          const live = inspectTheme(entry)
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
