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
| WorkBuddy | `id` | `creditMultiplier` | `promos[]` |
| Qoder | `key` | `creditMultiplier` | `promotion`（单条，非数组） |
| Trae | `id` | 无 | 无 |

`promos[]` 每条形如 `{badge:{label,labelEn,color,display}, hover:{textZh,textEn},
schedule:{timezone,validFrom,validUntil,daily[{start,end}],dailyUnusable}, discount,
priority, source}`。选定哪一条复刻连接器自己的语义：

- 按 `priority` 降序，同优先级 `source === "promotion"` 优先。
- 先取「确实在跑」的：有 `schedule` 且当前落在有效期与每日时段内。
- 没有在跑的，回落到常驻类（`badge.display !== "activeOnly"` 且未过有效期）——
  `Pro Only`、`订阅优先` 这种没有时段的规则走这一支。
- 时间判读一律按 `schedule.timezone`；`validUntil` 是开区间；跨午夜窗口按
  `start > end` 处理。时区读不懂就不画，绝不退回浏览器时区。
- 倍率为 0 且没有任何促销说明的模型兜底标「免费」。

渲染上不改写主题的任何节点，只在行元素的 `.dsh-claude-model-line` 末尾追加
一个 `<span class="dcc-mtag">`。类名刻意避开 `dsh-claude-*`：主题的 `sweep()`
只清理它自己认识的选择器，外来类名才不会被当成离群节点删掉。

绑定靠行元素上的 `data-dsh-claude-provider` / `data-dsh-claude-model` 两个属性。
**这两个属性不属于原版主题**，需要给 `dsh-claude-style/lib/client.js` 打补丁：
在模型行构建函数 `L(x,y,P,H,N)` 里 `M.setAttribute("data-brand",…)` 之后补写
这两个属性。补丁前请先备份（如 `client.js.bak-<时间戳>`）。

模型弹层每次打开、每次搜索都是整块重建，行节点全是新的，因此用
`MutationObserver` 观察 body，只对「新增节点里含模型行」的变化补挂；另有一分钟
一次的定时重扫，跟随夜间折扣、错峰折扣的窗口开合。

## 诊断日志

Host 半边（`index.js`）挂了 `GET /plugins/dsh-connect-credits/state` 与
`POST /plugins/dsh-connect-credits/report` 两条路由，把 Web 半边上报的运行
状态写到 `~/.dsh/dsh-connect-credits.log`。这是排查期留下的临时通道，正常
使用不需要；确认插件稳定后可连同 `client.js` 里的 `report()` 调用一起删除。

## 移除

在插件管理里禁用 `dsh-connect-credits` 即可；不影响三个连接器插件本身。
