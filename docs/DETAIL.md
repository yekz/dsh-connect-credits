# 连接器积分总览

在侧边栏底部挂一个积分胶囊，点开后按 **渠道 → 账号** 分组列出每个账号的
**积分** 与 **即将过期积分**。

## 数据来源

本插件不重做鉴权、不自己请求上游账号接口，只读取三个连接器插件已经暴露给
Web 半边的状态路由（Host 侧已缓存并计算好）：

| 渠道 | 路由 |
| --- | --- |
| WorkBuddy | `GET /plugins/dsh-connect-workbuddy/usage?region=cn|global` |
| Trae | `GET /plugins/dsh-connect-trae/usage?region=cn` |
| Qoder | `GET /plugins/dsh-connect-qoder/usage?region=cn|global` |

逐账号的权威字段是 `pool.accounts[]`：

- `accountName`：账号名
- `credits`：账号积分
- `expiringSoon`：即将过期积分
- `current`：是否为当前选中账号（面板里用实心圆点标出）

顶层 `credits` 只代表「当前选中账号」，因此账号清单以 `pool.accounts` 为准；
若某区域没有 `pool.accounts`，才回落到顶层 `credits.total`。

Trae 只有 `cn` 区域（`region=global` 返回 `unknown region`），所以不请求国际区。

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

补丁由 Host 半边自愈维护（`lib/theme-patch.js`）：插件启动时检查
`dsh-claude-style/lib/client.js` 里有没有注入片段，缺了就就地补、写日志；
主题被 `npm install` 或市场升级整目录换回原版后，下次启动自动补回来。
补丁前会留一份 `client.js.dcc-backup`（只在该文件不存在时写），写入走
临时文件 + 原子 rename。遇到认不出的主题版本（锚点找不到）时明确报错，
不做「看起来成功」的静默跳过。手工检查：

```sh
node lib/theme-patch.js --check   # patchable / patched / unrecognized
node lib/theme-patch.js           # 立刻修补
```

实时状态见 `GET /plugins/dsh-connect-credits/theme`。

模型弹层每次打开、每次搜索都是整块重建，行节点全是新的，因此用
`MutationObserver` 观察 body，只对「新增节点里含模型行」的变化补挂；另有一分钟
一次的定时重扫，跟随夜间折扣、错峰折扣的窗口开合。

## 模型名关键词高亮

面板标题栏的齿轮按钮打开设置窗口，可以配 4 组关键词（每组一个颜色、可单独
停用），存 localStorage（键 `dsh-connect-credits:keywords`）。

模型名**整条**命中任意关键词就整体上色（不是只给命中的那几个字上色），
同一条名字命中多组时取最长那个词所属的组，颜色不会来回跳。着色只在
`.dsh-claude-model-name` 上打一个 `data-dcc-kw="1..4"` 属性、由 CSS 属性选择器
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

## 诊断日志

Host 半边（`index.js`）挂了 `GET /plugins/dsh-connect-credits/state` 与
`POST /plugins/dsh-connect-credits/report` 两条路由，把 Web 半边上报的运行
状态写到 `~/.dsh/dsh-connect-credits.log`。这是排查期留下的临时通道，正常
使用不需要；确认插件稳定后可连同 `client.js` 里的 `report()` 调用一起删除。

## 移除

在插件管理里禁用 `dsh-connect-credits` 即可；不影响三个连接器插件本身。
