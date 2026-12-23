<h1 align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/icon.svg" alt="" width="34" height="34" valign="middle">
  dsh-connect-credits
</h1>

<p align="center">
  <a href="README.md">简体中文</a> ·
  <b>English</b> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="README.hi.md">हिन्दी</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a> ·
  <a href="README.ar.md">العربية</a> ·
  <a href="README.bn.md">বাংলা</a> ·
  <a href="README.pt.md">Português</a> ·
  <a href="README.ur.md">اردو</a> ·
  <a href="README.id.md">Bahasa Indonesia</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.tr.md">Türkçe</a>
</p>

<p align="center">
  <a href="https://github.com/the-shop/mitnc/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MITNC--1.0-red.svg" alt="License: MITNC-1.0"></a>
  <a href="https://www.npmjs.com/package/dsh-connect-credits"><img src="https://img.shields.io/npm/v/dsh-connect-credits" alt="npm version"></a>
  <img src="https://img.shields.io/badge/i18n-15%20languages-blue" alt="i18n">
  <a href="https://github.com/yekz/dsh-connect-credits/actions/workflows/ci.yml"><img src="https://github.com/yekz/dsh-connect-credits/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/dsh-connect-credits"><img src="https://img.shields.io/npm/dm/dsh-connect-credits" alt="npm downloads"></a>
  <img src="https://img.shields.io/badge/read--only-zero%20credentials-brightgreen" alt="read-only">
  <img src="https://img.shields.io/badge/%F0%9F%A5%9A-%E9%A2%86%E9%B8%A1%E8%9B%8B%E5%85%9A%E5%A4%A7%E5%96%9C-brightgreen" alt="领鸡蛋党大喜">
  <a href="https://dshfind.com/zh/plugins/yekz/dsh-connect-credits?ref=badge"><img src="https://dshfind.com/api/badge/yekz/dsh-connect-credits" alt="dshfind"></a>
  <a href="https://awesome-dsh-plugin.com/p/yekz/dsh-connect-credits/"><img src="https://awesome-dsh-plugin.com/badge.svg" alt="Awesome DSH Plugin"></a>
</p>

> **English:** A DeepSeek Harness (DSH) plugin that aggregates credits, expiring credits and quota from WorkBuddy / Trae / Qoder / Doubao / Qwen Work / MiniMax Code connectors and `dsh-opencode-go` into a collapsible sidebar panel. Read-only: no stored credentials, no login automation, no unauthenticated endpoints. Install with `dsh plugin --profile web add dsh-connect-credits -w`.

> Collect enough eggs and the painful part is not the ones you miss — it is having so many accounts across so many channels that the credits expire before you notice 🧺
>
> A standalone DSH plugin. It gathers the credits and soon-to-expire credits of WorkBuddy, Trae, Qoder, Doubao, Qwen Work, MiniMax Code and other connector accounts, plus the 5-hour / weekly / monthly windows of dsh-opencode-go, into the sidebar so you can see it all in one place.

## Highlights

1️⃣ **Eggs scattered across several nests — and each nest holds more than one account** 🧺

Credits and soon-to-expire credits for every connector account, grouped by channel → account, with the total and what is about to lapse visible at a glance. Plugins you have not installed stay silently hidden; no empty cards are drawn.

2️⃣ **Expiring without anyone noticing is the real loss** 🥚

The sidebar panel lists credits and soon-to-expire credits account by account, with near-expiry figures in orange. Collapse the panel and it becomes a single pill; click it to open the breakdown.

3️⃣ **A warning before a nest gets rate-limited** ⏳

The panel reads the connector's own upstream probe results directly: rate-limited, congested, queued, exhausted — each with a recovery countdown. A model row only wears a capsule when every account behind it is genuinely unusable.

4️⃣ **The eggs come from connector check-ins; this plugin does not do that for you** 🔒

It reads only the routes the connectors already expose: no signing in on your behalf, no simulated check-ins, no stored account credentials, no new unauthenticated endpoints, no logging.

5️⃣ **Count your eggs on the phone too** 📱

With both dsh-pocket-plugin and dsh-pocket-app installed, the credits snapshot syncs automatically to the right column on mobile. This plugin works standalone and does not depend on dsh-pocket.

6️⃣ **An image strip above the composer** 🖼️

Images produced in the current session sit above the input box as a row of 40px thumbnails. Click one to view it large inside the page, page left and right, or send it back into the composer with one click. With no images the whole strip takes up no space. The strip aligns to the inner edge of the input card and sits beside the theme mascot; it lifts automatically when the task list would collide with it, and touch passes through the band outside the thumbnails to the session list underneath.

7️⃣ **Polished the DSH web UI, especially on mobile** ✨

Composer capsules lose their outer frame, the toolbar is trimmed on narrow screens, the word count is hidden on mobile, and the credits panel can be dragged. The model list screen got the same treatment: a provider group header carries that group's credits, model rows carry promotion capsules at the end (`限时免费`, `夜间折扣`, `Free now`), the selected row is highlighted end to end, and keywords in model names are highlighted against your own word list. All of this works under both the default theme and `dsh-claude-style`: it reads the Claude theme's `data-dsh-claude-*` attributes and the default theme's `data-provider-id` / `data-model-id`. The Claude theme's binding attributes are repaired by the patch after an upgrade.

## Screenshots

**① Credits summary · every channel and account in one place**

A collapsible panel at the bottom of the sidebar: total credits, expiring credits, grouped by channel → account, one row of credits and near-expiry per account. Collapsed, it leaves just a single pill.

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-credits-panel.webp" alt="Desktop sidebar credits summary: totals, near-expiry, and a per-channel, per-account breakdown" width="100%">
</p>

**② Model list · per-group credits, promotion capsules and current-row highlight**

To the right of each provider group header sits that group's credit total; model rows carry capsules for upstream promotions, and the selected row is highlighted end to end, so free and discounted tiers are obvious at a glance.

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-model-list.webp" alt="Model list: WorkBuddy group credits, limited-time-free and night-discount capsules, current row highlighted" width="320">
</p>

**③ Image strip and preview · see images full size above the composer**

Images produced in the session sit above the input box as a row of thumbnails. Click one to view it large in the page and page left and right; `插入输入框` sends it back to the composer in one click, `关闭` exits. With no images the strip takes up no space.

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-image-strip.webp" alt="Image strip and preview: thumbnails above the composer, full-size preview inside the page, and an insert-into-composer button" width="100%">
</p>

**Mobile · credits section in the right column**

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/mobile-credits-panel.jpg" alt="Credits section in the mobile right column" width="320">
</p>

## What it does

Install one package and a collapsible credits panel appears at the bottom of the sidebar (a single pill when collapsed). Open it to see credits and near-expiry grouped by channel → account → credits.

- **Data sources**: the credit routes of WorkBuddy, Trae, Qoder, Doubao, Qwen Work and MiniMax Code, the channel pool balance of `channel-pack`, and the three-window quota of `dsh-opencode-go` (`rolling` / `weekly` / `monthly`).
- **Quota fields**: `GET /plugins/dsh-connect-credits/quota` gives the app read-only quota; `window.__DCC_CREDITS__.goQuota` mirrors data of the same shape. When it cannot be read the whole field is missing, and consumers hide that section rather than draw a fake 0.
- **Configuration authority**: keyword highlighting is configured in `$DSH_HOME/dsh-connect-credits/keywords.json`, one copy shared by every client. localStorage serves only as a per-machine cache.
- **Session image strip**: reads image blocks from session events and fetches the bytes through the host's `session.attachment`; it does not open an HTTP route of its own. Deduplicated by `attachmentId`, capped at 30 images; the strip lifts out of the way when the task list would collide with it. The strip only takes clicks on the thumbnails — everywhere else, touch passes through to the session list beneath.

The hooks behind each style change are in [docs/DETAIL.md](docs/DETAIL.md). Supported and required plugins are listed in the next section.

## Plugin support and dependencies

This plugin produces no data of its own and draws no host UI. The plugins below provide the data or the UI hooks. A missing dependency always degrades quietly: hidden, no errors, no empty cards, no fake 0.

**The model list's three capabilities work under both the default theme and `dsh-claude-style`.** Promotion capsules, provider group header credits and model-name keyword highlighting each read two DOMs: rows in `dsh-claude-style` carry `data-dsh-claude-provider` / `data-dsh-claude-model` (added at runtime by this plugin's theme patch, and self-healing after a theme upgrade), while in the default theme the in-row name node carries `data-provider-id` / `data-model-id` and the group header is `[data-menu-group-heading]`, so no patch is needed. If neither DOM is present nothing is drawn — and no empty badges either. **The remaining style hacks** (collapsing the word count in the session stats bar, recolouring the running dot, and so on) are still injected only when `dsh-claude-style` is enabled. Switching theme away clears the injected styles and the previous round's capsules and highlights.

### Credit and quota sources

| Plugin | Provides | What this plugin reads |
| --- | --- | --- |
| `dsh-connect-workbuddy` | Account credits | `GET /plugins/dsh-connect-workbuddy/usage` (`region=cn` or `global`), including credits, near-expiry, promotions and rate-limit probes |
| `dsh-connect-trae` | Account credits | `GET /plugins/dsh-connect-trae/usage` (`region=cn` or `ai`); the international edition is subscription-based, so the credits column shows `—` |
| `dsh-connect-qoder` | Account credits | `GET /plugins/dsh-connect-qoder/usage` (`region=cn` or `global`) |
| `dsh-connect-doubao` | Single-account quota | `GET /plugins/dsh-connect-doubao/quota`; `available` counts as credits, `resetsAt` feeds the reset hint |
| `dsh-qwenwork-connect` | Credits for both the China and international sites | `GET /plugins/dsh-qwenwork-connect/status?site=cn\|intl`; `remaining` counts as credits, `nickname`/`account` becomes the account name |
| `dsh-connect-minimaxcode` | MiniMax Code single-account balance | `GET /plugins/dsh-connect-minimaxcode/status`; `credits.total` counts as credits, `expiring` (within 3 days) as expiring credits, and the 30-day figure plus `nextExpiryAtMs` feed the hint |
| `dsh-opencode-go` | Three-window rolling quota | Reads only `rolling` / `weekly` / `monthly`, never added to the credit pool; if one window is missing, the whole block is not drawn |
| `our-free-model` | Free-model channels | Reads the channel pool balance over `channel-pack` RPC, grouped by `ofm:<id>` |

### UI style hooks

| Plugin | Dependency signal | What this plugin changes |
| --- | --- | --- |
| **`dsh-claude-style`** | `body[data-dsh-claude-style]` | Model row promotion capsules, group header credit badges, model-name keyword highlighting, collapsing the word count in the session stats bar, two-row spacing in the input area, running dot recoloured to the theme colour |
| `dsh-armory` | A `.dsh-mcp-*` node or the entry tier key | Removes the floating `.dsh-mcp-fab` round button at the bottom right; when the `fab` tier is the only entry point it is left alone |
| `dsh-task-progress` | `.dtp-overlay` | Lifts the image strip when the task list and the session image strip would collide |
| `dsh-pocket` | `[data-mobile-nav="frame"]` | Mobile-frame-only styles; no effect on desktop |
| `dsh-mobile-plugin` | Image blocks in session events | The image strip fetches attachment bytes on its terms instead of opening a route of its own |

### Mobile companion

| Plugin | Provides |
| --- | --- |
| `dsh-pocket-plugin` | Aggregates the credits snapshot on the Node side for the app's right column |
| `dsh-pocket-app` | The mobile app that displays the synced credits and quota |

## Install

```sh
dsh plugin --profile web add dsh-connect-credits -w
```

## Working alongside dsh-pocket

This plugin works standalone and does not depend on dsh-pocket. If [dsh-pocket-plugin](https://github.com/yekz/dsh-pocket-plugin) and [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) are installed as well: this repo exposes the quota fields through `GET /plugins/dsh-connect-credits/quota` and `window.__DCC_CREDITS__.goQuota`, while dsh-pocket-plugin separately aggregates the credits snapshot on the Node side for the app's right column. All three repos share one quota-field contract.

## Security posture

Credits data comes from connector routes the user is already signed in to. This plugin stores no account credentials and adds no unauthenticated endpoints; the credits data path logs nothing (the theme patch's replay and failure warnings do produce runtime logs).

## Related repositories

| Repository | Responsibility |
| --- | --- |
| [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) | Desktop Tauri shell and Android native shell |
| [dsh-pocket-plugin](https://github.com/yekz/dsh-pocket-plugin) | DSH host plugin: phone access settings page, local proxy, three connection paths |
| [dsh-pocket-relay](https://github.com/yekz/dsh-pocket-relay) | Self-hosted relay server |
| dsh-connect-credits (this repo) | Credits and UI plugin |

## License

[MITNC-1.0](https://github.com/the-shop/mitnc/blob/main/LICENSE).
