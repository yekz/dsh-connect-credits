# dsh-connect-doubao macOS 修复补丁

豆包连接器插件 `dsh-connect-doubao` v0.7.2 是为 Windows 写的：配置目录发现写死了
`win32`，凭据加密走 Windows DPAPI。在 macOS 上会让 `/quota` 接口返回
`"profile": "<not found>"`，积分面板因此显示「配置目录: <not found>」，且保存登录态会失败。

本目录的 `doubao-macos-profilefix.patch` 修这两处，来源是本仓库作者对已安装插件
`/Users/kezhong/.dsh/profiles/desktop/node_modules/dsh-connect-doubao` 的就地补丁
（已在实际运行的 DSH 上验证）。

## 补丁内容

对 `lib/doubao-quota-D1zgIr5B.js` 三处改动：

1. `looksLikeProfile()`：除了 `Default/Network/Cookies`（Windows），也认
   `Default/Cookies`（macOS / Chromium 布局）。
2. `listDoubaoProfiles()`：去掉开头的 win32 早退；新增 `darwin` 分支，扫描
   `~/Library/Application Support/Doubao` 与 `~/.dsh/doubao-browser-profile`；
   其他非 Windows 平台返回空；Windows 逻辑原样保留。
3. `dpapiCall()`：非 Windows 上不再调 `powershell.exe`，改为带 `DSHD1:` 标记的
   「文件权限保护」方案（保护/解包自包含 blob，落盘 0600）。

## 应用方法

```bash
PLUGIN_DIR="$HOME/.dsh/profiles/desktop/node_modules/dsh-connect-doubao"
cd "$PLUGIN_DIR"
cp -n lib/doubao-quota-D1zgIr5B.js lib/doubao-quota-D1zgIr5B.js.bak-before-patch
patch -p1 --dry-run < /Users/kezhong/projects/dsh-connect-credits/patches/doubao-macos-profilefix.patch
patch -p1 < /Users/kezhong/projects/dsh-connect-credits/patches/doubao-macos-profilefix.patch
node --check lib/doubao-quota-D1zgIr5B.js
```

`patch -p1` 在 `PLUGIN_DIR` 下执行，补丁里的 `lib/...` 相对路径才对得上。
重复应用时 `patch` 会提示「已应用，跳过」，属正常。

## 让运行中的 DSH 生效

补丁改的是已加载进 Node ESM 缓存的模块，仅改磁盘不会生效，需触发重载或重启应用。
不用重启的方法（借助 `dsh-hot-reload` 监听 `pnpm-lock.yaml`、按 `package.json`
版本号差异重载插件）：

```bash
P="$PLUGIN_DIR/package.json"
L="$HOME/.dsh/profiles/desktop/pnpm-lock.yaml"
cp "$P" "$P.bak"; cp "$L" "$L.bak"
# 把 version 从 0.7.2 临时改成 0.7.2-hotfix1
sed -i '' 's/"version": "0.7.2"/"version": "0.7.2-hotfix1"/' "$P"
echo '# hotfix trigger' >> "$L"     # 真实内容变更，触发 watcher
# 等 2-3 秒让 hot-reload 完成重载，然后还原：
mv "$P.bak" "$P"; mv "$L.bak" "$L"
```

验证：

```bash
curl -s http://127.0.0.1:51241/plugins/dsh-connect-doubao/quota | python3 -m json.tool
# profile 应为形如 /Users/<你>/Library/Application Support/Doubao (via appdata)
```

## 注意

- 补丁打在 `node_modules`，**插件重装或升级会被冲掉**，需重新按上文应用。
- 本仓库的 `client.js` / `index.js` 不依赖此补丁，补丁不影响本仓库测试与版本号。
