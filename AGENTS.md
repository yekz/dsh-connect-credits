# AGENTS.md — dsh-connect-credits

## 关联仓

四个仓从同一项目拆出，各自独立发版。跨仓改动先到对应仓核对，不在本仓改别人的代码。

| 仓 | 职责 | 本地路径 | GitHub 页面 |
| --- | --- | --- | --- |
| dsh-pocket-app | 桌面 Tauri 壳 / Android 原生壳 | `E:\projects\dsh-pocket` | https://github.com/yekz/dsh-pocket-app |
| dsh-pocket-plugin | DSH 宿主插件、设置页、代理 | `E:\projects\dsh-pocket-plugin` | https://github.com/yekz/dsh-pocket-plugin |
| dsh-pocket-relay | 自建中转服务端 | `E:\projects\dsh-pocket-relay` | https://github.com/yekz/dsh-pocket-relay |
| **dsh-connect-credits（本仓）** | 积分与界面样式插件 | `E:\projects\dsh-connect-credits` | https://github.com/yekz/dsh-connect-credits |


这个插件改的是宿主输入框上方的「会话图片条」和「看图层」，主文件只有一个
`client.js`（单文件、原生 JS、无构建步骤）。下面几条是硬约束，改代码前先看。

## 铁律

### 1. 先建任务清单和目标，再动手开发

接到任何开发/推进类需求，第一步永远是：把目标写成一句话，把要做的事拆成
可勾选的任务清单（todo），然后才开始改代码。

- 拆不出来就是需求还没想清楚，先问清楚再拆。
- 清单要落到具体文件/函数级别（例如「改 `stripLift()` 的抬升量计算」），
  不要写「优化一下图片条」这种没法验证的条目。
- 做完一条勾一条，过程中发现新问题就追加进清单，不要只憋在脑子里。
- 纯答疑、只读排查（不改文件）不受这条约束。

### 2. 改完必须验证，不验证不算完

`client.js` 改完先 `node --check client.js`，再 `npm test`（目前 51 个断言块，
全绿才算过）。改到 CSS / 交互逻辑要同步补 test 断言和 docs/DETAIL.md，再升
BUILD 号和 package.json version，最后才提交推送。

### 3. 单文件纪律

不要为了「整洁」拆出新文件、不要引构建工具、不要加运行时依赖。宿主加载的就是
这一个 client.js，Junction 直链源码目录，改完即生效（重载界面即可）。
