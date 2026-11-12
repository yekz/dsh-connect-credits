# 连接器积分总览

在侧边栏底部挂一个积分胶囊，点开后按 **渠道 → 账号** 分组列出每个账号的
**积分** 与 **即将过期积分**。

## 数据来源

本插件不重做鉴权、不自己请求上游账号接口，只读取三个连接器插件已经暴露给
Web 半边的状态路由（Host 侧已缓存并计算好）：

| 渠道 | 路由 |
| --- | --- |
| WorkBuddy | `GET /plugins/dsh-connect-workbuddy/usage?region=cn|global` |
| Trae | `GET /plugins/dsh-connect-trae/usage?region=cn|ai` |
| Qoder | `GET /plugins/dsh-connect-qoder/usage?region=cn|global` |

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

## 行为

- 侧边栏底部胶囊显示全部账号的积分合计；有临期积分时带一个橙色圆点。
- 窄轨道（56px）下只显示图标，宽布局下图标 + 数值。
- 点开面板：合计积分 / 合计临期，然后按渠道分组，每个账号一行（账号名、区域
  标签、积分、临期）。鼠标悬停可看完整账号名。
- 每 120 秒刷新一次，页面隐藏时跳过；面板打开时立即刷新，面板右上角可手动刷新。
- 面板开合状态记忆在 localStorage。
- 未启用的连接器、未登录的区域会被静默隐藏，不会显示成 0。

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

绑定靠行元素上的 `data-dsh-claude-provider` / `data-dsh-claude-model` 两个属性。
**这两个属性不属于原版主题**：在模型行构建函数 `L(x,y,P,H,N)` 里
`M.setAttribute("data-brand",…)` 之后补写这两个属性。

同一份补丁模块还改第二处：侧栏「进行中对话」左侧的呼吸圆点。主题把
`--dsh-claude-status-running` 写死成灰色 `#898781`，在深色底上几乎看不见；
改成引用 `--dsw-alias-brand-primary`（正是主题色：固定配色下是 Claude 橙 /
DeepSeek 蓝，自定义配色下是用户选的强调色）。这一处按 7 套配色各写死一次，
补丁按「全部替换」处理，主题改版增减配色时不会失配。

补丁由 Host 半边自愈维护（`lib/theme-patch.js`）：插件启动时逐项检查
`dsh-claude-style/lib/client.js` 里有没有注入片段，缺了就就地补、写日志；
主题被 `npm install` 或市场升级整目录换回原版后，下次启动自动补回来。
补丁前会留一份 `client.js.dcc-backup`（只在该文件不存在时写），写入走
临时文件 + 原子 rename。任一处认不出（锚点找不到、次数对不上）就整份放弃写入
并明确报错，不写半套补丁、也不做「看起来成功」的静默跳过。手工检查：

```sh
node lib/theme-patch.js --check   # patchable / patched / unrecognized
node lib/theme-patch.js           # 立刻修补
```

实时状态见 `GET /plugins/dsh-connect-credits/theme`（逐项列出每个补丁的
`patched` / `patchable` / `unrecognized`）。

模型弹层每次打开、每次搜索都是整块重建，行节点全是新的，因此用
`MutationObserver` 观察 body，只对「新增节点里含模型行」的变化补挂；另有一分钟
一次的定时重扫，跟随夜间折扣、错峰折扣的窗口开合。

## 收起态只看临期

收起态只留最紧凑的内容：桌面只列临期积分大于 0 的渠道（没有表头），手机
只留一行「临期 N」（全部渠道合计）；两端都**藏掉整个标题栏**（「积分总览」
标题、设置、刷新、展开按钮都不显示），**整块面板点一下即可展开**。
不想看时点面板外的任意空白处会自动收起。

收起态存在的意义是「一眼看出哪家要过期了」，把没有临期积分的渠道、表头、
按钮都堆进来只会把真正要处理的那几行挤下去。一行都没有时显示「没有临期积分」。
展开态仍然是全部渠道 + 完整表头 + 标题栏，不受影响。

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

## 模型名关键词高亮

面板标题栏的齿轮按钮打开设置窗口，可以配 4 组关键词（每组一个颜色、可单独
停用），存 localStorage（键 `dsh-connect-credits:keywords`）。

模型名**整条**命中任意关键词就整体上色（不是只给命中的那几个字上色），
同一条名字命中多组时**组号小的优先**——用户按组排过优先级，所以
`deepseek V4.1-Flash` 同时命中第 1 组 `V4.1` 和第 3 组 `flash` 时算第 1 组，
不会被更长的词抢走。早期版本按「最长词优先」，正是这里导致 V4.1 匹配不上。
着色只在 `.dsh-claude-model-name` 上打一个 `data-dcc-kw="1..4"` 属性、由 CSS 属性选择器
上色 —— 不改写文本节点，所以品牌图标（`svg`）不会被 innerHTML 吃掉，
反复重涂也不会把文字切碎。

改动关键词立刻生效，不用重开弹层；清空后颜色自动复原。设置在浏览器侧，
不落盘到磁盘。

## 移动端拖拽位置

窄屏（`window.innerWidth < 768`）下面板不再是钉死在左下角，而是可以拖到顺手的位置：
按住标题栏拖动即可，松手记住，下次打开、刷新页面都回到原处。

- **只有标题栏是把手**。正文要能上下滚账号列表，在那里 `preventDefault()` 会把滚动
  手势一起吃掉，所以正文拖动无效。标题栏上的按钮（设置/刷新/收起）照常点击。
- **位置存的是视口比例**（`{x, y}`，0–1），不是像素。换机型、转屏、改字号之后
  `innerWidth/innerHeight` 都会变，像素值会跑到屏幕外，比例不会。
  存储键 `dsh-connect-credits:position`。
- **夹取边界与拖拽算法必须一致**（都是 `innerWidth - width`、贴边不留白）。早期版本
  存位置时按留 8px 白边夹、拖拽时按贴边夹，两者差 8px，导致存下的位置换算回来后
  又被夹一次，面板自己往左跳几个像素。
- 面板每 3 秒重定位一次（跟随侧边栏变化）。拖动时有个 `dragging` 标志让定时器让位，
  否则手指和定时器会互相抢位置。
- 内容变化会改高度，所以每次渲染后重新夹一遍位置，避免面板下半截掉出屏幕。
- **双击标题栏复位**到默认左下角，并清掉存储。
- 桌面端不受影响：`isMobileLayout()` 为假时拖拽逻辑直接返回。

## 手机端隐藏侧边栏开关

窄屏（`max-width: 767px`，与 `isMobileLayout()` 的 `< 768` 对齐）下把顶栏那颗
「打开侧边栏」图标按钮藏掉：

```css
@media (max-width:767px){[data-sidebar-opener]{display:none!important}}
```

那颗按钮由宿主的 `@deepseek-ai/dsh-client-ui-sidebar` 注册进框架 `shell.leading`
座位（`HeaderLeadingControls`），只在侧边栏收起时挂载；窄屏下侧边栏本身是抽屉，
这颗入口压在标题左边只是抢空间。

定位用的是宿主给的语义属性 `[data-sidebar-opener]`，**不是**按图标反查：

- 同一个图标（`dsw-icon-panel-left-outline-regular`）在右侧栏还有两个按钮
  （`[data-sidebar-right-toggle]`、`[data-sidebar-right-expand]`），它们必须保留。
- 图标名是 `svg[data-icon]` 属性值而不是 class，图标本身也可能被换成别的名字。
- 侧边栏内部那个收起按钮是 `[data-sidebar-toggle]`，与这颗不是同一个元素，
  不需要额外排除。

## 状态查询

Host 半边（`index.js`）只挂了一条只读路由：

```
GET /plugins/dsh-connect-credits/theme
```

返回主题补丁在启动时的结果（`during`）与此刻的复检结果（`now.state`，
取值 `missing|unreadable|patched|patchable|unrecognized|error`）。用来确认
「促销标签 / 关键词高亮依赖的那两个行属性还在不在」，主题升级把它抹掉时
这里会立刻变成 `patchable`，下次启动自动重打。

排查期的 `POST .../report`、`GET .../state` 两条上报通道与
`~/.dsh/dsh-connect-credits.log` 日志文件已全部删除。

## 移除

在插件管理里禁用 `dsh-connect-credits` 即可；不影响三个连接器插件本身。
