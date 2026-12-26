# 变更记录

> 本文件按 `git log` 的提交日期整理（仓库未打 tag），版本号以 `package.json` 与 npm 发布记录为准。

## 2026-12-26 · 1.14.12

- 完整刷新并发读取各渠道，先显示已返回的积分，等待中的渠道保留上次读数。
- 前台每 30 秒同步 WorkBuddy、Trae 和 Qoder 已发现区域的本地快照，每 120 秒完整刷新。
- 刷新中点击手动刷新会合并补跑，渠道包 RPC 忽略取消时也能超时退出。

## 2026-12-26 · 1.14.11

- 四条 Host 路由仅允许有效 owner，旧版同步准入仍兼容单用户 OperatorPeer。
  自定义代理若使用非 owner 身份，将收到 403。
- 准入结果缺失、格式异常或意外返回 Promise 时拒绝请求。保留宿主 401、403、503，
  避免在桌面端对已认证的 peer 重复判源。
- 保留 `engines.dsh` 为 `>=0.2.0-0`，补充两代宿主的兼容说明和路由回归测试。

## 2026-12-15

- 接入 `dsh-qoder-connect`（masknull 版 Qoder 连接器，本机实际安装的那一版）：读国内
  `/status` 与国际 `/global/status` 两条只读路由，`credits.accounts[].remain` 作积分、
  `packageEndTime` 7 天内算临期，`credits.total`（占用百分比）不当积分，`unlimited` 画
  「不限量」不画 0；旧的 `dsh-connect-qoder` 一路保持不动，两者并存。15 语补渠道/插件/
  提示文案，回归用例 `test/qoder-connect-credits.test.js`。
- 修复积分面板偶发「国内/国际 · 读取超时」：三个 `usage` 连接器改读 `detail=fast`
  首屏文档（实测 4–17ms，含 `pool.accounts[]` 的积分/临期字段），不再让冷读上游的
  10–20s 完整路由撞上 10s fetch 超时。缺字段仍走 `/account-credits` 补齐。
  回归用例 `test/usage-fast-route.test.js`。

## 2026-12-14

- 修复看图层点空白关不掉：stage 铺满遮罩层，点空白实际命中 stage，老代码只判 layer
  导致关闭失效；现在遮罩自身与 stage 空地都算空白，点一下即关闭，图与按钮不误关。
- 左右翻页 ‹ › 按钮回到图片两侧、垂直居中；操作行只留「插入 / 关闭」。

## 2026-12-12

- 15 语 README 页头徽章重排： licence / npm / i18n / ci 排在最前，其余徽章保持原序。
- npm 下载量徽章移到 licence / npm version / i18n / ci 之后。

## 2026-12-11

- 接入 `dsh-connect-minimaxcode`：读它的只读状态路由 `GET /plugins/dsh-connect-minimaxcode/status`，
  把 `credits.total` 当积分、`credits.expiring`（3 天内到期）当临期，30 天口径与 `nextExpiryAtMs` 写进提示，
  在侧栏面板里作为独立分组显示；`provider` 取插件自己的 `minimaxcode`，模型分组头同步挂积分徽标。
  插件没装（404）只提示安装，`credits.state` 不是 `ok`（未登录 / 凭据过期 / 上游读不到）
  整组不画，不画假 0；临期没给时留 `null` 而不是 0。15 语词典、README、DETAIL 与回归用例同步。
- 15 语 README 页头新增 `i18n 15 languages`、`read-only zero credentials`、`🥚 领鸡蛋党大喜` 三个徽章，
  按「构建与包信息 → 项目特性 → 收录站点」分组排序；各语言版本徽章块保持一致。
- 页头 `🥚` 徽章文案由 `expiry radar` 改为 `领鸡蛋党大喜`，配色由 `orange` 改为与
  `read-only zero credentials` 一致的 `brightgreen`；15 语 README 同步，`alt` 一并更新。

## 2026-12-10

- 界面文案补齐 15 种语言（中文 / English / 日本語 / 한국어 / Русский / हिन्दी / Español /
  Français / العربية / বাংলা / Português / اردو / Bahasa Indonesia / Deutsch / Türkçe）：
  设置页、积分面板、迷你卡、图片查看层与失败原因统一走 `client.js` 的 i18n 单源块，
  语言只跟随 DSH locale，插件不保存独立语言偏好；插件未翻译的语言回退中文。
- 设置页页头新增语言一键切换（15 个短标签，位置与 dsh-pocket-plugin 相同），点击直接
  写 DSH locale；DSH 未内置的 ko/hi/ar/bn/ur/id/tr 由插件补语言包。
- `locale/*.json` 改为由 `npm run gen:locales` 从同一份单源生成，并新增 i18n 测试守卫
  （键集合、占位符、生成物、页头位置、README 15 份互链）。
- 面板窄宽度下的长译文护栏：地域标签改用短写并限宽省略，标题/列头/限流徽标可截断，
  页脚可换行；阿拉伯语、乌尔都语面板按 RTL 排版。
- README 补齐 15 种语言版本，每份页头互相链接。
- 修复 claude-style 主题下积分面板消失：主题的页脚接管把 `sidebar.footer.action`
  镜像进账号浮层，原地槽位变成 0×0，收起态却仍按「槽位可见」把浮动面板藏掉。
  现在按槽位卡实测矩形判断，不可见时把面板直接插进 `foot-area` 流里（会话列表
  让出高度），不再用浮层遮挡会话；展开态按侧栏高度 80% 封顶。
- 修复面板归属标记残留：旧实例被销毁后 `window.__dshConnectCreditsPanelOwner`
  仍指向它，幸存实例把自己写成 `display:none` 后再也恢复不了。现在页面上没有
  别的面板节点时无条件接管、接管时清 `display`、卸载时释放归属。
- 修复面板嵌进页脚后滚轮每次只动几像素、滚不到底：面板内按 `wheel.deltaY` 自己
  推 `scrollTop`，到顶/到底再交还外层；展开态上限按侧栏高度 80%。
- 修复面板「临期」列一直是「—」：workbuddy 的 `/usage` 里 `pool.accounts[]`
  不带 `expiringSoon`，补数逻辑只判 `credits`、只回填 `credits`，临期永远补不上。
  现在缺任一个字段都会向 `/account-credits` 补一次，两个字段各自回填。
- 「临期没读到」不再画成 0：分组与总计新增 `hasExpiring`，未知时留空/画「—」，
  真 0 照常画 0；发布给 dsh-pocket 的快照也按同一口径给 `null` 或缺键。
- 兼容层：补数与 `/usage` 行之间改按 `accountId` 配对（账号名可空、可重名，
  名字只在老版本没有 id 时回退）；`/account-credits` 404 的老连接器退到
  `/usage` 顶层 `credits`，且只填给顶层 `accountId` 指名的那个账号。

## 2026-12-09

- 宿主版本下限由 0.2.3 放宽到 0.2.0（0.2.0 已具备所需准入能力）。
- 修复桌面壳下四条 Host 路由一律 403（`dsh-app://` 转发后的二次准入误判）：拿到宿主
  交来的 peer 即放行，`connection.admit` 只在宿主没交 peer 时回退；积分快照恢复写入
  `snapshot.json`，关键词恢复跨设备同步。
- 市场图标换成本插件的鸡蛋积分图标。

## 2026-12-08

- 额度偶发读失败时沿用上次读数，避免面板闪烁。
- `readGoQuota` 按网关正确 method 直调 RPC。

## 2026-12-07

- 新增：浏览器发布全量积分快照到文件，pocket 直读。
- 兼容宿主网关 `result` 信封，三圆环额度不再丢失。
- 宿主无 `typertGateway` 时额度路由回退到 `remote`。
- 约定发版默认含 npm 发布到 Hub 取包源。

## 2026-12-06

- 修复图片条在默认主题下的对齐与宽度（含右侧抽屉开合、夜间主题按钮前景色、插入输入框按钮样式）。
- 额度 RPC 挂住时不再让积分面板永久停更；手动刷新积分绕过账号余额缓存。
- README 加 dshfind 收录徽章。

## 2026-12-05

- 新增 GitHub Actions 工作流并在 README 展示状态徽章。
- 市场配图换成积分汇总、模型列表积分与高亮、图片条预览三张（1.12.4）。

## 2026-12-03

- 新增：图片栏挂进度条上方并对齐，预览按钮移到图下、缩略图按真实比例。
- 新增：默认主题下模型列表高亮、促销胶囊与分组积分。
- 修复无主题时图片栏浮出并遮挡上方会话行的问题。
- 按鸡蛋文案风格重写 README 并列出插件依赖。

## 2026-12-02

- 新增：只读额度路由并发布 `goQuota` 字段。
- 新增：接入 OpenCode Go 三窗口额度并画三圆环。
- 三条 Host 路由接入准入校验并限定 DSH >= 0.2.3。
- README 改为独立插件定位，写明积分与临期汇总。
