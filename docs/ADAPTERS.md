# 接入其它连接器（写给 AI Agent 的指南）

本文件是给「别人家 AI Agent」看的操作手册：让另一个 Agent 在**不读完整仓库**的前提下，
把一个新的连接器插件接进积分总览，并提 MR 或 fork 自己发布。

> 一句话目标：新连接器的账号余额出现在侧栏积分面板，并在设置页「插件状态」里显示为已启用。

## 0. 先确认前提

- 目标连接器插件已经装在本机 profile 里（DSH「插件」页能看到它）。
- 它已经暴露一个**只读**的 HTTP 路由，返回账号与余额（大多数连接器是 `/plugins/<entry>/usage`
  或 `/status`）。用浏览器或 curl 打开该路由确认能返回 JSON。
- 不要在本仓新增登录逻辑、不要存凭据、不要新增免认证端点。

## 1. 需要改的文件（只有两个 + 一个测试）

| 文件 | 作用 |
| --- | --- |
| `client.js` | 浏览器侧：渠道读取、聚合、面板与设置页渲染 |
| `index.js` | Host 侧：只在需要新路由/代理时才改 |
| `test/*.test.js` | 用 node:test 钉住新渠道的归一化与 404 处理 |

## 2. 在 client.js 里接线（4 个位置）

1. **登记插件名**（"插件状态"区显示的中文名）：

```js
var PLUGIN_LABELS = {
  // …
  'dsh-connect-yourplugin': '你的连接器'
};
```

2. **加数据源**：简单连接器加进 `SOURCES`（有 region 的就一个 region 一条），
   数据面不是 `usage` 形状的（像豆包、千问办公、OpenCode Go）就单独写一个
   `readYourPlugin()`，返回与其它渠道一致的 group 结构：

```js
{
  ok: true,
  missingPlugin: false,      // 路由 404 时必须置 true，不要当成「余额 0」
  totals: { credits: 0, expiringSoon: 0, hasCredits: true, limited: 0 },
  groups: [{ /* 渠道 → 账号 */ }]
}
```

3. **并入聚合**：在 `refresh()` 里 await 你的读取函数，把非 missing 的分组塞进 `extras`。

4. **状态判定**：如果该插件没有 `missingPlugins` 通道（例如走独立额度路由），
   在设置页插件状态里用你自己的判据，例如：

```js
if (entry === 'dsh-open-your-plugin') on = !!state.yourQuota;
```

## 3. 铁律（违反会被 review 拦下）

- **404 = 插件没装**，不是余额为 0：置 `missingPlugin: true`，面板只隐藏该渠道。
- **只读**：只请求连接器已暴露的路由，不新建免认证端点、不写日志、不碰凭据。
- **不猜选择器**：样式钩子用自有 `data-*` 或宿主 `data-slot`/`data-*`，禁止构建哈希类名。
- **失败不炸面板**：读取异常一律降级成 `ok:false`，不能让整块面板抛错。
- **中文文案**：面向用户的文字用中文，代码注释说明「为什么」。

## 4. 自检

```sh
node --check client.js
npm test
```

两条都过再提 PR。新增渠道请补一条测试：**路由 404 时标 missingPlugin 且不显示 0**。

## 5. 提交流程

```sh
git checkout -b adapter/your-connector
# 改 client.js / test
node --check client.js && npm test
git add client.js test/your-connector.test.js
git commit -m "feat: 接入 <你的连接器>"
```

然后 fork 本仓、推分支、开 PR：<https://github.com/yekz/dsh-connect-credits>。
只需要覆盖一个连接器时，也可以 fork 后只改自己那份，不必等合并。

## 6. 给 Agent 的执行建议

1. 先读 `client.js` 里现有的一个同形状渠道（推荐 WorkBuddy/Trae），照它的结构改。
2. 改一处跑一次 `node --check client.js`，别攒着。
3. 每加一个渠道补一条测试，用 `node --test test/*.test.js` 跑绿。
4. 不确定宿主是否装了目标插件时，直接请求它的路由看是否 404，不要猜。
