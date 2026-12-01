<h1 align="center" style="display:flex;justify-content:center;align-items:center;gap:12px;margin:0">
  <img src="icon.svg" alt="dsh-connect-credits 图标" width="48" height="48">
  <span>dsh-connect-credits</span>
</h1>

<p align="center">
  <a href="https://www.npmjs.com/package/dsh-connect-credits"><img src="https://img.shields.io/npm/v/dsh-connect-credits" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/dsh-connect-credits"><img src="https://img.shields.io/npm/dm/dsh-connect-credits" alt="npm downloads"></a>
  <a href="https://www.npmjs.com/package/dsh-connect-credits"><img src="https://img.shields.io/npm/l/dsh-connect-credits" alt="license"></a>
</p>

> 把各路连接器的余额与积分汇总到 DSH 侧栏底部，顺手收拾几处碍眼的界面样式。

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

装一个包，侧栏就多一枚积分胶囊。点开按 渠道 → 账号 → 积分 / 即将过期 分组显示。

## 相关仓库

| 仓库 | 负责什么 | GitHub 页面 |
| --- | --- | --- |
| dsh-pocket-app | 桌面 Tauri 壳与 Android 原生壳：会话页、多电脑地址簿、内网优先与自动回切、工作区抽屉、通知 | [github.com/yekz/dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) |
| dsh-pocket-plugin | DSH 宿主插件：设置页「手机访问」、本机代理、密码与限速、局域网与公网入口、移动端样式适配 | [github.com/yekz/dsh-pocket-plugin](https://github.com/yekz/dsh-pocket-plugin) |
| dsh-pocket-relay | 自建中转服务端：公网 HTTPS/WSS 转发、注册鉴权、nginx 与 systemd 部署脚本 | [github.com/yekz/dsh-pocket-relay](https://github.com/yekz/dsh-pocket-relay) |
| dsh-connect-credits（本仓） | 积分与界面插件：汇总各连接器余额与积分、侧栏胶囊、输入框与会话页的样式收口 | [github.com/yekz/dsh-connect-credits](https://github.com/yekz/dsh-connect-credits) |
## 能读取哪些插件的积分

只读取这些插件已经暴露的路由，不自己登录，也不碰它们的账号凭据。没装的插件静默隐藏。

| 来源插件 | 路由 | 读到什么 | 区域 |
| --- | --- | --- | --- |
| `dsh-connect-workbuddy` | `GET /plugins/dsh-connect-workbuddy/usage` | 每账号积分、即将过期、当前选中 | `cn` / `global` |
| `dsh-connect-trae` | `GET /plugins/dsh-connect-trae/usage` | 同上；国际版只列账号 | `cn` / `ai` |
| `dsh-connect-qoder` | `GET /plugins/dsh-connect-qoder/usage` | 同上 | `cn` / `global` |
| `dsh-connect-doubao` | `GET /plugins/dsh-connect-doubao/quota` | 可用额度、套餐名、重置信息 | 无 |
| `our-free-model` | 进程内 `channel-pack` 的 `credits.balances` | 13 个渠道的账号池余额 | 按渠道 |

## 它顺手改了什么

- 输入框下方「标准」「完全权限」两枚胶囊去外框，和输入区其它控件同一视觉重量。
- 窄屏下左半工具条只在输入时显示，右半边的模型与发送始终可见。
- 手机上隐藏输入 / 输出词数，把消息间距压平，会话头图标行贴顶。
- 收掉 `dsh-armory` 的悬浮圆钮，`fab` 档除外。
- 会话图片条挂在 composerStack 上，40px 缩略图，点开看大图。
- 模型名四组关键词高亮，配置存在 Host，不在 localStorage。
- 面板在窄屏可拖动，位置存视口比例。
- 给 `dsh-claude-style` 的主题 bundle 补 provider/model 属性，升级后自愈。

每条改动的钩子、为什么不换写法，见 [docs/DETAIL.md](docs/DETAIL.md)。

## 安装

```sh
dsh plugin --profile web add dsh-connect-credits
```

## 安全前提

积分数据来自用户已登录的连接器路由。本插件不保存账号凭据，不新增免认证端点，也不记日志。

## License

GPL-2.0。原 `dsh-web-mobile` 的移动端适配部分保留其 MIT 许可与版权声明。
