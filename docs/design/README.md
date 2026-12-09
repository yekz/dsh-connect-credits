# 设置页设计稿

积分总览设置页的设计方向探索（2026-12-09）。同一份内容、同一套 DSH 宿主令牌，三种版式语言，各含浅色/深色切换。

| 文件 | 方向 | 说明 |
| --- | --- | --- |
| `index.html` | 三方向对比画廊 | 并排展示三个方向，浏览器直接打开 |
| `demo-swiss.html` | Müller-Brockmann 瑞士网格 | **选定方向**：96px 编号栏、细分隔线、两列插件网格。dsh-pocket-plugin 设置页重构即参照此版式 |
| `demo-ia.html` | Information Architects · 内容优先 | 极致层级、系统字体、原生勾选框，最像 DSH 原生设置页 |
| `demo-takram.html` | Takram · 温润思辨 | 暖白底、微卡片、精致开关与引导线 |

这三个 Demo 是设计探索产物，不是运行时代码。运行时设置页在 `client.js` 的 `creditsSettingsSection()`。
