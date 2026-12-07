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

## 版本与发版

本仓自己管版本，写在 `package.json`。两处远端：GitHub `github`，Gitee `origin`。

**「发版」默认含 npm 发布。** 本仓是发到 npm 的包（DSH Hub 从 npm 取包），所以用户说
「发版」时，默认动作不只是推 Git，而是把新版本发布到 Hub 取包用的那个 npm 源：
`package.json` 里 `publishConfig.registry` 指定的地址（本仓是 `https://registry.npmjs.org/`）。
本机 `~/.npmrc` 的默认 registry 是镜像（`https://registry.npmmirror.com/`），只影响安装、
不影响发布；`npm publish` 按 `publishConfig` 走，别被本地镜像带偏，也别为了发布去改
本机 npm 配置。

发版顺序：

1. `npm whoami --registry=<publishConfig.registry>` 确认有发布权限；
2. 升 `package.json` 的 version 与 `client.js` 的 BUILD，跑绿 `node --check client.js`
   与 `npm test`；
3. 按铁律 7 提交并推 Git；
4. `npm publish --registry=<publishConfig.registry>`，access 按 `publishConfig`；
5. 验证 `npm view <name> version --registry=<publishConfig.registry> --prefer-online`
   等于新版本，且 `dist.tarball` 能下载、`tar -tzf` 能解包。

`npm publish` 返回 `202` 只代表进入 staged：版本元数据与 tarball 有传播延迟，
短时间内 `npm view` 可能仍是旧值、tarball 可能 404。等一会儿再查；重复 publish
会撞 `E409 Cannot publish over previously staged version`，不要靠重发去「修」延迟。
CDN 边缘节点也可能缓存旧的 404，加随机查询参数绕过缓存再验 tarball。

## License

GPL-2.0。
