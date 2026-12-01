<h1 align="center"><img src="https://raw.githubusercontent.com/yekz/dsh-pocket-app/main/app/app-icon.svg" alt="DSH Pocket 图标" width="48" height="48" align="absmiddle"> dsh-connect-credits</h1>

<p align="center">
  <a href="https://www.npmjs.com/package/dsh-connect-credits"><img src="https://img.shields.io/npm/v/dsh-connect-credits" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/dsh-connect-credits"><img src="https://img.shields.io/npm/dm/dsh-connect-credits" alt="npm downloads"></a>
  <a href="https://www.npmjs.com/package/dsh-connect-credits"><img src="https://img.shields.io/npm/l/dsh-connect-credits" alt="license"></a>
</p>

> **dsh-pocket-app 的配套插件，装在电脑上。** 它把各路连接器的余额与积分汇总到 DSH 侧栏，并收拾几处界面样式。App 负责显示，这个插件负责把积分数据算好、送进侧栏。

## 功能亮点

- **安卓端**：原生渲染完整的 DSH 会话流式输出；绝大多数工具调用配有专属原生工具卡，而非网页套壳。工作流任务、子代理与目标进度可视化，运行状态一目了然。
- **macOS / Windows 端**：统一管理多台电脑。支持一键分屏并排显示，也可一键自动自适应切分窗口，同时呈现所有进行中的会话。

**手机端**

<p align="center">
  <img src="docs/assets/screenshots/mobile-task-tree.webp" alt="手机端任务树" width="240">
  <img src="docs/assets/screenshots/mobile-diff.webp" alt="手机端差异统计" width="240">
  <img src="docs/assets/screenshots/mobile-unread.webp" alt="手机端会话未读状态" width="240">
</p>

<p align="center">
  <img src="docs/assets/screenshots/mobile-theme-colors.webp" alt="手机端主题色" width="240">
  <img src="docs/assets/screenshots/mobile-repo-audit.webp" alt="手机端四仓文档核查" width="240">
  <img src="docs/assets/screenshots/mobile-context-stats.webp" alt="手机端上下文与会话统计" width="240">
</p>

<p align="center">
  <img src="docs/assets/screenshots/mobile-model-picker.webp" alt="手机端模型选择" width="240">
  <img src="docs/assets/screenshots/mobile-workspaces.webp" alt="手机端工作区抽屉" width="240">
</p>

**桌面端**

<p align="center">
  <img src="docs/assets/screenshots/desktop-split-screen.webp" alt="桌面端多机分屏" width="100%">
</p>

<p align="center">
  <img src="docs/assets/screenshots/desktop-dashboard.webp" alt="桌面端会话全览" width="100%">
  <img src="docs/assets/screenshots/desktop-session.webp" alt="桌面端会话页" width="100%">
</p>

## 它负责什么

装一个包，侧栏底部就多一枚积分胶囊。点开按渠道 → 账号 → 积分 / 即将过期分组显示。

- **聚合积分**：从已登录的连接器路由读取余额与即将过期积分，汇总到侧栏。没装的插件静默隐藏。
- **数据来源**：WorkBuddy、Trae、Qoder、豆包的积分路由，以及 `channel-pack` 的渠道池余额。不自己登录，不碰账号凭据。
- **界面收口**：输入框胶囊去外框、窄屏工具条精简、手机端隐藏词数、会话图片条、模型名关键词高亮、可拖动积分面板。
- **主题适配**：给 `dsh-claude-style` 主题补 provider/model 属性，升级后自愈。

每条样式改动的钩子见 [docs/DETAIL.md](docs/DETAIL.md)。

## 安装

```sh
dsh plugin --profile web add dsh-connect-credits
```

## 安全前提

积分数据来自用户已登录的连接器路由。本插件不保存账号凭据，不新增免认证端点，也不记日志。

## 相关仓库

| 仓库 | 负责什么 |
| --- | --- |
| [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) | 桌面 Tauri 壳与 Android 原生壳 |
| [dsh-pocket-plugin](https://github.com/yekz/dsh-pocket-plugin) | DSH 宿主插件：手机访问设置页、本机代理、三条连接线路 |
| [dsh-pocket-relay](https://github.com/yekz/dsh-pocket-relay) | 自建中转服务端 |
| dsh-connect-credits（本仓） | 积分与界面插件 |

## License

GPL-2.0。原 `dsh-web-mobile` 的移动端适配部分保留其 MIT 许可与版权声明。
