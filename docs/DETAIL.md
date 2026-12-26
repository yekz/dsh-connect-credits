# 连接器积分总览

在侧边栏底部挂一个积分胶囊，点开后按 **渠道 → 账号** 分组列出每个账号的
**积分** 与 **即将过期积分**。

## 数据来源

本插件不重做鉴权、不自己请求上游账号接口，只读取连接器插件已经暴露给
Web 半边的状态路由（Host 侧已缓存并计算好）：

| 渠道 | 路由 |
| --- | --- |
| WorkBuddy | `GET /plugins/dsh-connect-workbuddy/usage?region=cn|global` |
| Trae | `GET /plugins/dsh-connect-trae/usage?region=cn|ai` |
| Qoder | `GET /plugins/dsh-connect-qoder/usage?region=cn|global` |
| 豆包 | `GET /plugins/dsh-connect-doubao/quota` |
| 千问办公 | `GET /plugins/dsh-qwenwork-connect/status?site=cn\|intl` |
| MiniMax Code | `GET /plugins/dsh-connect-minimaxcode/status` |
| Qoder Connect | `GET /plugins/dsh-qoder-connect/status`（cn）与 `/global/status`（国际版） |

三个 `usage` 连接器（WorkBuddy / Trae / Qoder）的轮询都带 `detail=fast`，
读连接器暴露的「首屏文档」：只用本机已缓存的账号/积分，实测 4–17ms，
且 `pool.accounts[]` 仍带 `credits` / `expiringSoon`。不带的完整 `/usage`
在冷启动时要读上游（本机实测 10–20s），会撞上 `FETCH_TIMEOUT_MS=10s`
被 abort，面板就偶发画成「读取超时」；同一路由缓存热了又恢复正常。
首屏文档里缺的 `credits` / `expiringSoon` 仍由 `fillKnownCredits()` 走
`/account-credits` 补齐（10 分钟缓存，手动刷新绕过）。回归用例：
`test/usage-fast-route.test.js`。

逐账号的权威字段是 `pool.accounts[]`：

- `accountName`：账号名
- `credits`：账号积分
- `expiringSoon`：即将过期积分
- `current`：是否为当前选中账号（面板里用实心圆点标出）

顶层 `credits` 只代表「当前选中账号」，因此账号清单以 `pool.accounts` 为准；
若某区域没有 `pool.accounts`，才回落到顶层 `credits.total`。

Trae 的有效区域是 `cn` 与 `ai`（国际版）；`region=global` 返回 `unknown region`，
不能请求。国际版账号走订阅制、不返回 `credits`，但账号本身仍会列出——
积分列显示 `—`，这样「有免费模型但没积分」的国际版账号不会凭空消失。

### 豆包（单账号额度看板）

`dsh-connect-doubao` 的数据面和三个 `usage` 连接器完全不同：单账号、无区域、
额度是「可用额度 + 滚动窗口重置」，由 `/quota` 直接给出：

- `available`：可用额度（套餐积分 + 活动赠送额度之和），作为面板的积分数。
- `profile`：登录态路径，取末段（去掉 `(via …)`）作账号名。
- `plan`：套餐名（如「免费体验」），作分组标签。
- `windows.package` / `windows.incentive[]`：额度窗口，`resetsAt` / `resetsInMs`
  给出重置时刻。取最近的一次重置写进账号行 tooltip；`exhausted` 为真时标「已耗尽」。

数据归一化成和 `usage` 一样的 group / block / account 结构（`readDoubao()`），
复用面板渲染与合计。豆包不是按次限流的免费模型渠道，所以重置信息只进
tooltip，不挂 `account.limit`——否则顶部合计会凭空多出「限流」计数。

### 千问办公（国内 / 国际双站点）

`dsh-qwenwork-connect` 的国内版（`.cn`）与国际版（`.ai`）是两个独立账号池，
各自有自己的登录与剩余积分。宿主把官方网关余额算好后放在只读状态路由
`GET /plugins/dsh-qwenwork-connect/status?site=cn|intl` 中（Host 侧缓存并取数，
浏览器侧不碰凭据、不记日志、不新增免认证端点）：

- `remaining`：剩余积分，作为面板的积分数。非数字就整组不画，不画假 0。
- `nickname` / `account`：优先 nickname，退回 account，都没有写「当前账号」。
- `tierName`：套餐名，作分组标签与账号行 tooltip。
- `status = 'signed-out'` 或 `error`：未登录，整组不画。
- `degraded = true`：读数可能过期，保留插件给出的数值，同时在 tooltip 提示。

数据由 `readQwenWorkSite()` 归一化成两个 group（`qwenwork:cn` / `qwenwork:intl`），
复用面板与合计；`provider` 取插件暴露的 `qwenwork` / `qwenwork-intl`，模型分组头
按这两个 id 挂积分徽标。404（插件没装或站点未启用）只提示安装，不当成读取失败；
HTTP 失败 / 超时 / 字段异常都返回 `ok:false` 的 block，静默隐藏。回归用例：
`test/qwenwork-credits.test.js`。

### MiniMax Code（单账号余额卡片）

`dsh-connect-minimaxcode` 把桌面 App 的余额卡片算好后放在只读状态路由
`GET /plugins/dsh-connect-minimaxcode/status` 里（该路由只接受 loopback 调用）。
余额在 `credits` 字段中：

- `credits.total`：剩余积分（免费 + 购买），作积分列。非数字就整组不画，不画假 0。
- `credits.expiring`：**3 天内**到期积分，作临期列。桌面卡片把它标成「即将过期」，
  这里跟它对齐。
- `credits.expiringSoon`：30 天内到期积分，只进账号行 tooltip，不占列。
- `credits.nextExpiryAtMs`：最近一批到期时刻，只进账号行 tooltip。
- 两个临期字段都没给（账本读不到）时留 `null`（面板画「—」），不拿 0 冒充
  「没有要到期的积分」。
- 401 / 403：这条路由只认 loopback。手机经 dsh-pocket 从局域网地址进来时 Host 不是
  `127.0.0.1`，连接器会拒绝——那是它自己的策略，不是读数坏了，也不是插件没装：
  整组静默隐藏，不在面板上挂一条永远修不好的错误。
- `credits.state`：只有 `ok` 才画。`signed-out` / `expired` 写「未登录」，其余
  （`unavailable`）写「积分不可用」；连 `credits` 文档都没有时按 `state` 区分
  过期与未登录。
- `plan.tier`：套餐名，作分组标签。

**为什么临期列不用 30 天的 `expiringSoon`：** MiniMax 的积分是每日发放、30 天后到期，
账号余额几乎全部落在 30 天窗口内（本机实测 15,400 积分全部命中），拿它当临期会让
「临期」永远等于「积分」，看起来像所有积分马上作废。3 天窗口才对应「马上要损失」的
那部分（同一次实测里是 1,200），和桌面 App 自己标「即将过期」的口径一致。

数据由 `readMiniMaxCode()` 归一化成一个 group（`minimaxcode`），`provider` 取插件
自己注册的 `minimaxcode`，模型分组头按这个 id 挂积分徽标。404（插件没装）只提示
安装，不当成读取失败；HTTP 失败 / 超时 / 字段异常都返回 `ok:false` 的 block，
静默隐藏。回归用例：`test/minimaxcode-credits.test.js`。

### dsh-qoder-connect（Qoder Connect 国内 / 国际双变体）

`dsh-qoder-connect`（masknull 版，和上面的 `dsh-connect-qoder` 是两个不同插件、
互不替代）把自己的只读状态路由暴露给 Web 半边：国内 `GET /plugins/dsh-qoder-connect/status`、
国际 `GET /plugins/dsh-qoder-connect/global/status`。两条各自归一化成一个 group，
`provider` 取插件注册的 `qoder` / `qoder-global`（模型分组头按这个 id 挂徽标）。
只读已暴露路由，不碰凭据、不记日志。

- `status` 必须 `signed-in`；否则整组不画。`creditsError` 表示上游读不到，同样不画假 0。
- `credits.accounts[]`：每个资源包一行。`remain` 作积分，`packageEndTime` 落在
  **7 天**窗口内时，只把该资源包的剩余积分记到本行的临期列。分组和总计各按行累加一次。
  `9999` 年占位（永不到期）、已过期或缺有效日期的资源包不计，临期列留空。
- `credits.total` 是**占用百分比**（0~100），不是积分，绝不当余额画。
- `credits.unlimited === true`：个人额度无上限、`remain` 可能缺失，补一行「不限量」
  （积分画「—」），不画 0。
- 404 = 插件没装或该变体未启用，只提示安装，不当成读取失败；401 / 403 = 状态路由只认
  loopback（手机经 dsh-pocket 从局域网进来 Host 不是 `127.0.0.1`，连接器拒绝），静默隐藏。

数据由 `readQoderConnect()` 归一化。回归用例：`test/qoder-connect-credits.test.js`。

### dsh-opencode-go（三窗口循环额度）

`dsh-opencode-go` 不是积分渠道。它的额度来自官方网关的三个循环窗口
（5 小时 / 每周 / 每月），和上面的积分池不能相加。浏览器侧只读它已经暴露的
远程 `opencodeGoUsage.read()`；Host 侧另开一条只读路由给 App 消费。两端都不碰
凭据、不记日志。

- 权威字段：`rolling` / `weekly` / `monthly` 各自的 `status`、`percent`、
  `resetsAt`。`percent` 是**已用**百分比：圆环按它填充，圆心显示取整值。
- 三个窗口缺一个就整块不画。只画两个会让人误以为第三个没有消耗。
- `status = rate-limited` 或 `percent ≥ 100` 记 `limited`；`percent ≥ 80` 记 `high`。
  月度到 `high` / `limited` 时，在卡片底部补一条「月度额度已用 N%」。
- 重置时间由 `resetsAt` 减当前时间算倒计时；已经过去的写「即将重置」。
- 插件没装、远程不可用、读取失败或字段非法时一律返回 null，整卡静默隐藏。
  不记入 `missingPlugins`，也不把额度画成积分 0。
- 读数只放在内存 state，不进积分缓存，也不进 `totals`；刷新时和积分源并发读取。
- 额度请求用 AbortController 限时 10 秒。首次失败隐藏，后续失败沿用已有读数。
  渠道包的 channelRpc 另用 Promise.race 限时，即便宿主忽略 abort 也能结束等待。
  回归用例见 `test/refresh-timeout.test.js` 和 `test/refresh-performance.test.js`。
- 渲染用自有 `dcc-go-*` 类名，颜色取宿主语义 token，避免主题升级冲掉样式。
#### 给 App 的只读额度字段

App（dsh-pocket）右侧栏不读 DOM，读下面两个结构化入口：

- `GET /plugins/dsh-connect-credits/quota`：Host 先试
  `ctx.get('typertGateway').invoke({namespace:'opencodeGoUsage', method:'read', args:{}})`；
  宿主网关回的是 `{result:{ok,value}}` 信封，解析时统一拆开。宿主没提供
  typertGateway 时回退到浏览器侧同款只读远程
  `ctx.get('remote').opencodeGoUsage.read()`。成功回 `200 {ok:true, windows, monthlyHigh}`；服务缺失、
  调用抛错、返回 `ok:false` 或字段不全都回 `200 {ok:false}`。和另外两条 Host
  路由一样走宿主准入（见下），响应里没有凭据，也不写日志。
- `window.__DCC_CREDITS__.goQuota`：`publishCredits()` 把 state 里同形状的
  `goQuota` 原样发布给 App 读。读不到时**整个字段缺失**，不写 `{}`、不写 0，
  也不改面板的渲染逻辑。
- 消费方见到 `{ok:false}`、404 或 `goQuota` 字段缺失，一律隐藏这一节，
  不画空卡片、不画假 0。
- `windows` 固定三项，顺序 `rolling`（5 小时）/ `weekly`（每周）/ `monthly`
  （每月）；每项 `{key, label, percent, level, resetText}`。`percent` 是已用
  百分比并钳在 0–100，`level` 是 `ok` / `high`（≥80）/ `limited`（≥100 或
  `rate-limited`）；`monthlyHigh` 表示月度是否进入 `high` / `limited`。
- 纯归一化放在 `lib/go-quota.mjs`；浏览器侧 `client.js` 内联同一份口径。
  三仓共用这一份字段契约，改字段要先同步三仓。

- 回归用例：`test/opencode-quota.test.js` 覆盖解析、钳制、缺窗口、月度阈值
  与三圆环渲染；`test/go-quota.test.js`、`test/quota-route.test.js`、
  `test/publish-go-quota.test.js` 覆盖 Host 归一化、路由响应与字段发布。

## 行为

- 侧边栏底部的可折叠面板显示积分合计与临期合计，临期数值用橙色标出；面板收起后呈一行药丸，点开看明细。
- 窄轨道（56px）下只显示图标，宽布局下图标 + 数值。
- 点开面板：合计积分 / 合计临期，然后按渠道分组，每个账号一行（账号名、区域
  标签、积分、临期）。鼠标悬停可看完整账号名。
- 启动、回到前台及手动刷新时完整读取。页面可见时每 30 秒轮询，前三次仅查
  WorkBuddy、Trae、Qoder 已成功读取的区域（最多 6 个本地 `detail=fast` 请求），
  第四次完整读取。隐藏时暂停计数。快轮不访问逐账号余额、模型目录或额外渠道，
  同账号缺字段时保留上轮值，零余额正常覆盖。连接器自身的快照延迟仍然存在。
- 完整刷新并发启动各组，组内仍按依赖顺序读取。首批返回后按 100 毫秒合并渲染，
  未返回的区域和渠道保留原数据，页脚显示正在读取。完整结束才写本地缓存、更新
  页脚及额度时间。快轮只更新内存，账号数据未变时跳过重绘。
- 自动刷新沿用逐账号补读的 10 分钟缓存和模型目录的 30 分钟缓存。手动刷新绕过
  这两层缓存，进行中点击多次合并为一次后续强制刷新。已有完整快照时仍优先采用
  连接器返回的字段。回归用例见 `test/refresh-performance.test.js`。
- 面板开合状态记忆在 localStorage。
- 未启用的连接器、未登录的区域会被静默隐藏，不会显示成 0。

## 依赖检测与降级

所有依赖第三方插件的功能点都在外围先判断依赖在不在，缺依赖是**降级**而不是
**报错**：

- 三个 `usage` 连接器、豆包 `/quota` 与千问办公 `/status`：路由返回 404 判为
  「插件没装」，不重试、不计入 `failures`、不显示成 0；`dsh-connect-qoder` 等
  区域插件没装时同样处理。
- `our-free-model`：连接服务没有 `channel-pack` RPC（或调用明确报方法不存在）时
  判为渠道包没装。
- 面板底部（收起态与手机一行态也会）给一条弱提示：`需安装插件：豆包连接器…`，
  tooltip 里列出对应包名（`dsh-connect-doubao`、`dsh-qwenwork-connect` 等）。两个区域共用一个连接器时
  按 `entry` 去重，只提示一次。

样式 / DOM hack 也按依赖存在与否开关，不碰别人的界面：

- `dsh-claude-style`：它把 `data-dsh-claude-style` 挂在 `body` 上，那是主题启用
  的权威信号；主题服务报 claude id、`--dsh-claude-*` 令牌存在是兜底。只有确认
  启用时才注入 `CSS_CLAUDE`（手机输入区两行间距、模型名关键词高亮等），促销
  胶囊 / 分组头积分 / 关键词高亮这些 DOM 写入也一律跳过。主题切走时清空已
  注入的样式，并摘掉上一主题留下的胶囊和高亮属性。
- `dsh-armory`：只在检测到 `.dsh-mcp-*` 节点或它自己的入口档位键时才搬快捷
  按钮 / 注入去底色的规则；圆钮是唯一入口（`fab` 档）时不隐藏。
- `dsh-task-progress`：没有 `.dtp-overlay` 时图片条不做抬升。
- `dsh-pocket`：移动框架专属的 CSS 单独注入，没有 `[data-mobile-nav]` 时不生效。

依赖变化通过 `theme/change`、`MutationObserver`（body 属性和相关节点）以及
窗口 resize 重算；卸载插件时这些样式节点和监听一并移除。

## 模型列表里的促销胶囊

`dsh-claude-style` 主题的模型选择器只画「模型名（倍率已由连接器拼进 `name`，
形如 ` · x0.11`）」和它自己的峰谷胶囊，连接器算好的促销标签一直没显示。
本插件复用上面同一批 `/usage` 数据，往每一行补一颗胶囊。

数据在 `/usage` 的 `models[]` 里，三个连接器形状不同：

| 渠道 | 主键 | 倍率 | 促销 |
| --- | --- | --- | --- |
| WorkBuddy | `id` | `creditMultiplier` | `promos[]`（数组，多条） |
| Qoder | `key` | `creditMultiplier` | `promotion`（单条，非数组） |
| Trae | `id` | `creditMultiplier` | `activityDiscount`（`current` / `offPeak` / `subsidy`） |

三个渠道的促销语义各不相同，各按各的判定：

**WorkBuddy** — `promos[]` 每条形如 `{badge:{label,labelEn,color,display},
hover:{textZh,textEn}, schedule:{timezone,validFrom,validUntil,daily[{start,end}],
dailyUnusable}, discount, priority, source}`。选定哪一条复刻连接器自己的语义：

- 按 `priority` 降序，同优先级 `source === "promotion"` 优先。
- 先取「确实在跑」的：有 `schedule` 且当前落在有效期与每日时段内。
- 没有在跑的，回落到常驻类（`badge.display !== "activeOnly"` 且未过有效期）——
  `Pro Only`、`订阅优先` 这种没有时段的规则走这一支。
- 时间判读一律按 `schedule.timezone`；`validUntil` 是开区间；跨午夜窗口按
  `start > end` 处理。时区读不懂就不画，绝不退回浏览器时区。

**Qoder** — `promotion` 是单条 `{active, badge:{zh,en}, window:{start,end,
startMinute,endMinute}, timeZone}`，只判「现在是否落在窗口内」：`start === end`
表示全天，跨午夜用 `minutes >= startMinute || minutes < endMinute`。

**Trae** — 促销在 `activityDiscount`：先看 `current`（`discountType` 非
`"none"` 且 `rate < beforeRate` 才算在跑），再按 `offPeak.windows[]` 的
`weekdays`（ISO 1–7）+ `startMinute`/`endMinute` 判闲时窗口；文案复刻连接器
的 `限时 N 折` / `闲时 N 折` / `N 折`（折扣百分比 → 中文「折」：50 → 5，
25 → 2.5）。

`/usage` 只返回 trae **已启用**的四五个模型，而模型选择器里列的是完整目录。
完整目录走 `POST /plugins/dsh-connect-trae/models/refresh?region=cn`（33 条，
只列模型、不消耗额度；消耗额度的是 `models/test`）。该请求缓存 30 分钟，
只有手动点刷新才绕过缓存——它会去上游拉目录，不该跟着两分钟的积分轮询跑。

- 倍率为 0 且没有任何促销说明的模型兜底标「免费」；名字里自带 ` · x0.00`
  的行（主题原样显示连接器拼的字符串）也按同一条规则兜底。

渲染上不改写主题的任何节点，只在行元素的 `.dsh-claude-model-line` 末尾追加
一个 `<span class="dcc-mtag">`。类名刻意避开 `dsh-claude-*`：主题的 `sweep()`
只清理它自己认识的选择器，外来类名才不会被当成离群节点删掉。

绑定认两套 DOM：Claude 主题的行元素带 `data-dsh-claude-provider` /
`data-dsh-claude-model`，默认主题的行内名字节点自带 `data-provider-id` /
`data-model-id`（弹层容器是 `[data-model-menu]`）。`client.js` 的 `modelRows()`
把两套统一成 `{root, line, name, provider, model, insert}`，下面的高亮/胶囊/积分
都只认这份描述符，不各自写选择器。

Claude 主题的这两个属性**不属于原版主题**：在模型行构建函数里给行元素设完
`data-brand` 之后补写这两个属性（构建函数的名字和局部变量随主题版本变，见下文）。
默认主题无需补丁——宿主 `ModelSelect.tsx` 的 `renderModelLabel()` 本来就写
`data-provider-id` / `data-model-id`。默认主题的胶囊插在名字节点之后；Claude
主题追加在 `.dsh-claude-model-line` 末尾。

高亮颜色用 `var(--dsw-alias-brand-primary)`（当前主题强调色），四组同色；
在默认主题下模型名文字位于 `span[data-provider-id]` 的内层 `.badgedNameText`，
外层设 `color` 会被内层规则盖掉，所以颜色与底色显式打到后代 `*` 并加
`!important`。Claude 主题仍按 `.dsh-claude-model-name` 命中。

同一份补丁模块还改第二处：侧栏「进行中对话」左侧的呼吸圆点。主题把
`--dsh-claude-status-running` 写死成灰色 `#898781`，在深色底上几乎看不见；
改成引用 `--dsw-alias-brand-primary`（正是主题色：固定配色下是 Claude 橙 /
DeepSeek 蓝，自定义配色下是用户选的强调色）。这一处按 7 套配色各写死一次，
补丁按「全部替换」处理，主题改版增减配色时不会失配。

补丁由 Host 半边自愈维护（`lib/theme-patch.js`）：插件启动时逐项检查
`dsh-claude-style/lib/client.js` 里有没有注入片段，缺了就就地补、写日志；
主题被 `npm install` 或市场升级整目录换回原版后，下次启动自动补回来。**运行期也
复查**：每 5 分钟看一眼，只在「可补但没补」时动手（已经打过的一次读文件就返回），
所以升级主题不必重启 DSH；`GET /plugins/dsh-connect-credits/theme` 被调用时同样
会先补再答。

模型的这一处在主题升级里反复改过名：0.20.x 是 `L(x,y,P,H,N)`（provider 在
`x`、模型在 `y`、行元素在 `M`），0.21.0 是 `R(E,y,H,S,_)`（`E` / `y` / `N`），
0.21.1 改成 `H(A,y,I,x,O)`（`A` / `y` / `N`，品牌变量由 `k`/`d3` 换成
`S`/`P5`），0.21.3 又是 `P(x,f,H,E,M)`。**每升一级断一次**，所以现在首选「结构锚点」：
认行构建函数里那条行记录对象字面量 `{item:行,provider:<p>.id,modelId:<m>.id,…}` ——
行、渠道、模型三者的关系从没变过，名字怎么改都认，认到就在这条语句之后补两行
`setAttribute`（不能接进 `let v={…}, …`，逗号后面是声明子，只能另起一条语句）。
结构锚点认不到时才回退到按名字写的变体串（留给没有这条字面量的老版本）；
全部都不在才算 `unrecognized` 并明确报错。`test/theme-patch.test.js` 给每个变体留了
一段仿真 bundle 文本，主题再改版断锚点时测试会直接报出来，不用等线上高亮静默失效。
补丁前会留一份 `client.js.dcc-backup`（只在该文件不存在时写），写入走
临时文件 + 原子 rename。任一处认不出（锚点找不到、次数对不上）就整份放弃写入
并明确报错，不写半套补丁、也不做「看起来成功」的静默跳过。手工检查：

```sh
node lib/theme-patch.js --check   # patchable / patched / unrecognized
node lib/theme-patch.js           # 立刻修补
```

实时状态见 `GET /plugins/dsh-connect-credits/theme`（逐项列出每个补丁的
`patched` / `patchable` / `unrecognized`）。

`quota` 返回 `{ok:true, windows, monthlyHigh}` 或 `{ok:false}`，字段契约见上文
「dsh-opencode-go」一节。和其它 Host 路由一样走宿主准入；响应里没有凭据，也不写日志。

## 宿主准入

`theme` / `quota` / `keywords` / `snapshot` 四条 Host 路由都声明 `auth: 'required'`。
准入由宿主 webServer 完成：它先做 Host/Origin 源校验与凭据校验，再把放行的 peer
作为 handler 第三个参数交进来。**拿到 peer 就一律放行**，不再重跑
`connection.admit(req)`。

这条分叉是踩出来的：桌面壳把页面请求从 `dsh-app://app` 转发进 Host 时，宿主自己的
准入已经放行（peer 都在），但 handler 里拿原始 `req` 再做一遍准入仍然得到 403 ——
二次检查与宿主结论不一致，于是桌面上每条 Host 路由都成了 `403 forbidden`：全量积分
快照写不进 `snapshot.json`、关键词也不再跨设备同步，界面只看到静默失败。结论是
handler 不该自己再判一遍源，只认宿主交给它的 peer。

宿主没交 peer 时（旧宿主或非标准挂载）才回退到 `connection.admit(req)`（方法形式，
保留宿主服务的 `this`），拒绝时按宿主给的状态码回 401 / 403 / 503，handler 不读下游
数据；既没有 peer 又调不了 `admit` 时 fail closed。`package.json` 的 `engines.dsh`
下限是 `0.2.0-0`，旧版宿主不会加载本插件。App 经 dsh-pocket 代理访问这些路由时，
也要带宿主的会话 Cookie。`test/route-admission.test.js` 覆盖了 peer 放行、peer 缺席
回退与两者都缺三条路径。

模型弹层每次打开、每次搜索都是整块重建，行节点全是新的，因此用
`MutationObserver` 观察 body，只对「新增节点里含模型行」的变化补挂；「含模型行」
两套都认：`[data-dsh-claude-provider]` / `.dsh-claude-model-popover`（Claude 主题）
和 `[data-model-menu]` / `[data-provider-id]`（默认主题）。另有一分钟一次的定时
重扫，跟随夜间折扣、错峰折扣的窗口开合。

三处 DOM hack 的开关是统一的 `modelHacksActive()`（即 `modelRows().length > 0`），
不再只看 `claudeActive`；`clearThemeHacks()` 的清理选择器同时覆盖两套名字节点。

## 模型列表的服务商积分

模型弹层按服务商分组，分组标题是「名称 —— 分割线」。在这条
`.dsh-claude-model-rule` 的末尾（分割线右侧）挂一颗 `span.dcc-gcredits`，显示这家
服务商账号池的积分合计。

- provider id 从组内首个模型行反查，不额外改主题：Claude 主题取行元素的
  `data-dsh-claude-provider`，默认主题取组内首个 `[data-provider-id]`。分组头在
  Claude 主题是 `.dsh-claude-model-rule`，在默认主题是 `section[data-menu-group] >
  [data-menu-group-heading]`；后者由 MenuGroup 原语渲染，自带 display/padding，
  基础样式里用 `display:flex!important` + 徽标 `margin-left:auto!important`
  盖过原语样式，才能把数字推到右侧。
- 直连渠道（workbuddy / trae / qoder，含各自的 `-global`）取 `SOURCES` 里同
  channel、regionLabel 匹配且 `ok` 的 block；豆包取 `key === 'doubao'` 的分组
  （`available` 即积分）；our-free-model 的渠道取 `ofm:<id>` 分组。没有积分
  来源的 provider（deepseek-account / siliconflow / dsh-opencode-go /
  dsh-opencode-free / our-free-model）不画。
- 数字是账号池合计（与面板分组头同口径）。多账号时 `title` 逐条列出
  「✓ 当前账号 数字」，并附临期合计 —— 否则「合计 5,558」和状态栏
  「当前账号 2,007」会看起来对不上。
- 徽标 `order:1` 排在 `.dsh-claude-model-rule:after` 之后；不能用
  `margin-left:auto`，`::after` 的 `flex:1` 会先吃掉剩余空间。
- 颜色取主题的 `--dsw-alias-brand-primary`（与链接、选中态同一支强调色）；
  只有真 0 的徽标降级成 label-tertiary，避免「用完了」也抢眼。
- 每次 model tags 的 rAF 重扫、60s 定时、store 订阅都会重涂；按
  `data-provider` + 数值做幂等，同值只改 `title`，不重插节点。
- 只有「每个账号的余额都读到了」才画：`/usage` 的快照超过有效期后，连接器会把
  `pool.accounts[].credits` 拿掉（workbuddy 还把这块挪到了 `/account-credits`）。
  这时合计会算出 0，但那是「没读到」——画成「积分 0」就是假消息，所以整组不画。
  真 0（zcode）照常显示。
- 读到 null 时会向 `/plugins/<entry>/account-credits?region=…` 补一次：只在需要时
  发、结果压 10 分钟（与快照有效期同长），失败就沿用上一次的值。它和 `/usage`
  一样按账号名回填，trae 的余额字段是 `generalAvailable`。
- **配对按 `accountId`，账号名只作回退。** `/usage` 的行给 `accountId`，
  `/account-credits` 的行给 `id`，两边是同一个值；账号名可能为空、也可能重名，
  拿名字配对会把 A 的临期挂到 B 头上。名字只在老版本连接器没有 id 时才用。
- **兼容没有 `/account-credits` 的老连接器**：那条路由 404 不是错误，只是
  「这一路没有」。此时退到 `/usage` 顶层的 `credits`（`total` + `expiringSoon`），
  但**只填给 `accountId` 等于顶层 `accountId` 的那个账号** —— 顶层数字是当前
  选用账号的账单答案，不是整池合计，摊给别的账号就是编数字。没有 `accountId`
  可对时一个都不填（猜错比不显示更糟）。
- **这一路也是临期积分的唯一来源。** workbuddy 的 `/usage` 里
  `pool.accounts[]` 只有 `accountId / accountName / current / member`，
  既没有 `credits` 也没有 `expiringSoon` —— 后者只在池子对账那次实测里算，
  池子未启用时整块都不出现。所以 `fillKnownCredits()` 判「缺」的条件是
  `credits === null **或** expiringSoon === null`，回填时两个字段各自补、
  已有的值不覆盖（两个路由的读数可能差一次刷新）。
- 「没读到」和「真 0」必须分开：`buildGroups()` 给每个分组和总计各记一个
  `hasExpiring`，只有真读到数字才置真。账号行照旧画 `—`（`fmt(null)`），
  分组合计、总计、手机收起态、槽位迷你卡在 `hasExpiring` 为假时一律留空或
  画 `—`，绝不画 0 —— 写成 0 会让人以为「确实没有积分要过期」。
  发布给 dsh-pocket 的 `__DCC_CREDITS__` 同样处理：`totals` 里直接不带
  `expiringSoon` 这个键，逐账号 `expiringSoon` 给 `null`。
- 手动刷新传 `force=true` 一路透到 `readAccountCredits()`，连这 10 分钟缓存也
  一起绕过；自动轮询仍吃缓存，不会把上游账号读满。回归用例：
  `test/account-credits-sync.test.js`。

## 限流 / 排队

三个连接器的 `usage` 响应里都带 `pool.accounts[].probe`，这是上游对「这个账号现在
还能不能用」的实测结论，面板直接读它，不自己猜：

| 字段 | 含义 |
| --- | --- |
| `probe.outcome` | `ok` / `rate-limited` / `model-busy` / `queued` / `out-of-credit` / `credential-rejected` / `unavailable` … |
| `probe.modelId` | 探测用的是哪台模型（决定模型行挂不挂胶囊） |
| `probe.retryAtMs` | 上游给的恢复时间；没有时按池子的兜底冷却估 |
| `probe.queue` | 排队时的 `{queueCount, queueType}` |
| `probe.message` | 上游原文信封，人话在 `"msg"` 字段里 |
| `excludedBy` | 池子自己的排除结论，`probe` 被裁剪时兜底 |
| `busyLevels` | workbuddy 按模型报的拥堵档位（`idle/normal/busy/congested/unavailable/unknown`） |

账号行：`rate-limited` 记「限流」、`model-busy` 记「拥堵」、`queued` 记「排队」、
`out-of-credit` 记「耗尽」，后面跟恢复倒计时（`17h31` / `59m` / `3d`）。徽标
**单独占一段**、缩进对齐账号名 —— 面板只有 ~250px 宽，塞在名字后面会把账号名挤成
「叶.」。`retryAtMs` 已经过去的不再显示：冷却结束了还挂着「限流」只会误导。

展开态渠道分组头挂 `n 限流`、总计行挂 `n 限流`（按账号逐个算，细节都在下面列着）；
收起态改成报两个数：绿色 `可用N`（还能用的会员账号数，`members - limitedMembers`）
和橙色 `限X`（这组里最快解限时间）。两个同时画，因为「还有没有得用」和
「什么时候恢复」是两个独立问题。

限流口径只对**有免费模型的渠道**成立：`rate-limited` / `model-busy` / `queued`
都是免费额度用超才有的结论，Trae 国内版全是按次计费的付费模型，拿它的账号算
「可用/限流」只是空会诊（`sourceHasFreeModel` 用 `models[].rate === 0` 判断）。
账号级硬结论（`out-of-credit` / `credential-rejected` / `account-restricted`）
不受这条限制——那种情况连付费模型也调不动。非会员账号（`member === false`）
本来就不参与服务，也不计入 `members`。

模型列表：只在这台模型**真的用不了**时才挂胶囊。判据是「所有探测过这台模型的会员
账号都在限流」（`tested > 0 && limited === tested`），胶囊带最早恢复时间，`title`
写明「这台模型上 N 个账号都被限流，最早 … 恢复」。没有探测数据时退回归结
`busyLevels` 的拥堵档位，`unknown` 不画 —— 每行都挂一颗橙胶囊会把真正的问题淹掉。

探测里的 `out-of-credit` 常常没有 `modelId`（trae 国际版是 SOLO 配额整体耗尽），
无法归因到具体模型，只在账号行列出来。

## 收起态只看临期

收起态只留最紧凑的内容：桌面只列「有临期积分」或「有账号被限流」的渠道
（没有表头，每行一颗结论徽标：

- 绿色 `可用1`：还能用的会员账号数；`可用0` 不画（橙色 `限` 已经把
  「这条渠道没人接活」说完了，再写个 0 只是噪声）；
- 橙色 `限16h`：这组里**最快解限时间**（最早解除的那个账号，只给到小时级；
  没有恢复时间的只写 `限`）。两个徽标同时出现——「还有没有得用」和
  「什么时候恢复」是两个独立的问题；
- 渠道既没有免费模型、账号也没被判死（例如 Trae 国内版全是付费模型）→ 不挂徽标，
  限流是免费额度用超才有的结论，拿到付费渠道上算「未限流」只是空会诊，
  只有账号级硬结论（配额耗尽、凭据被拒）才越过这条。

），手机只留一行「临期 N（+ 限N）」
（全部渠道合计）；两端都**藏掉整个标题栏**（「积分总览」标题、设置、刷新、
展开按钮都不显示），**整块面板点一下即可展开**。不想看时点面板外的任意空白处
会自动收起。

收起态存在的意义是「一眼看出哪家要处理了」：「现在用不了」比「即将过期」更急，
所以两种渠道都留下；其余渠道、表头、按钮堆进来只会把真正要处理的那几行挤下去。
一行都没有时显示「没有临期积分」。展开态仍然是全部渠道 + 完整表头 + 标题栏，
不受影响。

## 面板归属与幽灵实例

同一个页面可能同时活着一份旧插件实例：claude-style 的开关、热重载都会让同一份
`client.js` 再 apply 一次。面板归属记在 `window.__dshConnectCreditsPanelOwner`，
值是 `BUILD:随机后缀`；只有值等于自己的 `INSTANCE_ID` 才算持有者。

旧做法是「非持有者把自己 `display:none`」。问题出在旧实例被销毁时只留下归属
字符串、节点已经不在 DOM：幸存实例认定自己不是持有者，把唯一的面板藏掉；之后
即使它拿到了归属，也没有任何路径把 inline `display:none` 清回来。

现在的规则：

- `hideForeignPanels()` 先找页面上**别的** `.dcc-panel` 节点。一个都没有 → 归属
  是幽灵，无条件接管（`takeOwnership()`），并把面板的 `display` 清掉；
- 有别的节点 → 照旧让位：只藏自己，不动对方；
- 持有者定位时清理自己面板的内联 `display`；宽侧栏的槽位独占由
  `data-dcc-slot-only` 控制，不会随归属清理被取消；
- `mountPanel()` 挂载后清 `display`；卸载时 `releaseOwnership()` 只删除自己的
  归属，不覆盖下一份实例。

失效表现：宿主若不允许在 `window` 上挂属性（只读页），降级为「不争抢」，多个
实例可能同时画。`test/panel-owner.test.js` 钉住接管、让位、恢复与释放四条分支。

## 页脚槽位被主题接管时的收起态

claude-style 0.22.x 的页脚接管会把 `sidebar.footer.action` 里的内容镜像进账号
浮层（`body[data-dsh-claude-footer-takeover=true]`），原地槽位变成 0×0。旧逻辑
「桌面 + 非窄轨就 `display:none`」会认定槽位卡还在，于是侧栏里没有任何积分
面板，只剩头像菜单里那份克隆。

判据是**槽位卡实测矩形**，不是「槽位节点存在」：

- 只认 `[data-slot="sidebar.footer.action"] .dcc-slot-mini`；账号浮层里的克隆
  不在此作用域，浮动兜底自己也不叫这个类；
- 宽 < 40 或高 < 16、`display:none`、`visibility:hidden` 都算不可见；
- 默认主题宽侧栏收起时，槽位卡可见就用 `data-dcc-slot-only="true"` 隐藏浮动
  面板；连续定位不会露出只剩边框的空壳（GitHub #1）。展开、槽位失去占位或改用
  手机/窄轨布局时，重画会清掉标记；
- 不可见时面板保留，打 `data-dcc-fallback="slot"`，内容复用 `buildMiniCard()`；
  面板自身去掉边框/底色/内边距，`.dcc-mini-card` 补一张不透明底卡，避免半透明
  行压在会话标题上；
- 桌面不再用 fixed 浮层：面板直接插进 `[data-dsh-claude-part~="foot-area"]`，
  排在 `settings-area` 之前。footArea 是 flex column，页脚因此长高、会话列表
  相应变短，面板不压任何会话行。主题会给非浮层子节点写
  `data-dsh-claude-footer-hidden` + `display:none!important`，所以嵌入时用内联
  `display:block!important` 压住，并在退出接管时清掉；
- 展开态高度上限按**侧栏实际高度**的 80% 内联封顶（至少 200px），不再沿用浮层
  的 `80vh` / `55vh` 视口比例 —— 嵌进页脚后它占的是侧栏，按视口算会把会话挤没；
- 面板内的滚轮事件按 `deltaY` 自己推 `scrollTop`（行/页单位换算成像素），到顶/到底
  时不再 `preventDefault`，把滚动交还外层。嵌入 flex 页脚后浏览器默认滚动判定会
  只吃几像素，不能依赖它；
- 只有在拿不到 footArea（主题改结构）时才退回 fixed 浮层：锚点优先取 footArea
  顶沿，没有就退回头像行；
- `positionPanel()` 每轮比较槽位可见性，翻转时立刻重画；只靠 resize/轮询会让
  面板多消失一会儿。

失效表现：主题改掉 `data-slot` / `data-dsh-claude-part` /
`data-dsh-claude-footer-takeover` 名字时，兜底可能提前或延后出现；
`test/panel-fallback.test.js` 钉住矩形判据、兜底分支、锚点与不透明底卡。

### 账号浮层里的重复积分块

claude-style 的页脚接管把整块 foot-area 嵌进账号浮层。插件自己已经把完整面板
嵌进 foot-area，槽位卡再显示就是用户看到的第二份积分块（截图里「下面还压了
一份」）。两个措施缺一不可：

- `.dcc-slot-mini` 打 `data-dsh-claude-footer-overlay`，主题的镜像 walker
  跳过带此标记的节点，不把它克隆进账号菜单；
- 但主题的 `rk()` 对 overlay 节点会主动清掉 `data-dsh-claude-footer-hidden`，
  槽位卡自己会显示出来。所以接管期必须用 CSS
  `body[data-dsh-claude-style][data-dsh-claude-footer-takeover="true"] [data-dsh-claude-part~="foot-area"] [data-slot="sidebar.footer.action"] .dcc-slot-mini[data-dsh-claude-footer-overlay]{display:none!important}`
  强制隐藏槽位卡（选择器要带 `data-dsh-claude-style` + `foot-area` 祖先才有
  足够权重压住主题的 overlay 规则），默认主题不受影响。

注意 `positionPanel()` 的 `slotCardVisible()` 会把这份隐藏的槽位卡判为不可见，
正是想要的：收起态交给嵌入面板，不再依赖槽位卡。打开账号菜单后只剩
`设置⌘, / 意见反馈 / 退出登录`，不再多一份积分行。

### 齿轮点设置按钮弹出会话菜单

`openCreditsSettings()` 的兜底曾把账号入口词表写成 `labelsFor([...])`，
而 `labelsFor()` 总在列表开头插入 `t('host.settings')="设置"`。当前会话标题
恰好叫「设置按钮与菜单重复问题」，它的行操作按钮 `aria-label="会话“…”的操作"`
于是被当成账号菜单点开，弹出的是会话右键菜单（用户实测）。修法：

- 账号词表独立成 `accountLabels()`，不再复用 `labelsFor()`；
- 两轮按钮扫描都先过 `isSessionAction()`：带 `data-context-menu-trigger`
  或 aria/title 以「会话 / session / conversation」开头、以「的操作」结尾的
  一律跳过；
- 快捷键兜底按 UA 区分：桌面 `⌘,`（不带 altKey），Web `⌥⌘,`。

`test/feature-toggles.test.js` 钉住这两处词表/排除规则与桌面快捷键。

## our-free-model 渠道的积分口径

14 个第三方渠道走浏览器侧 connection RPC（`provider.status` 找有账号的渠道，
再逐家 `credits.balances`）。`credits.balances` 返回的 `balance` 是一个对象
`{total, packages[], expiredTotal}`，**不是数字** —— 直接按数字解析会得到 null，
面板上就全成了 0。取值规则：

- 积分 = `balance.total`；缺字段时退回 `packages[].remaining` 求和；纯数字
  （老版本形状）直接当积分。
- 临期 = 逐账号字段优先；ofm 只给 packages，就按「`active` 不为 false、有
  `expiredTime`、解析出的时间在未来 7 天内、`remaining > 0`」的包求和。
  没有过期时间的永久积分不计入临期。

## 页脚两个胶囊去外框

输入框下方「标准」（宿主 genui 的 GenUI 提示词）与「完全权限」（访问模式）
原本带底色和描边，和输入区其它控件抢视觉重量。插件用 slot 属性定位
（`[data-slot="conversation.input.left"] button`、
`[data-slot="conversation.input.permission"] button`，宿主的类名是哈希过的，
不能直接写类名），统一压成基础文字样式：无底色、无描边、无内阴影，悬停、聚焦、选中、展开态
也不变色。用 `!important` 压过主题与宿主各自的规则（genui 会在
`:focus-visible` / `[data-active]`、主题会在 `[data-open=true]` 上重新加底色，
这些状态都要列进选择器）。

另外 `dsh-armory` 的「技能 / MCP / 专家」快捷按钮（`.dsh-mcp-quick-trigger`）
自带品牌色底，也一并去底、文字色改成 `var(--dsw-alias-label-primary)`；并把整块
`.dsh-mcp-quick` 从输入区右侧槽位搬到左槽位最前面，排在 GenUI「标准」提示词
按钮之前。搬迁只移动节点、不克隆（快捷菜单是它的子节点，坐标按 trigger 实测），
并用 `MutationObserver` 在 React 重渲染后归位。

## 手机端输入区工具条按需出现

手机上输入框下面那行常驻会白白吃掉一条高度，键盘一弹更挤。窄屏
（`max-width: 767px`，与插件自己的 `isMobileLayout()` 同一个断点）下只收**左半边**
（`+` / 「标准」/「完全权限」）——它只有准备输入时才用得上：

```css
[data-composer-card="true"]:not(:focus-within) > [class$="_row"] > :first-child {
  display: none !important
}
```

右半边（模型 / 发送）始终显示：窄屏折行后它落在右边，是「当前用什么在答、
发不发得出去」，随时要看。

顺手把这一行下面的留白也收掉（原先行底 6px + 输入区底 4px，收起后只剩两颗小
控件，空得明显）：

```css
[data-composer-card="true"] > [class$="_row"] { padding-bottom: 1px !important; row-gap: 6px !important }
```

认这一行的办法与 `dsh-pocket/client/mobile/mobile.css.ts` 一致 —— composer 卡片
`[data-composer-card="true"]` 的直接子元素里唯一一个 `*_row`（宿主的 module 类名是
`JZLxKW_row` 这种哈希名，只能按后缀认）。焦点靠 `:focus-within`：卡片里任何元素
被聚焦都算，包括 `contenteditable` 的编辑区。菜单/弹层是 portal 出去的，不受影响。

## 手机端隐藏输入 / 输出词数

会话统计条（`dsh-claude-style` 画的 `.dsh-claude-inline-stats`）在窄屏会折行，
折行后最占地方的就是中间那两个 `↑ 292,329,853 tok` / `↓ 1,322,254 tok`。手机上
把这两段收掉，只留轮/步、tok/s、费用、总词数与缓存命中率、上下文环：

```css
@media (max-width:767px){
  .dsh-claude-inline-stats > .dsh-claude-inline-seg:nth-child(3),
  .dsh-claude-inline-stats > .dsh-claude-inline-seg:nth-child(4) { display: none !important }
}
```

段是主题自己搭的，DOM 顺序固定 —— 轮/步、tok/s、↑输入、↓输出、费用、总词数、
缓存命中，所以按 `nth-child(3)`/`(4)` 认，不依赖主题的哈希类名。主题的
`data-dsh-claude-footer-detail=directions` 只改视觉 `order`，不改 DOM 顺序，选择器
仍然对得上。别的主题没有这段 DOM，规则不会误伤。

## 手机端把消息之间的间距压成 0

手机上同一条会话里，相邻条目之间有**两层**独立的竖直间距，只压一层看不出效果：

1. 宿主用 `--dsh-chat-flow-gap` 控制同一列相邻条目的间距，按类型分档：没设时
   回退 `4px`、运行中 `12px`、跨消息 `16px`、用户插话前后 `44px`；
2. 消息卡片内部（`_content` 里那一串流式条目）每行自带 `margin-top: 4px`，**不吃**
   上面那个变量 —— 所以只改变量时宿主那层已经归零，卡片内部仍是 4px 一档。

两条都压平：

```css
[data-mobile-nav="frame"] [data-slot="conversation.chat.flow"] > * { --dsh-chat-flow-gap: 0px !important }
[data-mobile-nav="frame"] [data-slot="conversation.chat.flow"] [data-chat-flow-kind] { margin-top: 0 !important }
```

第二条用宿主给的 `data-chat-flow-kind` 属性选中，而不是那串 `tnXGgG_flowItem`
哈希类名：属性是宿主稳定接口，主题升级换哈希时不会跟着失效（这也是本仓库
`dsh-pocket/client/mobile/mobile.css.ts` 那边的取舍，见 docs/开发/移动端样式钩子.md）。

作用域用 `[data-mobile-nav="frame"]` 限定在 dsh-pocket 的移动框架内，桌面布局不受影响。
剩下会被量到的间距只有「展开的思考/工具组」标题与内容之间的 `8px`（`.…_expandedBody`
自带），那是有意义的层级间隔，保留。

另外顺手收掉首屏/空白会话的「打开目录」圆钮（`[data-mobile-nav="fab"]`）——手机底栏
已经有菜单键，这颗圆钮悬在左上角压着状态栏和首屏文案。

## 手机端会话头图标行贴顶

会话头那排图标（侧栏/分支/刷新/列表/⋯）在手机上原本自带 `padding-top: 6px`。原生壳
的顶栏已经贴在状态栏下面，这 6px 就白送成一条空隙；用户希望图标行再往上贴一点，
所以用一条规则同时去掉上 padding、并再上移 7px：

```css
body [data-mobile-nav="frame"] [data-phase] header { padding: 0 10px 0 !important; margin-top: -7px !important }
```

选择器用 `[data-phase]` 与 header 搭配（会话头是带 `data-phase` 的 `header`），避开主题
的哈希类名；作用域仍用 `[data-mobile-nav="frame"]` 限定在手机框架，桌面不受影响。前面
的 `body` 用来提高特异性：`dsh-mobile-nav` 插件有一条同等特异度的
`padding: 6px 10px 0 !important`，不加 `body` 时它按注入顺序会盖掉本规则；用 padding
简写（而非只写 `padding-top`）是为了在覆盖上 padding 的同时保住左右 10px。

## 收掉大肥鱼军械库的悬浮圆钮

`dsh-armory` 会把一颗 50px 的 `.dsh-mcp-fab` 固定在右下角（`right/bottom: 22px`，
`z-index: 190`）。它压住输入区右下角的发送键与模型行，桌面上也一样碍事，所以本插件
在 apply 时注入一段样式把它收掉：

```
.dsh-mcp-fab{display:none!important}
```

两个必须写在这里的理由：

- armory 的入口档位只存在它自己的 localStorage（`dsh-armory/entry`，值域
  `both|panel|panelSidebar|fab|sidebar|all`），Host 侧没有配置项、也没有 RPC 可读，
  用样式侧收是唯一不依赖它内部实现的办法（`position: fixed` 的定位由它自己的内联
  `inset` 决定，改 `display` 是唯一稳的落点）。
- 只有 `fab` 档例外：那一档面板不可见、圆钮是唯一入口，藏掉等于把 armory 关死。
  所以注入前读一次档位，`fab` 时注入空串；同页的 `storage` 事件会让它重算
  （在 armory 设置里改档位后刷新页面生效，不为此加轮询）。

不改 armory 的 `.dsh-mcp-quick`（输入区工具栏里的那个小按钮）：它和圆钮是两套入口，
收掉它会让「技能 / MCP / 专家」在日常使用里彻底没有可见入口。

## 会话图片条（输入框上方左侧）

当前会话产出的图（贴的截图、工具跑的截图、生成图）会以一排 40px 缩略图并排显示在
输入框上方、靠左；右边留给主题的动画小人。没有图时整条不占位。
点缩略图在页面内放大（不跳新窗口），多张时可左右翻。

取图口径照 `dsh-mobile-plugin`：**会话事件里的图片块只带引用，不带字节**。

- 清单：`ctx.get('sessions').binding(sessionId).eventSource.getSnapshot().entries`，
  倒着扫（最新在前），只认两种块 —— `{type:'image', attachment}` 与
  `{type:'file', attachment:{mediaType:'image/*'}}`；别处出现的 `attachment`
  （工具入参里的附件等）不算正文图，跳过。按 `attachmentId` 去重，上限 30 张。
- 扫描预算分两级：每条事件 4000 次访问、整次重扫 40000 次。只给一个全局预算时，
  靠前几条大消息就能吃光额度，窗口里的图会漏（实测 960 条窗口 8 张图只出 2 张）。
- 会话 id：`ctx.get('uiSession').current.value.key`。宿主构建里**没有** `data-session-id`
  属性，别指望 DOM 兜底。
- 字节：`ctx.get('uiConversation').imageUrl(sessionId, attachment)` —— 它内部就是
  `session.readAttachment` → 宿主 `session.attachment`，拿到字节后按 `attachmentId`
  缓存 blob URL（同一张只向宿主要一次）。旧宿主没有 `imageUrl` 时退回自己调
  `session.readAttachment` 拼 blobs。
- 落点：浮层，不是卡片里的行。条子是 `position:absolute; bottom:100%`，宿主是
  **`composerStack`**（`[data-dsh-claude-crab-anchor="stack"]`，退化时向上找
  `[class$="_composerStack"]`），作为它的第一个子节点，视觉上落在卡片上沿之外那条横带里。
  这么放是因为那条横带本来只有右侧 104px 被吉祥物（claude-style 的像素蟹，
  `position:absolute;right:0;bottom:100%`）占着，左边一大片是空的；条子 `right:112px`
  让出蟹的宽度，正好和它并排。
- **必须和蟹同一宿主**：曾经把条子挂在 `[data-composer-card="true"]` 里，结果
  `bottom:100%` 只到卡片顶边，条子横向跨进卡片顶部的任务行/附件区 —— 真机上看起来
  就是「图片压住任务列表」。挂 `composerStack` 才和蟹一样，底边落在 stack 顶
  （实测两者底边只差 1px），任务行在卡片内部、碰不到条子。
- **无主题时进固定 slot**：上面「和蟹同一宿主」只在 `dsh-claude-style` 启用时成立；claude 那条线完全不动。
   默认主题没有蟹：图条挂进宿主的固定槽位 `[data-slot="conversation.input.dock"]`
   （`conversation.input.dock`，也就是目标条 / 进度条同一列），作为第一个子节点排在
   目标条**上方**，样式标记 `data-dcc-strip-layout="dock"`：正常 flex 流、不浮出、
   不抬升、不给宿主加 `relative`。之前挂 `.timeline-dock`（进度条容器）里会夹在
   「进度条」和「输入工具条」中间，看着像图标列被挤歪；改到 slot 后位置由宿主统一排。
   实测顺序：图条 top=551 → 目标条 599 → 进度条 641 → 输入框 683。
    左右对齐：`ensureStrip` 每轮按目标条 / 进度条卡片（`.timeline-dock, [data-goal-bar],
    .timeline-dock-bar`）的实测 rect 写 `--dcc-dock-left/right`，dock 变体用
    `margin:0 var(--dcc-dock-right,0px) 0 var(--dcc-dock-left,0px)` 夹进同一列 ——
    slot 容器自身是全宽，不夹的话图条会铺到左右屏幕边、和目标条对不齐。
    右侧抽屉（设计台）开合只改列宽，不改窗口尺寸、不改会话 revision、不删节点，
    `resize` / `MutationObserver` 都碰不到；偏移是写死的 px，不重算就留在旧位置。
    所以 `mountSessionImages` 用 `ResizeObserver` 盯 `document.documentElement` 与
    目标条 / 进度条锚点，宽度一变就 `schedule()` 重算对齐；卸载时断开 observer。
    对齐基准也有坑：slot 容器是 `display:contents`（`getBoundingClientRect()` 全 0），
    不能拿它的 left 当基准 —— 那等于把锚点的绝对 left（实测 312px）写进 margin，
    图条会被推到最右、缩成一小条。`alignDockStrip(node)` 改成用图条自身 rect 与
    锚点 rect 的增量自校正（差多少补多少、已有偏移算在 rect 里，天然收敛），
    且在 `display:flex` 之后调用，保证 rect 有效。
   老宿主没有这个 `data-slot` 钩子时退回 `.timeline-dock` 并沿用 `card` 变体。
    最终方案更直接：图条不再挂全宽的 slot 容器，而是挂到目标条 / 进度条的外层
    `[data-slot-item]`（它们的 `parentElement`），作为兄弟节点排在前面 —— 共用
    同一个宿主节点，左右天然对齐，无需任何 px 偏移，抽屉开合整列一起移动。
    `alignDockStrip()` 只负责清掉旧算法写下的 `--dcc-dock-left/right`。
    实测红线场景：图条从 x=144 起、目标条从 x=176 起，增量自校正一轮后图条
    左沿=176 与目标条一致；右侧抽屉打开整列左移 320px 后再校正，两者仍同为
    x=32，完全跟随。
    最终要求是与会话区**同宽、左右都不超出**：每轮先清掉上次的 margin，读图条
    自然宽度（占满 slot 全宽 993），再按目标条 rect（929）算左右各收 32px，
    一轮到位、不累积。实测对齐后图条 176..1105，与目标条完全同宽同位置。
    更稳的基准：slot 是 display:contents（rect 全 0），图条自身 rect 又受上次
    margin 影响，一轮校正可能不到位。改为从 slot 向上找第一个有宽度的祖先
    （composerStack，实测 993px），用「会话区 left - 容器 left」直接算绝对
    margin，每轮覆盖写、不累加。实测图条 176..1105 与目标条同宽，抽屉打开后
    整列左移到 32..961 仍完全跟随。
- **横向对齐卡片内沿**：宿主 `composerStack` 比 card 左右各宽一圈
  （`--dsh-composer-side-clearance`，实测 16px）。裸用 `left:0` 会让条子左端跑到卡片
  左沿之外、缩略图被屏幕边裁掉（真机实测过）。所以 `ensureStrip` 每轮用实测 rect 写
  `--dcc-strip-left` / `--dcc-strip-right`，CSS 用 `left:var(--dcc-strip-left,0px)` /
  `right:calc(var(--dcc-strip-right,0px) + 112px)`（手机 96px）把条子夹回卡片内沿；
  宿主退化成 card 时两值都是 0，等价于老写法。
- **别压住底下的会话列表**：条子整条是 `pointer-events:none`，只有缩略图
  `pointer-events:auto`。照蟹（claude-style mascot，`position:absolute;bottom:100%`
  但 `pointer-events:none`）的做法 —— 蟹站在列表之上，手指从它那片横带划过，底下的
  列表照样能滚。条子若整条吃事件（默认 auto）又带 `overflow-x:auto`，真机 APP 里
  手指在卡片上方那条横带滑动就会被条子的横向滚动抢去，列表滚不动，看起来就是
  「图片压住列表」。缩略图单独恢复 auto，点开大图、横向翻页照旧；从缩略图上起手
  拖动仍能滚条子（pointer-events 只改命中测试，不改祖先滚动容器的滚动）。
- 任务清单挡路时要抬起来：`dsh-task-progress` 的清单是 `position:fixed` 贴右下角的
  浮层（`.dtp-overlay`，`bottom:96px;z-index:900`），手机上它和图条撞在同一高度，
  小样压着「任务 2 已完成…」那一行。所以每次重画都量一次：清单与图条**水平范围相交**
  且清单在卡片上沿之外时，把 `cardTop - overlayTop + 8` 作为抬升量写进
  `--dcc-strip-lift`，CSS 用 `transform:translateY(calc(-1 * var(...)))` 整体上移。
  用 transform 而不是改 `bottom`：不触发重排，还能跟 `.16s` 过渡。三条约束——
  能左右并排就不抬（桌面图条靠左、清单靠右）、抬升量夹在「不超出视图顶部」以内
  （抬出屏幕等于把图条弄丢）、值没变就不写（1.5s 一次的 tick 不该白折腾样式）。
  清单高度随时在变（折叠成胶囊 / 展开成卡片），所以不缓存它的位置，每次重画重量。
- 宿主重建 composer 后 1.5s 内自动挂回，事件窗口 revision 没变就不重扫。

为什么不自己开一条 HTTP 路由去取：插件路由虽不需要登录态，但会话字节要走宿主的
`session.attachment` 才拿得到；客户端服务本来就是同一条路，还自带缓存，不必自己拼鉴权。

### 看图层

点缩略图弹一层 `position:fixed` 的暗色遮罩（`.dcc-imgview`）显示原图，不是
`window.open` —— Electron 里新窗口没有插件样式、还会把焦点抢走，用户看到的就是
「点了没反应」。

- 关闭：点遮罩空白、点下方「关闭」、按 Esc。这里的「空白」既包括遮罩层自身，也包括
  铺满它的 stage 上图片周围的留白 —— stage 铺满整层，点空白永远命中 stage，所以
  `isBlankTarget()` 同时认 `layer` 和 `stage`，只判 `layer` 的老代码会让关闭失效
  （实测「点空白关不掉」）。图本身、按钮、小样都不误关；`.dcc-imgview` /
  `.dcc-imgview-stage` 光标保持 `zoom-out` 提示可关。
- 翻页：底部 `n / 总数`；贴图片两侧的 ‹ › 按钮（垂直居中）、键盘 ← →、触摸横向滑动
  （位移 ≥48px 且横向大于纵向才算翻页）。翻页按钮挂在 layer 上贴左右两边，操作行只留
  「插入 / 关闭」。滑完抬手浏览器会补一个 click，用 `viewerSwiped` 吃掉，否则一滑就把
  大图关了。
- 底部胶片条：整组图的小样排在遮罩底部，点哪张跳哪张，当前那张高亮并自动滚进
  可视区。只有一张图时不建条子。高亮依赖 `viewerThumbs` / `viewerStrip` 两个引用，
  赋值必须早于建小样 —— 异步补 `src` 的回调要靠位置找节点。
- 懒取图：没点过的缩略图不预取 URL，进到那一张时才向宿主要。
- 不许闪破图：所有 `<img>` 都默认 `opacity:0`，`load` 回来才挂 `data-ready="true"`
  现身。直接赋 `src` 的话，从赋值到解码完成之间浏览器会先画一帧破图（alt 文字 +
  图标），40px 小方块和深色遮罩上那一下都特别显眼。换地址统一走 `setImageSrc()`，
  它负责先摘掉 `data-ready`。加载失败就一直透明，不留破图方框。
- 右键：自己出「复制图片 / 下载图片」菜单（`.dcc-imgmenu`）。不用 Electron 默认菜单
  —— 大图是 `blob:` 地址，默认菜单里「复制图片」常是灰的。复制前非 PNG 先过 canvas
  转 PNG（剪贴板只稳定收 PNG）；下载用 `<a download>`。Esc 先收菜单，再按才关大图。
- 插入输入框：右下角按钮（坐在胶片条右端，不再压大图）把当前这张塞进 composer。
  不用实色背景突出，改用文字色强调：遮罩 `.dcc-imgview` 是固定深色
  （`rgba(0,0,0,.72)`，不随主题翻色），所以文字取全亮白 `#fff` + `font-weight:700`，
  和旁边降亮度的「关闭」（`rgba(255,255,255,.72)`）形成层级。这里**不要**用
  `--dsw-alias-brand-primary` 当文字色——它在浅色主题是深色，落在深色遮罩上会看不清；
  遮罩不随主题翻色，前景也必须跟主题无关。
  做法是**冒充一次用户拖放**：宿主在 `document` 上装了 `installDocumentDropEvents`，
  只要 `dataTransfer.types` 含 `"Files"` 就在 `onDrop` 里 `preventDefault()` 并把
  `dataTransfer.files` 交给 `intakeFiles(files, directories)`，后者做图片类型/大小
  校验后挂到当前草稿上。所以造 `DataTransfer` + `File`，往
  `[data-composer-card="true"]` 依次派发 `dragenter` / `dragover` / `drop`；没接住时
  退回 composer 里那个隐藏的 `<input type="file" multiple>`（赋值 `input.files` 再派发
  `change`），两条路都汇到同一个 `intakeFiles`。
  **成功判据不是 `preventDefault`**：宿主的 `onDrop` 无条件先 `preventDefault()`
  再进 `intakeFiles`，而 `intakeFiles` 第一行在 `locked || machineBusy || uploadDenied
  || subagent` 时直接 `return` —— 事件被接住、文件却没挂上。只看返回值会把这种
  「静默拒绝」报成成功，用户看到「已插入」而输入框空着。真正的判据只有一条：
  `composerAttachmentCount()`（数 `[class*="_imageItem"]`，宿主类名是哈希过的，
  `yTDIAG_imageItem` 这种按后缀匹配才稳）在 `waitForAttachmentGain()` 里涨没涨。
  事件被接住时**只等落地，不再补 file input**，否则同一张图会插两遍。
  地址走 `viewerSrcPromise(index, shownUrl)` 现取（返回 Promise），**且必须在
  `closeViewer()` 之前起**：`closeViewer` 会清空 `viewerItems` / `viewerSession`，
  `currentViewerName()` 之后只会返回空串；旧代码在那里同步取 `src`，大图还在解码时
  拿到空串，`if (!src) return;` 一退就是「点了没反应」。
  点完按钮先 `closeViewer()` 收起预览，再 `focusComposer()` 把光标送回输入框
  最后一个段落末尾 —— 这一下就是要接着写字。按钮自己 `mousedown` 时
  `preventDefault()`，免得它抢走焦点、收层后光标落到 `body` 上。
  **不要用「冒充粘贴」**：宿主没有在 `document` 挂 paste 监听，粘贴是 Lexical
  编辑器命令层（`registerCommand(keymap.paste)`）在处理，事件只有真落在编辑器内容区
  才会被消费，插件往 `document` 派发 `ClipboardEvent` 必然落空（这就是旧版在
  Windows 上「插入失败」的原因）。也不走 `shell.actions.addAttachments`：那是宿主
  内部对象，需要已分配的 attachment id，插件侧没有公开入口。
- 胶片条小样按原图形状显示：`.dcc-imgview-strip img` 是 `height:72px;width:auto`
  （手机 60px）+ `object-fit:contain`，不是裁成方块的 `object-fit:cover`；
  极窄的图 `min-width:34px` 免得细成一条点不中，超宽的 `max-width:168px` 免得一张
  占满整条。

## 面板表面跟随宿主，浮层靠阴影分层

积分面板（`.dcc-panel`）和设置窗口（关键词高亮弹层，`.dcc-settings`）在默认
主题下都用 DSH 原生菜单表面令牌 `--dsw-specific-menu` +
`--dsw-menu-backdrop-filter`，和宿主自己的弹出菜单同一套半透明填充与背景模糊。
原来两处都用 `--dsw-alias-bg-overlay` 做背景，是一块不透明的灰蓝板，明暗主题下
都和宿主底色脱节（用户连续反馈「太灰」「要接近 DSH 本体颜色」）。现在默认主题下
颜色与 DSH 本体一致；`dsh-claude-style` 启用时仍优先用它的 `--dsh-claude-card`。
输入框与按钮同样优先 `--dsh-claude-chip`，默认主题回落到 `--dsw-alias-bg-layer-1`。
两层浮层都加投影，避免模糊后的半透明背景和页面糊成一片。

拖动积分面板时不加深阴影：跟手感靠 `transform` 和 `touch-action:none`。

主按钮（`.dcc-btn[data-primary="true"]`，如设置窗口的「完成」）的前景必须和底色
成对取：底色 `--dsw-alias-button-primary-fill`、前景 `--dsw-alias-label-primary-foreground`。
曾写死 `color:#fff` 而底色取 `--dsw-alias-brand-primary`——暗色主题下该令牌是近白色
（`neutral-bluish-50`），白字白底就成了一个白块。凡是「自定义底色 + 固定前景」的
组合，都要用宿主成对令牌，不要假设底色一定是深色。

## 图标是鸡蛋主题

`icon.svg` 是 36×36 自包含矢量：一枚暖米色蛋壳（`#FBEBCB` 渐变）+ 一枚品牌橙
积分币（`#E08635`），对应插件「连接器积分」的定位。蛋形用路径而非矩形卡片，
和 pocket 的几何 P 不会混淆。

约束：只在 36×36 画幅内构图、不引外链字体与位图、硬币内圈用描边而非文字
（36px 下文字会糊成一团）。`test/plugin-icon.test.js` 钉住画幅、蛋形路径与品牌橙，
换配色或换造型时同步改那条用例。

## 模型名关键词高亮

面板标题栏的齿轮按钮打开设置窗口，可以配 4 组关键词（每组一个颜色、可单独
停用）。配置的权威副本在 Host：`$DSH_HOME/dsh-connect-credits/keywords.json`，
由 `GET/POST /plugins/dsh-connect-credits/keywords` 读写；localStorage
（键 `dsh-connect-credits:keywords`）降级为本机缓存与老配置的迁移源。

为什么不能只存 localStorage：`localStorage` 按 origin 隔离。桌面 App 是一个
origin，手机经 dsh-pocket 从局域网/公网地址进来是另一个 origin，两边各有一份
空的存储 —— 于是「电脑上配好关键词，手机上一条都不高亮」，而积分胶囊因为数据
来自 Host、在同一张页面上照常显示。把配置搬到 Host 之后，配一次、所有设备生效
（Get 一次即可；不做实时推送，别的设备刷新页面后拿到新配置）。

模型名**整条**命中任意关键词就整体上色（不是只给命中的那几个字上色），
同一条名字命中多组时**组号小的优先**——用户按组排过优先级，所以
`deepseek V4.1-Flash` 同时命中第 1 组 `V4.1` 和第 3 组 `flash` 时算第 1 组，
不会被更长的词抢走。早期版本按「最长词优先」，正是这里导致 V4.1 匹配不上。
着色只在 `.dsh-claude-model-name` 上打一个 `data-dcc-kw="1..4"` 属性、由 CSS 属性选择器
上色 —— 不改写文本节点，所以品牌图标（`svg`）不会被 innerHTML 吃掉，
反复重涂也不会把文字切碎。

改动关键词立刻生效，不用重开弹层；清空后颜色自动复原。写入是防抖 400ms 后
POST 给 Host，本机照旧先写 localStorage，所以 Host 不在/路由缺失时高亮仍然可用。
旧版本装机第一次打开时，如果 Host 还没有配置文件，会把本机那份推上去当权威副本。

## 功能开关与「积分总览」设置页

两个功能各有一个总开关，默认都开启，老用户升级后行为不变：

- **会话图片条**：控制输入框上方的会话产图条，关闭时立刻摘掉已挂的条子。
- **模型关键词高亮**：控制四组词表是否生效；关闭时清掉模型名上的 `data-dcc-kw`，四组词表作为子设置一并收起。

开关状态存本机 `localStorage`（键 `dsh-connect-credits:features`），跨标签页走 `storage` 事件同步。
面板齿轮打开 DSH 设置窗口的「积分总览」页签（`settings.section`），不再维护独立浮层窗口。
桥接方式：注册隐藏的 `settings.notice` 组件拿到宿主下发的 `openSettings(sectionId)`。该位置只显示一个组件，数值越小越优先。积分插件使用 `priority: 100`，让宿主账号提示（默认 0）优先显示。未拿到打开函数时，齿轮沿用设置按钮、账号菜单和快捷键的备用路径。
注意 client 模块返回对象的 `inject` 必须与 `package.json` 的 `dsh.client.inject` 一致，写 `[]` 会覆盖宿主声明，导致 `ctx.slots` 抛「without inject」。

设置页采用瑞士网格（编号分区 + 强对比标题）。00 概览含 dsh-pocket-app 引导条（图标 + 说明 + GitHub 链接）。
插件状态列出全部支持插件的中文名与英文 entry，OpenCode Go 用 `goQuota` 判定启用。
## 移动端拖拽位置

窄屏（`window.innerWidth < 768`）下面板不再是钉死在左下角，而是可以拖到顺手的位置：
按住标题栏拖动即可，松手记住，下次打开、刷新页面都回到原处。

- **标题栏是把手；收起成一行药丸后，整块药丸也是把手**。展开态正文要能上下滚账号
  列表，在那里 `preventDefault()` 会把滚动手势一起吃掉，所以展开态只有标题栏能拖。
  标题栏上的按钮（设置/刷新/收起）照常点击。
- **收起的药丸同时是「点一下展开」的热区**，所以要挡住拖拽的尾巴：拖动超过 3px 才算
  拖；松手后 400ms 内的 `click` 直接丢弃（浏览器会在 `pointerup` 后补一个 `click`，
  不挡就变成「一拖就展开」）。没拖动过的轻点照常展开。
- **位置存的是视口比例**（`{x, y}`，0–1），不是像素。换机型、转屏、改字号之后
  `innerWidth/innerHeight` 都会变，像素值会跑到屏幕外，比例不会。
  存储键 `dsh-connect-credits:position`。
- **夹取边界与拖拽算法必须一致**（都是 `innerWidth - width`、贴边不留白）。早期版本

## 多语言（15 种）

界面文案（设置页、积分面板、迷你卡、图片查看层、失败原因）全部收口在 `client.js`
里 `// >>> dcc-i18n-catalog` 与 `// <<< dcc-i18n-catalog` 之间的单源块：173 个 key、
15 种语言（zh / en / ja / ko / ru / hi / es / fr / ar / bn / pt / ur / id / de / tr）。
渲染代码只调 `t('key', {占位符})`，不再出现用户可见的中文硬编码。

语言**只跟随 DSH locale**，插件不保存独立偏好：

- `ctx.locale.register('credits', I18N)` 注册 15 份词典；DSH 自带 ja/es/fr/de/ru/pt，
  其余（ko/hi/ar/bn/ur/id/tr）在启动时用 `ctx.locale.addLanguage({ fallback: 'en' })` 补齐。
- 当前语言由 `ctx.locale.getLocale().active` 读取；未支持的语言（例如意大利语）回退中文，
  而不是英文——中文是母版，key 缺失时也回退中文。
- 语言切换订阅 `ctx.locale.subscribe`：面板、模型行胶囊、取数时固化的失败原因会重画/刷新；
  设置页自身用 `useState` + `subscribe` 跟随快照重渲染。

### 页头一键切换

设置页顶部（页头 3px 分割线之上的 `dcc-set-topbar`）是 15 个短标签，位置与
`dsh-pocket-plugin` 设置页一致。短标签来自 `I18N_SHORT`（中 / EN / 日 / 한 / RU / HI …），
`title` 与 `aria-label` 用 `I18N_LABELS` 的完整语言名；点击直接 `locale.setLocale(id)`，
不写插件自己的 localStorage。当前语言加 `data-active="true"` 与 `aria-pressed`。

### 长译文的版式护栏

面板只有 264px，德语/俄语/葡萄牙语/印地语明显更长，所以：

- 地域标签用短写 `region.cnShort` / `region.intlShort`（≤4 字符，完整名放 `title`），
  `.dcc-tag` 固定 `max-width:52px` + 省略号，账号名与积分列不会被挤走。
- 标题、列头、限流徽标都允许 `text-overflow:ellipsis`；页脚允许 `flex-wrap`。
- 设置页语言栏允许换行，不折叠成下拉；15 项在窄屏分两行也保持一次点击。
- 阿拉伯语/乌尔都语给面板挂 `dir="rtl"`；宿主本身没有 RTL 模式，所以只翻转插件自己的面板。

### 市场元数据与翻译流程

`locale/<lang>.json` 由 `npm run gen:locales` 从同一份单源生成，**禁手改**；
改文案只改 `client.js` 的单源块，再跑生成脚本。`node tools/gen-locales.mjs --check` 与
`test/i18n.test.js` 会拦住过期生成物。

新增 key：先在 zh 与 en 都补上，再补其余 13 种；`test/i18n.test.js` 会校验键集合与
占位符完全一致。新增语言：扩 `I18N_LOCALES` / `I18N_LABELS` / `I18N_SHORT`，补词典与
`README.<lang>.md`，再跑生成脚本；`test/i18n-source.test.js` 校验 README 15 份互链与
单源块唯一。
