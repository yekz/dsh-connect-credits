# AGENTS.md — dsh-connect-credits

## 关联仓

四个仓从同一项目拆出，各自独立发版。跨仓改动先到对应仓核对，不在本仓改别人的代码。

| 仓 | 职责 | 本地路径 | GitHub 页面 |
| --- | --- | --- | --- |
| dsh-pocket-app | 桌面 Tauri 壳 / Android 原生壳 | `E:\projects\dsh-pocket` | https://github.com/yekz/dsh-pocket-app |
| dsh-pocket-plugin | DSH 宿主插件、设置页、代理 | `E:\projects\dsh-pocket-plugin` | https://github.com/yekz/dsh-pocket-plugin |
| dsh-pocket-relay | 自建中转服务端 | `E:\projects\dsh-pocket-relay` | https://github.com/yekz/dsh-pocket-relay |
| **dsh-connect-credits（本仓）** | 积分与界面样式插件 | `E:\projects\dsh-connect-credits` | https://github.com/yekz/dsh-connect-credits |

本仓汇总各连接器的余额与积分到 DSH 侧栏，并做一组宿主样式收口。入口是 `index.js`，宿主加载的浏览器侧逻辑是 `client.js`，无构建步骤。

## 目录

- `index.js`：Cordis 插件入口，注册路由与注入。
- `client.js`：浏览器侧逻辑，单文件原生 JS，改完即生效。
- `lib/`：积分读取、路由与样式补丁的实现。
- `locale/`：文案。
- `patches/`：宿主主题补丁。
- `test/`：node:test 用例，按主题分文件。
- `docs/DETAIL.md`：每条样式改动的钩子与取舍。

## 铁律

1. **先建任务清单和目标，再动手开发。** 接到开发类需求，先把目标写成一句话，把要做的事拆到文件/函数级别。纯答疑与只读排查不受此约束。
2. **改完必须验证。** `client.js` 改完先 `node --check client.js`，再 `npm test` 全绿。改 CSS 或交互逻辑要同步补 test 断言与 `docs/DETAIL.md`。
3. **单文件纪律。** 浏览器侧只有 `client.js`，不为「整洁」拆文件、不引构建工具、不加运行时依赖。
4. **只读取已暴露路由。** 积分来自用户已登录的连接器路由，不自己登录、不碰账号凭据、不新增免认证端点、不记日志。没装的插件静默隐藏。
5. **样式 hack 只认稳定钩子。** 选择器用自有 `data-*`、宿主 `data-*` 或 class 后缀，禁止直写构建哈希类名。每条宿主选择器旁写明依赖的结构与失效表现。
6. **产物与版本随代码走。** 改完升 `package.json` 的 version 与 BUILD 号；测试与文档随代码一起提交。
7. **Git 协作。** 改前 `git pull`（merge 非 rebase）。提交用明确路径，禁裸全量暂存。收口时 `git status` 核对 → 跑绿报读数 → `git add <明确路径>` → `git commit` → `git pull` → `git push github main` 与 `git push origin main`（Gitee）。

## 版本

本仓自己管版本，写在 `package.json`。两处远端：GitHub `github`，Gitee `origin`。

## License

GPL-2.0。原 `dsh-web-mobile` 的移动端适配部分保留其 MIT 许可与版权声明。