window.__ModuleLoader__.load({
  id: 'dsh-connect-credits',
  factory(require) {
    var BUILD = '1.5.1';
    var STORAGE_KEY = 'dsh-connect-credits:shown';
    var POLL_MS = 120000;
    var FETCH_TIMEOUT_MS = 30000;
    var REPORT_URL = '/plugins/dsh-connect-credits/report';

    // 每个渠道的每个区域都是一个独立账号池；数据由该连接器插件自己的
    // `/plugins/<entry>/usage` 路由算好（Host 侧缓存），这里只读取与聚合。
    // trae 只有 cn 区域（region=global 返回 unknown region），故不请求。
    var SOURCES = [
      { channel: 'workbuddy', channelLabel: 'WorkBuddy', entry: 'dsh-connect-workbuddy', region: 'cn', regionLabel: '国内' },
      { channel: 'workbuddy', channelLabel: 'WorkBuddy', entry: 'dsh-connect-workbuddy', region: 'global', regionLabel: '国际' },
      { channel: 'trae', channelLabel: 'Trae', entry: 'dsh-connect-trae', region: 'cn', regionLabel: '国内' },
      { channel: 'qoder', channelLabel: 'Qoder', entry: 'dsh-connect-qoder', region: 'cn', regionLabel: '国内' },
      { channel: 'qoder', channelLabel: 'Qoder', entry: 'dsh-connect-qoder', region: 'global', regionLabel: '国际' }
    ];

    // our-free-model 的 13 个渠道：账号与积分由它的 channel pack 维护，页面侧
    // 通过连接服务的 `channel-pack` RPC 读取（和它自己设置页用的是同一条路）。
    var OFM_CHANNELS = [
      { id: 'codearts', name: 'CodeArts', org: '华为云' },
      { id: 'buddy', name: 'WorkBuddy 国内版', org: '腾讯' },
      { id: 'workbuddy', name: 'WorkBuddy 国际版', org: '腾讯' },
      { id: 'lobsterai', name: 'LobsterAI', org: '有道' },
      { id: 'qoder', name: 'Qoder', org: '阿里' },
      { id: 'qodercn', name: 'Qoder 中国版', org: '阿里' },
      { id: 'trae', name: 'Trae', org: '字节' },
      { id: 'cline', name: 'Cline', org: 'Cline' },
      { id: 'loomy', name: 'Loomy', org: '讯飞' },
      { id: 'raccoon', name: 'Raccoon', org: '商汤' },
      { id: 'minimax', name: 'MiniMax Code', org: 'MiniMax' },
      { id: 'zcode', name: 'ZCode', org: '智谱' },
      { id: 'gemini', name: 'Gemini', org: 'Google' },
      { id: 'opencode', name: 'OpenCode', org: 'opencode.ai' }
    ];

    // 视觉跟随宿主主题：优先用 claude 主题插件暴露的 --dsh-claude-* 令牌，
    // 没有该主题时自然回落到标准的 --dsw-alias-* 令牌。
    var CSS = [
      '.dcc-chip{display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 9px;border-radius:8px;border:1px solid var(--dsh-claude-divider, var(--dsw-alias-border-l2));background:var(--dsh-claude-chip, var(--dsw-alias-bg-layer-1));color:var(--dsw-alias-label-secondary);font-size:11.5px;line-height:1;cursor:pointer;white-space:nowrap;flex:0 0 auto;box-sizing:border-box;transition:background .12s ease,color .12s ease,border-color .12s ease}',
      '.dcc-chip:hover{background:var(--dsh-claude-hover-bg, var(--dsw-alias-bg-layer-2));color:var(--dsw-alias-label-primary)}',
      '.dcc-chip[data-on="true"]{color:var(--dsw-alias-label-primary);border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 42%,transparent)}',
      '.dcc-chip[data-narrow="true"]{padding:0;width:24px;justify-content:center;border-color:transparent;background:transparent}',
      '.dcc-chip[data-narrow="true"]:hover{background:var(--dsh-claude-hover-bg, var(--dsw-alias-bg-layer-2));border-color:var(--dsh-claude-divider, var(--dsw-alias-border-l2))}',
      '.dcc-chip svg{display:block;flex:0 0 auto}',
      '.dcc-chip-amount{font-variant-numeric:tabular-nums;letter-spacing:-0.01em;font-weight:500}',
      '.dcc-chip-alert{width:5px;height:5px;border-radius:50%;background:var(--dsw-alias-brand-primary);flex:0 0 auto}',
      '.dcc-panel{position:fixed;z-index:120;max-height:min(56vh,460px);overflow:auto;pointer-events:auto;background:var(--dsh-claude-card, var(--dsw-alias-bg-overlay, var(--dsw-alias-bg-layer-2)));color:var(--dsw-alias-label-primary);border:1px solid var(--dsh-claude-divider, var(--dsw-alias-border-l2));border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,0.16),0 1px 2px rgba(0,0,0,0.06);padding:8px 9px 7px;box-sizing:border-box;font-size:11.5px;line-height:1.5;text-align:left}',
      '.dcc-panel[data-collapsed="true"]{padding:6px 9px 5px}',
      '.dcc-panel{--dcc-w:264px;width:var(--dcc-w)}',
      '.dcc-anchor{display:none}',
      '.dcc-head-amount{margin-left:auto;margin-right:2px;color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums;font-size:10.5px;font-weight:500}',
      '.dcc-head{display:flex;align-items:center;gap:2px;margin-bottom:7px}',
      '.dcc-title{font-size:10.5px;font-weight:500;flex:1 1 auto;min-width:0;color:var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));letter-spacing:0.06em}',
      '.dcc-iconbtn{display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;padding:0;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));cursor:pointer;flex:0 0 auto;line-height:0}',
      '.dcc-iconbtn svg{width:13px;height:13px;display:block}',
      '.dcc-mini-empty{padding:2px 5px;font-size:11px;color:var(--dsw-alias-label-secondary)}',
      '.dcc-mobile-line{display:flex;align-items:baseline;gap:6px;padding:2px 5px;white-space:nowrap;font-variant-numeric:tabular-nums}',
      '.dcc-mobile-label{color:var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));font-size:10.5px}',
      '.dcc-mobile-value{color:var(--dsw-alias-state-warn-primary);font-size:13px;font-weight:600}',
      '.dcc-mobile-value[data-zero="true"]{color:var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));font-weight:500}',
      '.dcc-panel[data-mobile="true"]{padding:5px 6px 5px}',
      '.dcc-mini{display:flex;align-items:center;gap:6px;padding:2px 5px;font-size:11px;font-variant-numeric:tabular-nums}',
      '.dcc-mini .dcc-name{color:var(--dsw-alias-label-secondary)}',

      '.dcc-iconbtn:hover{background:var(--dsh-claude-hover-bg, var(--dsw-alias-bg-layer-1));color:var(--dsw-alias-label-primary)}',
      '.dcc-iconbtn[data-spin="true"] svg{animation:dcc-spin 1s linear infinite}',
      '@keyframes dcc-spin{to{transform:rotate(360deg)}}',
      '.dcc-total{display:flex;align-items:baseline;gap:7px;padding:7px 9px;border-radius:8px;background:var(--dsh-claude-chip, var(--dsw-alias-bg-layer-1));margin-bottom:9px}',
      '.dcc-total b{font-size:16px;font-weight:600;font-variant-numeric:tabular-nums;letter-spacing:-0.02em}',
      '.dcc-total span{color:var(--dsw-alias-label-secondary);font-size:10.5px}',
      '.dcc-total-exp{font-style:normal;margin-left:auto;display:flex;align-items:baseline;gap:4px}',
      '.dcc-total-exp-label{color:var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));font-size:10.5px;font-weight:400}',
      '.dcc-total-exp-value{color:var(--dsw-alias-state-warn-primary);font-variant-numeric:tabular-nums;font-weight:500;font-size:10.5px}',
      '.dcc-group{padding:7px 0 2px;border-top:1px solid var(--dsh-claude-divider, var(--dsw-alias-border-l2))}',
      '.dcc-group:first-of-type{border-top:0;padding-top:0}',
      '.dcc-group:last-of-type{padding-bottom:0}',
      '.dcc-group-head{display:flex;align-items:baseline;gap:6px;padding:0 5px 3px}',
      '.dcc-group-name{font-weight:600;font-size:11.5px;flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.dcc-group-count{color:var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));font-size:10px;flex:0 0 auto;white-space:nowrap}',
      '.dcc-group-head .dcc-credits,.dcc-group-head .dcc-expiring{font-size:10.5px}',
      '.dcc-group-head .dcc-credits{color:var(--dsw-alias-label-secondary);font-weight:500}',
      '.dcc-row{display:flex;align-items:center;gap:6px;padding:3px 5px;border-radius:6px;font-size:11.5px}',
      '.dcc-row:hover{background:var(--dsh-claude-hover-bg, var(--dsw-alias-bg-layer-1))}',
      '.dcc-dot{width:4px;height:4px;border-radius:50%;background:var(--dsh-claude-divider, var(--dsw-alias-border-l2));flex:0 0 auto}',
      '.dcc-dot[data-current="true"]{background:var(--dsw-alias-brand-primary)}',
      '.dcc-name{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-primary)}',
      '.dcc-tag{flex:0 0 auto;font-size:9px;line-height:1.3;padding:0 3px;border-radius:4px;border:1px solid var(--dsh-claude-divider, var(--dsw-alias-border-l2));color:var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary))}',
      '.dcc-credits{flex:0 0 52px;width:52px;text-align:right;font-variant-numeric:tabular-nums;font-weight:500}',
      '.dcc-expiring{flex:0 0 38px;width:38px;text-align:right;font-variant-numeric:tabular-nums;color:var(--dsw-alias-state-warn-primary);font-weight:500}',
      '.dcc-expiring[data-zero="true"]{color:var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));font-weight:400}',
      '.dcc-colhead{display:flex;align-items:center;gap:6px;padding:0 5px 2px;color:var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));font-size:10px}',
      '.dcc-colhead .dcc-expiring{color:var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));font-weight:400}',
      '.dcc-error{color:var(--dsw-alias-state-error-primary);font-size:10.5px;padding:1px 5px 3px}',
      '.dcc-empty{color:var(--dsw-alias-label-secondary);font-size:11px;padding:4px 3px}',
      '.dcc-foot{margin-top:8px;padding-top:7px;border-top:1px solid var(--dsh-claude-divider, var(--dsw-alias-border-l2));color:var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));font-size:10px;display:flex;justify-content:space-between;gap:8px;letter-spacing:0.01em}',
      '.dcc-foot span{white-space:nowrap}',
      '.dcc-foot{justify-content:flex-end}',
      '.dcc-foot span:first-child{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis}',
      '.dcc-foot span:last-child{flex:0 0 auto}'
    ].join('');

    function createStore(initial) {
      var value = initial;
      var listeners = new Set();
      return {
        get: function () { return value; },
        set: function (next) {
          value = next;
          listeners.forEach(function (listener) {
            try { listener(value); } catch (error) { /* ignore a broken subscriber */ }
          });
        },
        subscribe: function (listener) {
          listeners.add(listener);
          return function () { listeners.delete(listener); };
        }
      };
    }

    // 诊断：把「client 半边到底有没有跑起来、读到了什么」报给 Host 侧那一条
    // 只写日志的路由。没有这条通道时，侧边栏槽位注册成功与否在界面上看不出来。
    function report(stage, detail) {
      try {
        fetch(REPORT_URL, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ stage: stage, detail: detail === undefined ? null : detail })
        }).catch(function () { /* diagnostics must never break the UI */ });
      } catch (error) { /* ignore */ }
    }

    var store = createStore({
      shown: true,
      anchor: { left: 8, bottom: 64, width: 268 },
      status: 'idle',
      groups: [],
      totals: { credits: 0, expiringSoon: 0, hasCredits: false },
      updatedAt: null,
      failures: 0,
      lastError: null,
      freeModel: 'idle',
      freeModelReason: null,
      build: BUILD
    });

    function patch(partial) {
      var current = store.get();
      var next = {};
      for (var key in current) next[key] = current[key];
      for (var field in partial) next[field] = partial[field];
      store.set(next);
    }

    function readShownFlag() {
      try {
        var stored = window.localStorage.getItem(STORAGE_KEY);
        return stored === null ? true : stored === '1';
      } catch (error) { return true; }
    }

    function writeShownFlag(shown) {
      try { window.localStorage.setItem(STORAGE_KEY, shown ? '1' : '0'); } catch (error) { /* storage may be unavailable */ }
    }

    function numberOrNull(value) {
      return typeof value === 'number' && isFinite(value) ? value : null;
    }

    function fmt(value) {
      if (typeof value !== 'number' || !isFinite(value)) return '—';
      var rounded = Math.round(value * 100) / 100;
      return rounded.toLocaleString('zh-CN', { maximumFractionDigits: 2 });
    }

    function readAccounts(source, data) {
      var accounts = [];
      var pool = data && data.pool && Array.isArray(data.pool.accounts) ? data.pool.accounts : [];
      for (var index = 0; index < pool.length; index += 1) {
        var account = pool[index];
        if (!account || typeof account !== 'object') continue;
        var name = typeof account.accountName === 'string' && account.accountName !== ''
          ? account.accountName
          : (typeof account.accountId === 'string' && account.accountId !== '' ? account.accountId : '未命名账号');
        accounts.push({
          name: name,
          credits: numberOrNull(account.credits),
          expiringSoon: numberOrNull(account.expiringSoon),
          current: account.current === true,
          regionLabel: source.regionLabel
        });
      }
      // 少数区域只投影当前账号（没有 pool）：退回到顶层 credits。
      if (accounts.length === 0) {
        var credits = data && data.credits && typeof data.credits === 'object' ? data.credits : null;
        var total = credits ? numberOrNull(credits.total) : null;
        if (total !== null) {
          accounts.push({
            name: typeof data.accountName === 'string' && data.accountName !== '' ? data.accountName : '当前账号',
            credits: total,
            expiringSoon: numberOrNull(credits.expiringSoon),
            current: true,
            regionLabel: source.regionLabel
          });
        }
      }
      return accounts;
    }

    async function readSource(source) {
      var url = '/plugins/' + source.entry + '/usage?region=' + encodeURIComponent(source.region);
      var controller = typeof AbortController === 'function' ? new AbortController() : null;
      var timer = controller ? setTimeout(function () { controller.abort(); }, FETCH_TIMEOUT_MS) : null;
      try {
        var response = await fetch(url, {
          headers: { accept: 'application/json' },
          signal: controller ? controller.signal : undefined
        });
        if (!response.ok) {
          return { ok: false, missing: response.status === 404 || response.status === 400, reason: 'HTTP ' + response.status };
        }
        var data = await response.json();
        if (data && typeof data === 'object' && typeof data.error === 'string') {
          return { ok: false, missing: true, reason: data.error };
        }
        return { ok: true, accounts: readAccounts(source, data) };
      } catch (error) {
        var timeout = error && error.name === 'AbortError';
        return { ok: false, missing: false, reason: timeout ? '读取超时' : '无法读取' };
      } finally {
        if (timer) clearTimeout(timer);
      }
    }

    // ── our-free-model 的渠道 ─────────────────────────────────────────────────
    // 它的 channel pack 已经维护了 13 个渠道的账号与积分；设置页读的是连接服务
    // 的 `channel-pack` RPC，这里走同一条路，不重复实现任何取数。
    var ctxRef = null;

    function connectionOf() {
      try {
        if (ctxRef && ctxRef.connection && ctxRef.connection.rpc) return ctxRef.connection;
      } catch (error) { /* ignore */ }
      try {
        if (ctxRef && typeof ctxRef.get === 'function') {
          var viaGet = ctxRef.get('connection');
          if (viaGet && viaGet.rpc) return viaGet;
        }
      } catch (error) { /* ignore */ }
      return null;
    }

    async function channelRpc(method, payload, timeoutMs) {
      var connection = connectionOf();
      if (!connection || !connection.rpc || typeof connection.rpc.call !== 'function') {
        return { ok: false, reason: '宿主未提供连接服务' };
      }
      var controller = typeof AbortController === 'function' ? new AbortController() : null;
      var timer = controller ? setTimeout(function () { controller.abort(); }, timeoutMs || 25000) : null;
      try {
        var result = await connection.rpc.call(
          '/api',
          'channel-pack',
          { method: method, payload: payload || {} },
          controller ? controller.signal : undefined
        );
        if (result && result.ok === false) {
          var code = result.error && (result.error.code || result.error.message);
          return { ok: false, reason: code ? String(code) : '调用被拒绝' };
        }
        return { ok: true, value: result && result.value !== undefined ? result.value : null };
      } catch (error) {
        var aborted = error && error.name === 'AbortError';
        return { ok: false, reason: aborted ? '读取超时' : '读取失败' };
      } finally {
        if (timer) clearTimeout(timer);
      }
    }

    function expiringOf(row) {
      var candidates = [row.expiring, row.expiringSoon, row.expiringBalance];
      if (row.extra && typeof row.extra === 'object') {
        candidates.push(row.extra.expiring, row.extra.expiringSoon, row.extra.expiringBalance);
      }
      for (var index = 0; index < candidates.length; index += 1) {
        var value = numberOrNull(candidates[index]);
        if (value !== null) return value;
      }
      return null;
    }

    async function readFreeModel() {
      var ids = [];
      for (var index = 0; index < OFM_CHANNELS.length; index += 1) ids.push(OFM_CHANNELS[index].id);
      var statuses = await channelRpc('provider.status', { providers: ids }, 20000);
      if (!statuses.ok) return { ok: false, reason: statuses.reason, groups: [] };
      var table = statuses.value && statuses.value.statuses ? statuses.value.statuses : null;
      if (!table) return { ok: false, reason: '渠道状态响应缺字段', groups: [] };
      var groups = [];
      for (var channelIndex = 0; channelIndex < OFM_CHANNELS.length; channelIndex += 1) {
        var channel = OFM_CHANNELS[channelIndex];
        var state = table[channel.id];
        var total = state && state.accounts && typeof state.accounts.total === 'number' ? state.accounts.total : 0;
        if (total === 0) continue;
        var balances = await channelRpc('credits.balances', { provider: channel.id }, 45000);
        var block;
        if (!balances.ok) {
          block = { ok: false, reason: balances.reason || '余额读取失败', accounts: [] };
        } else {
          var list = balances.value && Array.isArray(balances.value.accounts) ? balances.value.accounts : [];
          var accounts = [];
          for (var rowIndex = 0; rowIndex < list.length; rowIndex += 1) {
            var row = list[rowIndex] || {};
            accounts.push({
              name: String(row.nickname || row.accountId || '未命名账号'),
              credits: numberOrNull(row.balance),
              expiringSoon: expiringOf(row),
              current: false,
              regionLabel: ''
            });
          }
          block = accounts.length > 0
            ? { ok: true, regionLabel: '', accounts: accounts }
            : { ok: false, reason: '未返回账号', accounts: [] };
        }
        groups.push({ key: 'ofm:' + channel.id, label: channel.name, tag: channel.org || '', blocks: [block], freeModel: true });
      }
      var counts = {};
      for (var countIndex = 0; countIndex < OFM_CHANNELS.length; countIndex += 1) {
        var countChannel = OFM_CHANNELS[countIndex];
        var countState = table[countChannel.id];
        counts[countChannel.id] = countState && countState.accounts ? countState.accounts.total : 'missing';
      }
      return { ok: true, groups: groups, counts: counts };
    }

    function buildGroups(results, extraGroups) {      var groups = [];
      for (var index = 0; index < SOURCES.length; index += 1) {
        var source = SOURCES[index];
        var result = results[index] || { ok: false, missing: false, reason: '未读取' };
        var group = null;
        for (var cursor = 0; cursor < groups.length; cursor += 1) {
          if (groups[cursor].key === source.channel) { group = groups[cursor]; break; }
        }
        if (!group) {
          group = { key: source.channel, label: source.channelLabel, blocks: [] };
          groups.push(group);
        }
        if (result.ok) {
          if (result.accounts.length > 0) {
            group.blocks.push({ regionLabel: source.regionLabel, ok: true, accounts: result.accounts });
          }
        } else if (!result.missing) {
          group.blocks.push({ regionLabel: source.regionLabel, ok: false, reason: result.reason || '读取失败', accounts: [] });
        }
      }

      if (extraGroups) {
        for (var extraIndex = 0; extraIndex < extraGroups.length; extraIndex += 1) groups.push(extraGroups[extraIndex]);
      }

      var visible = [];
      var totals = { credits: 0, expiringSoon: 0, hasCredits: false };
      var failures = 0;
      for (var groupIndex = 0; groupIndex < groups.length; groupIndex += 1) {
        var current = groups[groupIndex];
        if (current.blocks.length === 0) continue;
        current.credits = 0;
        current.expiringSoon = 0;
        current.hasCredits = false;
        current.accountCount = 0;
        current.multiRegion = false;
        var okBlocks = 0;
        for (var blockIndex = 0; blockIndex < current.blocks.length; blockIndex += 1) {
          var block = current.blocks[blockIndex];
          if (!block.ok) { failures += 1; continue; }
          okBlocks += 1;
          for (var accountIndex = 0; accountIndex < block.accounts.length; accountIndex += 1) {
            var account = block.accounts[accountIndex];
            current.accountCount += 1;
            if (typeof account.credits === 'number') {
              current.hasCredits = true;
              current.credits += account.credits;
              totals.hasCredits = true;
              totals.credits += account.credits;
            }
            if (typeof account.expiringSoon === 'number') {
              current.expiringSoon += account.expiringSoon;
              totals.expiringSoon += account.expiringSoon;
            }
          }
        }
        current.multiRegion = okBlocks > 1;
        visible.push(current);
      }
      return { groups: visible, totals: totals, failures: failures };
    }

    var alive = true;
    var refreshing = false;

    async function refresh() {
      if (refreshing) return;
      refreshing = true;
      patch({ status: store.get().status === 'ready' ? 'refreshing' : 'loading' });
      try {
        var results = await Promise.all(SOURCES.map(readSource));
        var freeModel = await readFreeModel();
        var built = buildGroups(results, freeModel.groups);
        if (freeModel.ok && freeModel.groups.length === 0 && !reportedEmptyFreeModel) {
          reportedEmptyFreeModel = true;
          report('free-model-empty', { counts: freeModel.counts || null });
        }
        if (!alive) return;
        patch({
          status: 'ready',
          groups: built.groups,
          totals: built.totals,
          failures: built.failures,
          freeModel: freeModel.ok ? 'ready' : 'unavailable',
          freeModelReason: freeModel.ok ? null : freeModel.reason,
          updatedAt: Date.now()
        });
      } finally {
        refreshing = false;
      }
    }

    // ── 侧边栏底部的常驻面板 ──────────────────────────────────────────────────
    // 宿主的 sidebar.footer.action 是一行「共享」按钮区：它自己的盒子是 0 宽 0 高，
    // 位置又正好被底部账号行压住，往里塞内容只会被别的按钮盖掉。所以这里只借它
    // 当一个挂载点 —— 从它往上找到侧边栏底部那一层（position:relative 的 footArea），
    // 把面板作为它的绝对定位子节点插进去：面板永远贴在账号行上方，宽度自动跟随
    // 侧边栏（折叠成窄轨时也跟着变窄），且不受共享按钮区的挤压。
    var panelNode = null;
    var reportedEmptyFreeModel = false;
    var reportedGeometry = false;
    var panelHost = null;

    function make(tag, cls, text) {
      var node = document.createElement(tag);
      if (cls) node.className = cls;
      if (text !== undefined && text !== null) {
        var raw = String(text);
        // 图标一律用内联 SVG：⟳ / ⌄ 这类文本字形在不同字体下基线不同，两个按钮永远对不齐。
        if (raw.indexOf('<svg') === 0) node.innerHTML = raw;
        else node.textContent = raw;
      }
      return node;
    }

    var ICONS = {
      refresh: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M13.2 8a5.2 5.2 0 1 1-1.7-3.85"/><path d="M13.4 2.9v3.4h-3.4"/></svg>',
      down: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4.2 6.4 8 10.2l3.8-3.8"/></svg>',
      up: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4.2 9.6 8 5.8l3.8 3.8"/></svg>'
    };

    function makeButton(cls, glyph, title, onClick) {
      var button = make('button', cls, glyph);
      button.type = 'button';
      button.title = title;
      button.setAttribute('aria-label', title);
      button.addEventListener('click', function (event) {
        event.preventDefault();
        event.stopPropagation();
        onClick();
      });
      return button;
    }

    function accountRow(account, group, block) {
      var row = make('div', 'dcc-row');
      var dot = make('span', 'dcc-dot');
      if (account.current) dot.setAttribute('data-current', 'true');
      dot.title = account.current ? '当前使用中' : '未选中';
      row.appendChild(dot);
      var nameNode = make('span', 'dcc-name', account.name || '未命名账号');
      nameNode.title = account.name || '未命名账号';
      row.appendChild(nameNode);
      if (block.regionLabel && group.multiRegion) row.appendChild(make('span', 'dcc-tag', block.regionLabel));
      row.appendChild(make('span', 'dcc-credits', fmt(account.credits)));
      var expiring = make('span', 'dcc-expiring', fmt(account.expiringSoon));
      if (!(typeof account.expiringSoon === 'number' && account.expiringSoon > 0)) expiring.setAttribute('data-zero', 'true');
      expiring.title = '即将过期积分';
      row.appendChild(expiring);
      row.title = (group.label || '') + ' · ' + (account.name || '') +
        '\n积分 ' + fmt(account.credits) + ' · 即将过期 ' + fmt(account.expiringSoon) +
        (account.member ? '\n会员账号' : '');
      return row;
    }

    function groupNode(group) {
      var section = make('div', 'dcc-group');
      var head = make('div', 'dcc-group-head');
      var nameNode = make('span', 'dcc-group-name', group.label);
      nameNode.title = group.label + ' · ' + group.accountCount + ' 个账号';
      head.appendChild(nameNode);
      if (group.tag) head.appendChild(make('span', 'dcc-tag', group.tag));
      var sumNode = make('span', 'dcc-credits', fmt(group.credits));
      sumNode.title = group.accountCount + ' 个账号 · 合计 ' + fmt(group.credits);
      head.appendChild(sumNode);
      var sumExpiring = make('span', 'dcc-expiring', group.expiringSoon > 0 ? fmt(group.expiringSoon) : '');
      if (!(group.expiringSoon > 0)) sumExpiring.setAttribute('data-zero', 'true');
      sumExpiring.title = group.accountCount + ' 个账号 · 即将过期 ' + fmt(group.expiringSoon);
      head.appendChild(sumExpiring);
      section.appendChild(head);
      for (var index = 0; index < group.blocks.length; index += 1) {
        var block = group.blocks[index];
        if (!block.ok) {
          section.appendChild(make('div', 'dcc-error', (block.regionLabel ? block.regionLabel + ' · ' : '') + (block.reason || '读取失败')));
          continue;
        }
        for (var cursor = 0; cursor < block.accounts.length; cursor += 1) {
          section.appendChild(accountRow(block.accounts[cursor], group, block));
        }
      }
      return section;
    }

    function renderPanel(node, state) {
      while (node.firstChild) node.removeChild(node.firstChild);
      var collapsed = !state.shown;
      node.setAttribute('data-collapsed', collapsed ? 'true' : 'false');

      var head = make('div', 'dcc-head');
      head.appendChild(make('span', 'dcc-title', '积分总览'));
      head.appendChild(makeButton('dcc-iconbtn', ICONS.refresh, '刷新积分', function () {
        refresh();
      }));
      head.appendChild(makeButton('dcc-iconbtn', collapsed ? ICONS.up : ICONS.down, collapsed ? '展开' : '收起', function () {
        patch({ shown: !store.get().shown });
        writeShownFlag(store.get().shown);
      }));
      node.appendChild(head);

      if (collapsed) {
        if (isMobileLayout()) {
          // 手机上只留一行：总共还有多少积分快过期。
          if (state.status === 'loading' || state.status === 'idle') {
            node.appendChild(make('div', 'dcc-mobile-line', '正在读取临期积分'));
            return;
          }
          var mobileLine = make('div', 'dcc-mobile-line');
          mobileLine.appendChild(make('span', 'dcc-mobile-label', '临期'));
          var mobileValue = make('span', 'dcc-mobile-value', fmt(state.totals.expiringSoon));
          if (!(state.totals.expiringSoon > 0)) mobileValue.setAttribute('data-zero', 'true');
          mobileValue.title = '全部渠道合计即将过期 ' + fmt(state.totals.expiringSoon);
          mobileLine.appendChild(mobileValue);
          node.appendChild(mobileLine);
          return;
        }
        // 桌面收起态是一张「渠道 / 总分 / 临期」三列表：面板压到最矮，
        // 仍能一眼看出哪家还剩多少、哪家快过期了。
        if (state.groups.length === 0) {
          node.appendChild(make('div', 'dcc-mini-empty', state.status === 'loading' ? '正在读取' : '没有读到账号'));
          return;
        }
        var miniHead = make('div', 'dcc-colhead');
        miniHead.appendChild(make('span', 'dcc-name', '渠道'));
        miniHead.appendChild(make('span', 'dcc-credits', '总分'));
        miniHead.appendChild(make('span', 'dcc-expiring', '临期'));
        node.appendChild(miniHead);
        for (var miniIndex = 0; miniIndex < state.groups.length; miniIndex += 1) {
          var miniGroup = state.groups[miniIndex];
          var miniRow = make('div', 'dcc-mini');
          var miniName = make('span', 'dcc-name', miniGroup.label);
          miniName.title = miniGroup.label + ' · ' + miniGroup.accountCount + ' 个账号';
          miniRow.appendChild(miniName);
          var miniSum = make('span', 'dcc-credits', fmt(miniGroup.credits));
          miniSum.title = miniGroup.label + ' · 合计 ' + fmt(miniGroup.credits);
          miniRow.appendChild(miniSum);
          var miniExp = make('span', 'dcc-expiring', miniGroup.expiringSoon > 0 ? fmt(miniGroup.expiringSoon) : '');
          if (!(miniGroup.expiringSoon > 0)) miniExp.setAttribute('data-zero', 'true');
          miniExp.title = miniGroup.label + ' · 即将过期 ' + fmt(miniGroup.expiringSoon);
          miniRow.appendChild(miniExp);
          node.appendChild(miniRow);
        }
        return;
      }

      if (!collapsed) {
        var total = make('div', 'dcc-total');
        if (state.status === 'loading' || state.status === 'idle') {
          total.appendChild(make('b', null, '…'));
          total.appendChild(make('span', null, '正在读取'));
        } else if (!state.totals.hasCredits) {
          total.appendChild(make('b', null, '—'));
          total.appendChild(make('span', null, '还没有读到积分'));
        } else {
          total.appendChild(make('b', null, fmt(state.totals.credits)));
          total.appendChild(make('span', null, '合计积分'));
          var expiringWrap = make('em', 'dcc-total-exp');
          expiringWrap.appendChild(make('span', 'dcc-total-exp-label', '临期'));
          expiringWrap.appendChild(make('span', 'dcc-total-exp-value', fmt(state.totals.expiringSoon)));
          total.appendChild(expiringWrap);
        }
        node.appendChild(total);

        if (state.groups.length > 0) {
          var colhead = make('div', 'dcc-colhead');
          colhead.appendChild(make('span', 'dcc-name', '渠道 · 账号'));
          colhead.appendChild(make('span', 'dcc-credits', '积分'));
          colhead.appendChild(make('span', 'dcc-expiring', '临期'));
          node.appendChild(colhead);
          for (var index = 0; index < state.groups.length; index += 1) {
            node.appendChild(groupNode(state.groups[index]));
          }
        } else if (state.status !== 'loading' && state.status !== 'idle') {
          node.appendChild(make('div', 'dcc-empty', '没有读到任何账号'));
        }

        if (state.lastError) node.appendChild(make('div', 'dcc-error', state.lastError));

        var foot = make('div', 'dcc-foot');
        if (state.freeModel === 'unavailable') {
          foot.appendChild(make('span', null, '免模型渠道：' + (state.freeModelReason || '不可用')));
        }
        var stamp = state.updatedAt
          ? new Date(state.updatedAt).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
          : '—';
        foot.appendChild(make('span', null, '更新 ' + stamp + ' · v' + BUILD));
        node.appendChild(foot);
      }
    }

    // 头像那一行（左下角账号菜单）就是面板的锚点：面板挂在 body 上、fixed 定位，
    // 直接摆在这一行上面，不进入任何弹层，也不受侧边栏槽位挤压。
    function avatarRowRect() {
      var nodes = document.querySelectorAll('[class*="avatar"], [class*="Avatar"]');
      var best = null;
      for (var index = 0; index < nodes.length; index += 1) {
        var rect = nodes[index].getBoundingClientRect();
        if (rect.width < 12 || rect.height < 12) continue;
        if (rect.bottom < window.innerHeight - 150) continue;
        if (rect.width > 260) continue;
        var row = nodes[index].parentElement;
        for (var up = 0; up < 4 && row; up += 1) {
          var rowRect = row.getBoundingClientRect();
          if (rowRect.width >= 140 && rowRect.width <= 340 && rowRect.height >= 16 && rowRect.height <= 80) break;
          row = row.parentElement;
        }
        var target = row || nodes[index];
        var targetRect = target.getBoundingClientRect();
        if (targetRect.width < 120) continue;
        // 侧边栏这一列比头像行更宽：往上找到最宽但仍在侧边栏量级内的那层。
        var column = targetRect.width;
        var colLeft = targetRect.left;
        var cursorUp = target.parentElement;
        for (var up2 = 0; up2 < 10 && cursorUp && cursorUp !== document.body; up2 += 1) {
          var upRect = cursorUp.getBoundingClientRect();
          if (upRect.width > 420) break;
          if (upRect.height > window.innerHeight * 0.5 && upRect.width > column) {
            column = upRect.width;
            colLeft = upRect.left;
          }
          cursorUp = cursorUp.parentElement;
        }
        if (!best || column > best.column) {
          var holder = target.parentElement;
          while (holder && holder !== document.body) {
            var holderStyle = window.getComputedStyle(holder);
            if (holderStyle.position !== 'static' && holder.getBoundingClientRect().width > 0) break;
            holder = holder.parentElement;
          }
          if (holder === document.body) holder = null;
          best = { left: targetRect.left, top: targetRect.top, width: targetRect.width, column: column, colLeft: colLeft, row: target, holder: holder };
        }
      }
      return best;
    }

    function findHolder() {
      var info = avatarRowRect();
      return info && info.holder ? info.holder : null;
    }

    function positionPanel() {
      var node = panelNode;
      if (!node) return;
      var mobile = isMobileLayout();
      node.setAttribute('data-mobile', mobile ? 'true' : 'false');
      if (node.parentNode !== document.body) document.body.appendChild(node);
      node.style.removeProperty('right');
      node.style.removeProperty('--dcc-w');
      if (mobile) {
        node.style.width = 'auto';
        node.style.maxWidth = Math.max(160, Math.round(window.innerWidth - 16)) + 'px';
        node.style.left = '8px';
        node.style.bottom = '8px';
        node.style.maxHeight = Math.max(160, Math.round(window.innerHeight - 24)) + 'px';
        return;
      }
      node.style.removeProperty('max-width');
      var row = avatarRowRect();
      var viewWidth = window.innerWidth;
      // 宽度跟侧边栏一致：取头像行所在那一列的量级（宿主侧边栏 240–340 之间）。
      var width = row ? Math.round(row.column) - 16 : 248;
      width = Math.max(200, Math.min(360, Math.min(width, viewWidth - 16)));
      var left = row ? Math.round(row.colLeft) + 8 : 8;
      left = Math.max(8, Math.min(left, viewWidth - 8 - width));
      var bottom = row ? Math.round(window.innerHeight - row.top + 8) : 72;
      var room = row ? Math.round(row.top - 12) : Math.round(window.innerHeight - 80);
      if (!reportedGeometry) {
        reportedGeometry = true;
        report('panel-geometry', { width: width, left: left, column: row ? Math.round(row.column) : 0, colLeft: row ? Math.round(row.colLeft) : 0, rowLeft: row ? Math.round(row.left) : 0, viewport: [window.innerWidth, window.innerHeight] });
      }
      node.style.width = width + 'px';
      node.style.left = left + 'px';
      node.style.bottom = bottom + 'px';
      node.style.maxHeight = Math.max(160, room) + 'px';
    }

    // 手机 / 窄窗口（<768px，与宿主移动端断点一致）：侧边栏变成抽屉，没有
    // 头像行可以当锚点，所以面板改贴左下角、宽度自适应，内容也只留一行
    // 「临期 <合计>」。跨过阈值时位置与内容自动切换。
    function isMobileLayout() {
      return window.innerWidth < 768;
    }

    function removeStalePanels(keep) {
      var stale = document.querySelectorAll('.dcc-panel');
      for (var index = 0; index < stale.length; index += 1) {
        if (stale[index] !== keep && stale[index].parentNode) stale[index].parentNode.removeChild(stale[index]);
      }
    }

    function mountPanel() {
      removeStalePanels(null);
      var node = document.createElement('div');
      node.className = 'dcc-panel';
      node.setAttribute('role', 'region');
      node.setAttribute('aria-label', '连接器积分总览');
      document.body.appendChild(node);
      panelNode = node;
      positionPanel();
      renderPanel(node, store.get());
      var unsubscribe = store.subscribe(function (state) {
        if (panelNode === node) renderPanel(node, state);
      });
      window.addEventListener('resize', positionPanel);
      var timer = setInterval(positionPanel, 3000);
      return function () {
        unsubscribe();
        clearInterval(timer);
        window.removeEventListener('resize', positionPanel);
        if (node.parentNode) node.parentNode.removeChild(node);
        if (panelNode === node) panelNode = null;
      };
    }

    function requireStyles() {
      // 宿主提供 styles.insert（随 Client run 清理）；旧宿主上退回自己插入 <style>。
      if (typeof styles !== 'undefined' && styles && typeof styles.insert === 'function') {
        return styles.insert(CSS);
      }
      var style = document.createElement('style');
      style.setAttribute('data-dsh-plugin', 'dsh-connect-credits');
      style.textContent = CSS;
      document.head.appendChild(style);
      return function () {
        if (style.parentNode) style.parentNode.removeChild(style);
      };
    }

    return {
      inject: [],
      apply: function (ctx) {
        alive = true;
        ctxRef = ctx;
        ctx.effect(function () { return requireStyles(); }, 'dsh-connect-credits: styles');

        patch({ shown: readShownFlag() });

        ctx.effect(function () {
          function onError(event) {
            var message = event && event.message ? event.message : 'unknown error';
            var text = '页面错误: ' + String(message).slice(0, 120);
            if (store.get().lastError !== text) patch({ lastError: text });
          }
          function onRejection(event) {
            var reason = event && event.reason;
            var text = reason && reason.message ? reason.message : String(reason);
            var line = '未处理异常: ' + String(text).slice(0, 120);
            if (store.get().lastError !== line) patch({ lastError: line });
          }
          window.addEventListener('error', onError);
          window.addEventListener('unhandledrejection', onRejection);
          return function () {
            window.removeEventListener('error', onError);
            window.removeEventListener('unhandledrejection', onRejection);
          };
        }, 'dsh-connect-credits: error surface');

        ctx.effect(function () {
          refresh();
          var timer = setInterval(function () {
            if (document.visibilityState !== 'hidden') refresh();
          }, POLL_MS);
          function onVisible() {
            if (document.visibilityState !== 'hidden') refresh();
          }
          document.addEventListener('visibilitychange', onVisible);
          return function () {
            alive = false;
            clearInterval(timer);
            document.removeEventListener('visibilitychange', onVisible);
          };
        }, 'dsh-connect-credits: polling');

        ctx.effect(function () {
          var unmount = mountPanel();
          // 跨过移动端阈值时，位置与内容都要换形态，直接整块重渲染一次。
          var wasMobile = isMobileLayout();
          function onResize() {
            var nowMobile = isMobileLayout();
            if (nowMobile !== wasMobile) {
              wasMobile = nowMobile;
              if (panelNode) renderPanel(panelNode, store.get());
            }
          }
          window.addEventListener('resize', onResize);
          return function () {
            window.removeEventListener('resize', onResize);
            unmount();
          };
        }, 'dsh-connect-credits: panel');

        report('apply', {
          version: BUILD,
          mounted: !!panelNode,
          connection: connectionOf() !== null
        });
      }
    };
  }
});
