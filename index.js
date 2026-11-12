import { appendFile, mkdir, readFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { join } from 'node:path'

import { inspectTheme, patchThemeOnStartup, resolveThemeEntry } from './lib/theme-patch.js'

/**
 * Host half.
 *
 * The credits themselves are never fetched here: every number this plugin shows
 * is already maintained by the connector plugins (`/plugins/<entry>/usage`) and
 * by the free-model channel pack (its `channel-pack` RPC). This side owns two
 * things:
 *
 * 1. The theme patch. `dsh-claude-style` renders model rows without any provider
 *    or model identity, so the browser half cannot tell which promo chip belongs
 *    to which row. The patch adds those two attributes inside the theme bundle,
 *    and this half re-applies it on startup because a theme upgrade silently
 *    wipes it.
 * 2. A diagnostics inbox, so the browser half can report what it managed to
 *    mount and what it read. That is the difference between "the plugin
 *    registered" and "the plugin renders", which the sidebar gives no other way
 *    to see.
 */

const REPORT_PATH = '/plugins/dsh-connect-credits/report'
const STATE_PATH = '/plugins/dsh-connect-credits/state'
const THEME_PATH = '/plugins/dsh-connect-credits/theme'
const MAX_ENTRIES = 60

const home = process.env.DSH_HOME ?? join(homedir(), '.dsh')
const logFile = join(home, 'dsh-connect-credits.log')

/** The reports the browser half sent, newest last. Kept small on purpose. */
let entries = []

function json(res, status, payload) {
  const body = JSON.stringify(payload)
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' })
  res.end(body)
}

function push(entry) {
  entries.push(entry)
  if (entries.length > MAX_ENTRIES) entries = entries.slice(-MAX_ENTRIES)
}

async function readBody(req) {
  const chunks = []
  for await (const chunk of req) chunks.push(chunk)
  if (chunks.length === 0) return ''
  return Buffer.concat(chunks).toString('utf8')
}

/** Load what a previous run left behind, so a restart does not erase the trail. */
async function restore() {
  try {
    const text = await readFile(logFile, 'utf8')
    const lines = text.split('\n').filter(line => line.trim() !== '')
    entries = lines.slice(-MAX_ENTRIES).map(line => {
      try {
        return JSON.parse(line)
      } catch {
        return { raw: line }
      }
    })
  } catch {
    entries = []
  }
}

async function persist(entry) {
  try {
    await mkdir(home, { recursive: true })
    await appendFile(logFile, `${JSON.stringify(entry)}\n`, 'utf8')
  } catch {
    // A plugin that cannot write a diagnostic line must not fail the browser half.
  }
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
      void restore()

      const disposeReport = scoped.webServer.register({
        kind: 'exact',
        path: REPORT_PATH,
        handler: async (req, res) => {
          if (req.method === 'POST') {
            const body = await readBody(req)
            let payload = null
            try {
              payload = JSON.parse(body)
            } catch {
              payload = { stage: 'unparsable', raw: body.slice(0, 400) }
            }
            const entry = {
              at: new Date().toISOString(),
              stage: typeof payload?.stage === 'string' ? payload.stage : 'unknown',
              detail: payload?.detail ?? null
            }
            push(entry)
            await persist(entry)
            return json(res, 200, { ok: true })
          }
          if (req.method === 'GET') return json(res, 200, { entries })
          return json(res, 405, { error: 'method not allowed' })
        }
      })

      const disposeState = scoped.webServer.register({
        kind: 'exact',
        path: STATE_PATH,
        handler: async (req, res) => {
          if (req.method !== 'GET') return json(res, 405, { error: 'method not allowed' })
          json(res, 200, { entries, logFile })
        }
      })

      // 主题补丁状态：browser 半边据此决定要不要提示「重开界面后促销标签才生效」。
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
        disposeReport()
        disposeState()
        disposeTheme()
      }
    })
  })
}
