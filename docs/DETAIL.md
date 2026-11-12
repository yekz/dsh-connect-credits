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

## 移除

在插件管理里禁用 `dsh-connect-credits` 即可；不影响三个连接器插件本身。
