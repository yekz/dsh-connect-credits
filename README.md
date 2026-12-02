<h1 align="center">dsh-connect-credits</h1>

<p align="center">
  <a href="https://www.npmjs.com/package/dsh-connect-credits"><img src="https://img.shields.io/npm/v/dsh-connect-credits" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/dsh-connect-credits"><img src="https://img.shields.io/npm/dm/dsh-connect-credits" alt="npm downloads"></a>
  <a href="https://www.npmjs.com/package/dsh-connect-credits"><img src="https://img.shields.io/npm/l/dsh-connect-credits" alt="license"></a>
</p>

> 一个独立的 DSH 插件。把 WorkBuddy、Trae、Qoder、豆包等连接器账号的积分与临期积分，以及 dsh-opencode-go 的 5 小时/每周/每月三窗口额度，汇总到侧栏，一处看全。

## 功能亮点

- **积分汇总。** 各连接器账号的积分与即将过期积分，按渠道 → 账号分组显示，合计与临期一眼看到。没装的插件静默隐藏，不画空卡片。
- **临期提醒。** 侧栏面板逐账号列出积分与即将过期积分，临期数值用橙色标出。面板收起后呈一行药丸，点开即可查看明细。
- **不碰凭据。** 只读连接器已经暴露的路由，不自己登录、不保存账号凭据、不新增免认证端点、不记日志。
- **界面收口。** 输入框胶囊去外框、窄屏工具条精简、手机端隐藏词数、会话图片条、模型名关键词高亮、可拖动积分面板。
- **主题适配。** 给 `dsh-claude-style` 主题补 provider/model 属性，升级后自愈。

## 截图

**桌面端 · 侧栏积分总览**

<p align="center">
  <img src="docs/assets/screenshots/desktop-credits-panel.webp" alt="桌面侧栏积分总览" width="100%">
</p>

**手机端 · 右栏积分区**

<p align="center">
  <img src="docs/assets/screenshots/mobile-credits-panel.jpg" alt="手机右栏积分区" width="320">
</p>

## 它负责什么

装一个包，侧栏底部就多一块可折叠的积分面板（收起时呈一行药丸）。点开按渠道 → 账号 → 积分 / 即将过期分组显示。

- **数据来源**：WorkBuddy、Trae、Qoder、豆包的积分路由、`channel-pack` 的渠道池余额，以及 `dsh-opencode-go` 的三窗口额度（`rolling` / `weekly` / `monthly`）。
- **额度字段**：`GET /plugins/dsh-connect-credits/quota` 给 App 提供只读额度；`window.__DCC_CREDITS__.goQuota` 同步同形状数据。读不到时整个字段缺失，消费方隐藏该节，不画假 0。
- **配置权威**：关键词高亮配置在 `$DSH_HOME/dsh-connect-credits/keywords.json`，各客户端共用一份。localStorage 降级为本机缓存。

每条样式改动的钩子见 [docs/DETAIL.md](docs/DETAIL.md)。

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

GPL-2.0。
