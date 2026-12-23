<h1 align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/icon.svg" alt="" width="34" height="34" valign="middle">
  dsh-connect-credits
</h1>

<p align="center">
  <b>简体中文</b> ·
  <a href="README.en.md">English</a> ·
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

> 鸡蛋领多了，最气的不是没领到，是太多账号渠道领了，过期了都不知道 🧺
>
> 一个独立的 DSH 插件。把 WorkBuddy、Trae、Qoder、豆包、千问办公、MiniMax Code 等连接器账号的积分与临期积分，以及 dsh-opencode-go 的 5 小时 / 每周 / 每月三窗口额度，汇总到侧栏，一处看全。
>
> 界面文案支持 15 种语言，跟随 DSH 界面语言；设置页顶部可一键切换（中 / EN / 日 / 한 / RU …）。

## 功能亮点

1️⃣ **蛋散在好几个窝里，每个窝还不止一个账号** 🧺

各连接器账号的积分与即将过期积分，按渠道 → 账号分组显示，合计与临期一眼看到。没装的插件静默隐藏，不画空卡片。

2️⃣ **过期了都不知道，才是真亏** 🥚

侧栏面板逐账号列出积分与即将过期积分，临期数值用橙色标出。面板收起后呈一行药丸，点开即可查看明细。

3️⃣ **被限流的窝，提前喊一声** ⏳

面板直接读连接器上游的探测结论：限流、拥堵、排队、耗尽，带恢复倒计时。模型行只在所有账号真用不了时才挂胶囊。

4️⃣ **蛋是连接器签到攒的，本插件不代劳** 🔒

只读连接器已经暴露的路由，不自己登录、不模拟签到、不保存账号凭据、不新增免认证端点、不记日志。

5️⃣ **手机上也能数蛋** 📱

同时安装 dsh-pocket-plugin 与 dsh-pocket-app 时，积分快照自动同步到手机端右栏。本插件独立工作，不依赖 dsh-pocket。

6️⃣ **输入框上方多一条图片栏** 🖼️

当前会话产出的图贴在输入框上方，一排 40px 缩略图，点开在页面内看大图、左右翻页，也能一键塞回输入框。没有图时整条不占位。图条对齐输入卡片内沿、与主题吉祥物并排；任务清单撞位时自动抬升，缩略图以外的横带触摸穿透到底下的会话列表。

7️⃣ **优化了 DSH 网页在手机界面上的 UI 细节** ✨

输入框胶囊去外框、窄屏工具条精简、手机端隐藏词数、可拖动积分面板。模型列表那一屏也收拾了：服务商分组头直接挂该组积分，模型行尾挂促销胶囊（`限时免费`、`夜间折扣`、`Free now`），当前选中行整行高亮，模型名关键词按自己的词表高亮。这几项在默认主题和 `dsh-claude-style` 下都生效：认 Claude 主题的 `data-dsh-claude-*` 属性，也认默认主题的 `data-provider-id` / `data-model-id`。Claude 主题的绑定属性由补丁在升级后自愈。

## 截图

**① 积分汇总栏 · 渠道与账号一处看全**

侧栏底部一块可折叠面板：合计积分、临期积分，按渠道 → 账号分组，每个账号一行积分与即将过期。面板收起时只留一行药丸。

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-credits-panel.webp" alt="桌面侧栏积分汇总栏：合计、临期与分渠道分账号明细" width="100%">
</p>

**② 模型列表 · 分组积分、促销胶囊与当前行高亮**

服务商分组头右侧是该组积分合计；模型行尾按上游促销挂胶囊，当前选中的一行整行高亮，一眼看出哪些是免费或打折的档。

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-model-list.webp" alt="模型列表：WorkBuddy 分组积分、限时免费与夜间折扣胶囊、当前行高亮" width="320">
</p>

**③ 图片条与预览 · 输入框上方直接看大图**

会话产出的图贴在输入框上方，一排缩略图；点开在页面内看大图、左右翻页，`插入输入框` 一键塞回输入框，`关闭` 退出。没有图时整条不占位。

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-image-strip.webp" alt="图片条与预览：输入框上方缩略图、页面内大图预览与插入输入框按钮" width="100%">
</p>

**手机端 · 右栏积分区**

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/mobile-credits-panel.jpg" alt="手机右栏积分区" width="320">
</p>

## 它负责什么

装一个包，侧栏底部就多一块可折叠的积分面板（收起时呈一行药丸）。点开按渠道 → 账号 → 积分 / 即将过期分组显示。

- **数据来源**：WorkBuddy、Trae、Qoder、豆包、千问办公、MiniMax Code 的积分路由、`channel-pack` 的渠道池余额，以及 `dsh-opencode-go` 的三窗口额度（`rolling` / `weekly` / `monthly`）。
- **额度字段**：`GET /plugins/dsh-connect-credits/quota` 给 App 提供只读额度；`window.__DCC_CREDITS__.goQuota` 同步同形状数据。读不到时整个字段缺失，消费方隐藏该节，不画假 0。
- **配置权威**：关键词高亮配置在 `$DSH_HOME/dsh-connect-credits/keywords.json`，各客户端共用一份。localStorage 降级为本机缓存。
- **会话图片栏**：读会话事件里的图片块，经宿主的 `session.attachment` 取字节，不自己开 HTTP 路由。按 `attachmentId` 去重，上限 30 张；任务清单与图条撞位时自动抬升避让。图条只吃缩略图上的点击，其余区域触摸穿透到底下的会话列表。

每条样式改动的钩子见 [docs/DETAIL.md](docs/DETAIL.md)。支持与依赖的插件清单见下一节。

## 插件支持与依赖

本插件自己不产数据，也不画宿主界面。下面这些插件提供数据或界面钩子。缺依赖一律降级：静默隐藏、不报错、不画空卡片、不画假 0。

**模型列表的三项能力在默认主题和 `dsh-claude-style` 下都生效。** 促销胶囊、服务商分组头积分、模型名关键词高亮，各自认两套 DOM：`dsh-claude-style` 的行元素带 `data-dsh-claude-provider` / `data-dsh-claude-model`（由本插件的主题补丁运行时补上，主题升级后自愈）；默认主题的行内名字节点自带 `data-provider-id` / `data-model-id`，分组头是 `[data-menu-group-heading]`，不用打补丁。两套 DOM 都不在就不画，也不会画空徽标。**其余样式 hack**（会话统计条词数收起、运行圆点改色等）仍只在 `dsh-claude-style` 启用时注入。主题切走时清空已注入的样式与上轮的胶囊/高亮。

### 积分与额度来源

| 插件 | 提供什么 | 本插件读什么 |
| --- | --- | --- |
| `dsh-connect-workbuddy` | 账号积分 | `GET /plugins/dsh-connect-workbuddy/usage`（`region=cn` 或 `global`），含积分、临期、促销、限流探测 |
| `dsh-connect-trae` | 账号积分 | `GET /plugins/dsh-connect-trae/usage`（`region=cn` 或 `ai`），国际版按订阅制、积分列显示 `—` |
| `dsh-connect-qoder` | 账号积分 | `GET /plugins/dsh-connect-qoder/usage`（`region=cn` 或 `global`） |
| `dsh-connect-doubao` | 单账号额度 | `GET /plugins/dsh-connect-doubao/quota`，`available` 当积分，`resetsAt` 进重置提示 |
| `dsh-qwenwork-connect` | 国内/国际双站点积分 | `GET /plugins/dsh-qwenwork-connect/status?site=cn\|intl`，`remaining` 当积分，`nickname`/`account` 作账号名 |
| `dsh-connect-minimaxcode` | MiniMax Code 单账号余额 | `GET /plugins/dsh-connect-minimaxcode/status`，`credits.total` 当积分，`expiring`（3 天内）当临期，30 天口径与 `nextExpiryAtMs` 进提示 |
| `dsh-qoder-connect` | Qoder Connect 国内/国际双变体积分 | `GET /plugins/dsh-qoder-connect/status`（国内）与 `/global/status`（国际），`credits.accounts[].remain` 当积分、`packageEndTime` 7 天内算临期；`credits.total` 是占用百分比不当积分；`unlimited` 画「不限量」不画 0 |
| `dsh-opencode-go` | 三窗口循环额度 | 只读 `rolling` / `weekly` / `monthly`，与积分池不相加；缺一个窗口整块不画 |
| `our-free-model` | 免费模型渠道 | 经 `channel-pack` RPC 读渠道池余额，按 `ofm:<id>` 分组 |

### 界面样式钩子

| 插件 | 依赖信号 | 本插件的改动 |
| --- | --- | --- |
| **`dsh-claude-style`** | `body[data-dsh-claude-style]` | 模型行促销胶囊、分组头积分徽标、模型名关键词高亮、会话统计条词数收起、输入区两行间距、运行圆点改主题色 |
| `dsh-armory` | `.dsh-mcp-*` 节点或入口档位键 | 收掉右下角 `.dsh-mcp-fab` 悬浮圆钮；`fab` 档是唯一入口时不收 |
| `dsh-task-progress` | `.dtp-overlay` | 任务清单与会话图片条撞位时把图条抬起来 |
| `dsh-pocket` | `[data-mobile-nav="frame"]` | 手机框架专属样式，桌面不生效 |
| `dsh-mobile-plugin` | 会话事件里的图片块 | 图片条按它的口径取附件字节，不自己开路由 |

### 手机端配合

| 插件 | 提供什么 |
| --- | --- |
| `dsh-pocket-plugin` | 在 Node 侧聚合积分快照，供 App 右栏显示 |
| `dsh-pocket-app` | 手机端 App，显示同步过来的积分与额度 |

## 安装

```sh
dsh plugin --profile web add dsh-connect-credits -w
```

## 与 dsh-pocket 配合

本插件独立工作，不依赖 dsh-pocket。若同时安装了 [dsh-pocket-plugin](https://github.com/yekz/dsh-pocket-plugin) 与 [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app)：本仓通过 `GET /plugins/dsh-connect-credits/quota` 与 `window.__DCC_CREDITS__.goQuota` 暴露额度字段，dsh-pocket-plugin 另在 Node 侧聚合积分快照供 App 右栏显示。三仓共用同一份额度字段契约。

## 安全前提

积分数据来自用户已登录的连接器路由。本插件不保存账号凭据，不新增免认证端点；积分数据面不记日志（主题补丁的重放与失败告警会有运行日志）。

## 相关仓库

| 仓库 | 负责什么 |
| --- | --- |
| [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) | 桌面 Tauri 壳与 Android 原生壳 |
| [dsh-pocket-plugin](https://github.com/yekz/dsh-pocket-plugin) | DSH 宿主插件：手机访问设置页、本机代理、三条连接线路 |
| [dsh-pocket-relay](https://github.com/yekz/dsh-pocket-relay) | 自建中转服务端 |
| dsh-connect-credits（本仓） | 积分与界面插件 |

## License

[MITNC-1.0](https://github.com/the-shop/mitnc/blob/main/LICENSE)。
