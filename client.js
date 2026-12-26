window.__ModuleLoader__.load({
  id: 'dsh-connect-credits',
  factory(require) {
    var BUILD = '1.14.12';
    // React 只用于 DSH 设置窗口的「积分总览」页与侧栏槽位迷你卡。
    var React = null;
    try { React = require('react'); } catch (error) { /* 老宿主没有 React：不注册设置页 */ }
    var STORAGE_KEY = 'dsh-connect-credits:shown';
    // 移动端面板可以拖着走，位置按「视口宽高占比」存，换设备/横竖屏都不会飘出屏幕。
    var POSITION_KEY = 'dsh-connect-credits:position';
    var KEYWORD_KEY = 'dsh-connect-credits:keywords';
    var FEATURE_KEY = 'dsh-connect-credits:features';
    var POCKET_APP_URL = 'https://github.com/yekz/dsh-pocket-app';
    // 宿主下发的 openSettings(sectionId)，由 settings.notice 桥接拿到。
    var openDshSettings = null;
    // 侧栏底部槽位迷你卡注册成功才隐藏浮动收起态；失败退回浮动版。
    var footerCardActive = false;
    var KEYWORDS_URL = '/plugins/dsh-connect-credits/keywords';
    // 大肥鱼军械库（dsh-armory）的入口档位只存在它自己的 localStorage 里，
    // Host 侧没有配置项。我们靠它判断收掉悬浮圆钮后会不会把人锁在外面。
    var ARMORY_ENTRY_KEY = 'dsh-armory/entry';
    // 上一次成功读到的积分快照：打开 App 先拿它渲染（毫秒级），后台再刷新覆盖。
    var CREDITS_CACHE_KEY = 'dsh-connect-credits:cache';
    var POLL_MS = 30000;
    var FETCH_TIMEOUT_MS = 10000;
    // ═══════════════════════════════════════════════════════════════════════
    // i18n 单源：所有用户可见文案只在这里定义，语言只跟随 DSH locale。
    // 工具与测试按下面两行标记切出本段（tools/gen-locales.mjs），标记不要改。
    // >>> dcc-i18n-catalog
    /** 注册给 DSH locale 的命名空间。 */
    var I18N_NS = 'credits';
    /** 插件完整支持的语言；顺序即设置页页头切换顺序。 */
    var I18N_LOCALES = ["zh","en","ja","ko","ru","hi","es","fr","ar","bn","pt","ur","id","de","tr"];
    /** 缺译文时回退的语言。 */
    var I18N_FALLBACK = 'zh';
    /** 从右往左书写的语言。 */
    var I18N_RTL = ['ar', 'ur'];
    /** 语言自身的名称（用该语言书写），用于 title / aria-label。 */
    var I18N_LABELS = {
      zh: "中文",
      en: "English",
      ja: "日本語",
      ko: "한국어",
      ru: "Русский",
      hi: "हिन्दी",
      es: "Español",
      fr: "Français",
      ar: "العربية",
      bn: "বাংলা",
      pt: "Português",
      ur: "اردو",
      id: "Bahasa Indonesia",
      de: "Deutsch",
      tr: "Türkçe",
    };
    /** 页头一键切换用的短标签。 */
    var I18N_SHORT = {
      zh: "中",
      en: "EN",
      ja: "日",
      ko: "한",
      ru: "RU",
      hi: "HI",
      es: "ES",
      fr: "FR",
      ar: "AR",
      bn: "BN",
      pt: "PT",
      ur: "UR",
      id: "ID",
      de: "DE",
      tr: "TR",
    };
    /** 当前 DSH locale 服务；apply() 注入，未注入时按中文渲染。 */
    var localeRuntime = null;
    /** 词典：locale -> 扁平 key。zh 是回退母版。 */
    var I18N = {
      zh: {
        "channel.doubao": "豆包",
        "channel.minimaxCode": "MiniMax Code",
        "channel.qwenwork": "千问办公",
        "channel.qwenworkIntl": "千问办公国际版",
        "channel.qoderConnect": "Qoder 连接器",
        "channel.qoderConnectIntl": "Qoder 连接器国际版",
        "goReset.in": "{countdown} 重置",
        "goReset.now": "即将重置",
        "host.account": "账号",
        "host.accountAlt": "账户",
        "host.collapseSidebar": "收起侧边栏",
        "host.openSidebar": "打开侧边栏",
        "host.right": "右侧",
        "host.settings": "设置",
        "image.close": "关闭",
        "image.copied": "已复制图片",
        "image.copy": "复制图片",
        "image.copyFailed": "复制失败，可改用下载",
        "image.download": "下载图片",
        "image.downloadStarted": "已开始下载",
        "image.insert": "插入输入框",
        "image.insertFailed": "插入失败，可改用复制",
        "image.insertRejected": "输入框这会儿不收图，稍后再试或先复制",
        "image.inserted": "已插入输入框",
        "image.next": "下一张",
        "image.prev": "上一张",
        "image.session": "会话图片",
        "image.sessionN": "会话图片 {n}",
        "limit.busyBusy": "轻微拥堵",
        "limit.busyCongested": "极度拥堵",
        "limit.busyTitle": "上游报的拥堵档位：{level}",
        "limit.busyUnavailable": "不可用",
        "limit.model": "这台模型：{model}",
        "limit.modelBusy": "拥堵",
        "limit.modelMany": "这台模型上 {n} 个账号都被限流",
        "limit.modelManyUntil": "这台模型上 {n} 个账号都被限流，最早 {time} 恢复",
        "limit.modelOne": "探测过的账号在这台模型上被限流",
        "limit.modelOneUntil": "探测过的账号在这台模型上被限流，最早 {time} 恢复",
        "limit.outOfCredit": "耗尽",
        "limit.queue": "队列 {n}",
        "limit.queued": "排队",
        "limit.rateLimited": "限流",
        "limit.resetAt": "{time} 重置（{countdown}后）",
        "limit.sourceWide": "这个渠道的 {n} 个会员账号都不可用",
        "limit.sourceWideUntil": "这个渠道的 {n} 个会员账号都不可用，最早 {time} 恢复",
        "ofm.buddy": "WorkBuddy 国内版",
        "ofm.qodercn": "Qoder 中国版",
        "ofm.workbuddy": "WorkBuddy 国际版",
        "org.alibaba": "阿里",
        "org.bytedance": "字节",
        "org.huawei": "华为云",
        "org.iflytek": "讯飞",
        "org.sensetime": "商汤",
        "org.tencent": "腾讯",
        "org.youdao": "有道",
        "org.zhipu": "智谱",
        "panel.accountsCount": "账号 {n}",
        "panel.aria": "连接器积分总览",
        "panel.colChannel": "渠道 · 账号",
        "panel.colCredits": "积分",
        "panel.colExpiring": "临期",
        "panel.collapse": "收起",
        "panel.credits": "积分",
        "panel.currentAccount": "当前账号",
        "panel.currentInUse": "当前使用中",
        "panel.expand": "展开",
        "panel.expandOverview": "展开积分总览",
        "panel.expiringFull": "即将过期积分",
        "panel.expiringShort": "临期",
        "panel.expiringUnknown": "即将过期积分（连接器没给这个账号的临期读数）",
        "panel.footPhone": "在手机上查看使用 ↗",
        "panel.footUpdated": "更新 {time} · v{version}",
        "panel.freeModel": "免模型渠道：{reason}",
        "panel.freeModelUnavailable": "不可用",
        "panel.gear": "积分总览设置",
        "panel.goUpdated": "{time} 更新",
        "panel.goUsed": "{label}已用 {percent}%",
        "panel.groupAccounts": "{label} · 账号 {n}",
        "panel.groupExpiring": "账号 {n} · 即将过期 {value}",
        "panel.groupTotal": "账号 {n} · 合计 {value}",
        "panel.limited": "限",
        "panel.limitedAllHint": "当前被限流、拥堵或排队的账号 {n}（这些渠道已经没有可用账号）",
        "panel.limitedCount": "{n} 限流",
        "panel.limitedFor": "限{countdown}",
        "panel.limitedGroup": "当前被限流或排队的账号 {n}",
        "panel.limitedHint": "当前被限流、拥堵或排队的账号 {n}",
        "panel.limitedTitle": "{label} · 被限流或排队的会员账号 {n}",
        "panel.limitedTitleUntil": "{label} · 被限流或排队的会员账号 {n}，最早 {time} 解除",
        "panel.loading": "正在读取",
        "panel.loadingExpiring": "正在读取临期积分",
        "panel.loadingGoQuota": "正在读取三窗口额度",
        "panel.member": "会员账号",
        "panel.mobileExpand": "点击展开积分明细",
        "panel.monthlyHigh": "月度额度已用 {percent}%",
        "panel.noAccounts": "没有读到账号",
        "panel.noCredits": "还没有读到积分",
        "panel.noExpiring": "没有临期积分",
        "panel.notRead": "未读到",
        "panel.notSelected": "未选中",
        "panel.phone": "在手机上使用 DSH",
        "panel.refresh": "刷新积分",
        "panel.title": "积分总览",
        "panel.totalExpiringAll": "全部渠道合计即将过期 {value}",
        "panel.totalLoading": "正在读取",
        "panel.unnamedAccount": "未命名账号",
        "panel.usable": "可用{n}",
        "panel.usableTitle": "{label} · 还能用的会员账号 {n}",
        "plugin.doubao": "豆包连接器",
        "plugin.freeModel": "免费模型渠道包",
        "plugin.minimaxCode": "MiniMax Code 连接器",
        "plugin.opencodeGo": "OpenCode Go",
        "plugin.qoder": "Qoder 连接器",
        "plugin.qoderConnect": "Qoder 连接器（masknull）",
        "plugin.qwenwork": "千问办公连接器",
        "plugin.trae": "Trae 连接器",
        "plugin.workbuddy": "WorkBuddy 连接器",
        "reason.balanceFailed": "余额读取失败",
        "reason.balanceTimeout": "余额读取超时",
        "reason.channelStatus": "渠道状态响应缺字段",
        "reason.creditsUnavailable": "积分不可用",
        "reason.doubaoMissing": "未安装豆包连接器（dsh-connect-doubao）",
        "reason.exhausted": "可用额度已耗尽",
        "reason.expiryAt": "最近一批积分 {time} 到期",
        "reason.expiryMonth": "30 天内到期 {value}",
        "reason.http": "HTTP {status}",
        "reason.minimaxCodeMissing": "未安装 MiniMax Code 连接器（dsh-connect-minimaxcode）",
        "reason.minimaxCodeExpired": "MiniMax Code 登录已过期，请打开桌面 App 重新登录",
        "reason.qoderConnectMissing": "未安装 Qoder 连接器（dsh-qoder-connect）",
        "reason.qoderUnlimited": "不限量",
        "reason.noAccount": "未返回账号",
        "reason.noConnection": "宿主未提供连接服务",
        "reason.notRead": "未读取",
        "reason.quotaReset": "额度 {time} 重置",
        "reason.quotaUnavailable": "额度不可用",
        "reason.qwenworkMissing": "未安装千问办公连接器（dsh-qwenwork-connect）",
        "reason.readFailed": "读取失败",
        "reason.rejected": "调用被拒绝",
        "reason.signedOut": "未登录",
        "reason.stale": "积分读数可能不是最新的",
        "reason.statusUnavailable": "状态不可用",
        "reason.timeout": "读取超时",
        "reason.unreadable": "无法读取",
        "region.cn": "国内",
        "region.cnShort": "国内",
        "region.intl": "国际",
        "region.intlShort": "国际",
        "settings.enable": "启用",
        "settings.features": "功能开关",
        "settings.footnote": "配置仅保存在本机 DSH · 桌面与手机共用同一份配置",
        "settings.group": "第 {n} 组",
        "settings.guide": "需要接入其他的连接器？把这个指南给你的 AI 看 ↗",
        "settings.imageStrip": "会话图片条",
        "settings.imageStripDesc": "在输入框上方并排显示当前会话产出的图片。",
        "settings.introAfter": "，不会上传到任何服务。",
        "settings.introBefore": "控制积分面板上的功能显示，以及模型列表里的关键词着色。设置保存在",
        "settings.keyword": "模型关键词高亮",
        "settings.keywordDesc": "按词表给模型列表里的模型名着色。",
        "settings.keywordHint": "词表用逗号、换行或顿号分隔，不区分大小写；命中片段会在模型名里着色。桌面与手机共用同一份配置。",
        "settings.keywordPlaceholder": "例如：flash, pro, 免费",
        "settings.language": "语言",
        "settings.local": "本机 DSH",
        "settings.overview": "概览",
        "settings.plugins": "插件状态",
        "settings.pluginsHint": "积分数据来自下列插件。未安装时只隐藏对应渠道，不会报错。",
        "settings.pluginsOff": "未安装",
        "settings.pluginsOn": "已启用",
        "settings.pluginsRead": "未读到",
        "settings.pocketDesc": "dsh-pocket-app — 手机上无缝同步使用 DSH 与积分，设置一次两端生效。",
        "settings.pocketTitle": "把 DSH 装进口袋",
        "settings.wordCount": "{n} 个词",
        "tag.discount": "{value} 折",
        "tag.discountTitle": "闲时/活动折扣：按 {value} 折计费",
        "tag.discountTitleWindow": "闲时/活动折扣：按 {value} 折计费（{window}）",
        "tag.free": "免费",
        "tag.freeTitle": "该模型当前按 0 倍率计费",
        "tag.limitedDiscount": "限时 {value} 折",
        "tag.offPeakDiscount": "闲时 {value} 折",
        "tooltip.credits": "积分 {value}",
        "tooltip.expiring": "即将过期 {value}",
        "tooltip.expiringAmong": "其中 {value} 即将过期",
        "tooltip.providerAccounts": "账号 {n}",
        "window.monthly": "每月",
        "window.rolling": "5 小时",
        "window.weekly": "每周",
      },
      en: {
        "channel.doubao": "Doubao",
        "channel.minimaxCode": "MiniMax Code",
        "channel.qwenwork": "Qwen Work",
        "channel.qwenworkIntl": "Qwen Work International",
        "channel.qoderConnect": "Qoder Connect",
        "channel.qoderConnectIntl": "Qoder Connect Global",
        "goReset.in": "Resets in {countdown}",
        "goReset.now": "Resetting soon",
        "host.account": "Account",
        "host.accountAlt": "Profile",
        "host.collapseSidebar": "Collapse sidebar",
        "host.openSidebar": "Open sidebar",
        "host.right": "right",
        "host.settings": "Settings",
        "image.close": "Close",
        "image.copied": "Image copied",
        "image.copy": "Copy image",
        "image.copyFailed": "Copy failed, try downloading instead",
        "image.download": "Download image",
        "image.downloadStarted": "Download started",
        "image.insert": "Insert into composer",
        "image.insertFailed": "Insert failed, try copying instead",
        "image.insertRejected": "The composer is not accepting images right now; retry later or copy instead",
        "image.inserted": "Inserted into composer",
        "image.next": "Next",
        "image.prev": "Previous",
        "image.session": "Session image",
        "image.sessionN": "Session image {n}",
        "limit.busyBusy": "Light congestion",
        "limit.busyCongested": "Heavily congested",
        "limit.busyTitle": "Upstream congestion level: {level}",
        "limit.busyUnavailable": "Unavailable",
        "limit.model": "this model: {model}",
        "limit.modelBusy": "Congested",
        "limit.modelMany": "All {n} accounts are rate-limited on this model",
        "limit.modelManyUntil": "All {n} accounts are rate-limited on this model, earliest recovery {time}",
        "limit.modelOne": "Probed accounts are rate-limited on this model",
        "limit.modelOneUntil": "Probed accounts are rate-limited on this model, earliest recovery {time}",
        "limit.outOfCredit": "Exhausted",
        "limit.queue": "Queue {n}",
        "limit.queued": "Queued",
        "limit.rateLimited": "Rate limited",
        "limit.resetAt": "resets {time} (in {countdown})",
        "limit.sourceWide": "No member account on this channel is usable ({n})",
        "limit.sourceWideUntil": "No member account on this channel is usable ({n}), earliest recovery {time}",
        "ofm.buddy": "WorkBuddy (China)",
        "ofm.qodercn": "Qoder (China)",
        "ofm.workbuddy": "WorkBuddy (International)",
        "org.alibaba": "Alibaba",
        "org.bytedance": "ByteDance",
        "org.huawei": "Huawei Cloud",
        "org.iflytek": "iFlytek",
        "org.sensetime": "SenseTime",
        "org.tencent": "Tencent",
        "org.youdao": "NetEase Youdao",
        "org.zhipu": "Zhipu",
        "panel.accountsCount": "Accounts: {n}",
        "panel.aria": "Connector credits overview",
        "panel.colChannel": "Channel · Account",
        "panel.colCredits": "Credits",
        "panel.colExpiring": "Expiring",
        "panel.collapse": "Collapse",
        "panel.credits": "Credits",
        "panel.currentAccount": "Current account",
        "panel.currentInUse": "In use",
        "panel.expand": "Expand",
        "panel.expandOverview": "Expand credits overview",
        "panel.expiringFull": "Expiring credits",
        "panel.expiringShort": "Expiring",
        "panel.expiringUnknown": "Expiring credits (this account has no expiring reading)",
        "panel.footPhone": "Use DSH on your phone ↗",
        "panel.footUpdated": "Updated {time} · v{version}",
        "panel.freeModel": "Free-model channels: {reason}",
        "panel.freeModelUnavailable": "unavailable",
        "panel.gear": "Credits overview settings",
        "panel.goUpdated": "Updated {time}",
        "panel.goUsed": "{label} used {percent}%",
        "panel.groupAccounts": "{label} · Accounts: {n}",
        "panel.groupExpiring": "Accounts: {n} · Expiring {value}",
        "panel.groupTotal": "Accounts: {n} · Total {value}",
        "panel.limited": "Lim",
        "panel.limitedAllHint": "Limited, congested or queued accounts: {n} (no usable account on these channels)",
        "panel.limitedCount": "{n} limited",
        "panel.limitedFor": "Lim {countdown}",
        "panel.limitedGroup": "Limited or queued accounts: {n}",
        "panel.limitedHint": "Limited, congested or queued accounts: {n}",
        "panel.limitedTitle": "{label} · limited or queued member accounts: {n}",
        "panel.limitedTitleUntil": "{label} · limited or queued member accounts: {n}, earliest {time}",
        "panel.loading": "Loading",
        "panel.loadingExpiring": "Loading expiring credits",
        "panel.loadingGoQuota": "Loading three-window quota",
        "panel.member": "Member account",
        "panel.mobileExpand": "Tap to expand credits",
        "panel.monthlyHigh": "Monthly quota used {percent}%",
        "panel.noAccounts": "No accounts found",
        "panel.noCredits": "No credits yet",
        "panel.noExpiring": "No expiring credits",
        "panel.notRead": "Not read",
        "panel.notSelected": "Not selected",
        "panel.phone": "Use DSH on your phone",
        "panel.refresh": "Refresh credits",
        "panel.title": "Credits overview",
        "panel.totalExpiringAll": "All channels expiring: {value}",
        "panel.totalLoading": "Loading",
        "panel.unnamedAccount": "Unnamed account",
        "panel.usable": "Open {n}",
        "panel.usableTitle": "{label} · open member accounts: {n}",
        "plugin.doubao": "Doubao connector",
        "plugin.freeModel": "Free-model channel pack",
        "plugin.minimaxCode": "MiniMax Code connector",
        "plugin.opencodeGo": "OpenCode Go",
        "plugin.qoder": "Qoder connector",
        "plugin.qoderConnect": "Qoder connector (masknull)",
        "plugin.qwenwork": "Qwen Work connector",
        "plugin.trae": "Trae connector",
        "plugin.workbuddy": "WorkBuddy connector",
        "reason.balanceFailed": "Balance read failed",
        "reason.balanceTimeout": "Balance read timed out",
        "reason.channelStatus": "Channel status response is missing fields",
        "reason.creditsUnavailable": "Credits unavailable",
        "reason.doubaoMissing": "Doubao connector not installed (dsh-connect-doubao)",
        "reason.exhausted": "Available quota exhausted",
        "reason.expiryAt": "Next credits expire {time}",
        "reason.expiryMonth": "{value} expires within 30 days",
        "reason.http": "HTTP {status}",
        "reason.minimaxCodeMissing": "MiniMax Code connector not installed (dsh-connect-minimaxcode)",
        "reason.minimaxCodeExpired": "MiniMax Code sign-in expired — reopen the desktop app to sign in again",
        "reason.qoderConnectMissing": "Qoder connector not installed (dsh-qoder-connect)",
        "reason.qoderUnlimited": "Unlimited",
        "reason.noAccount": "No account returned",
        "reason.noConnection": "Host connection service unavailable",
        "reason.notRead": "Not read",
        "reason.quotaReset": "Quota resets {time}",
        "reason.quotaUnavailable": "Quota unavailable",
        "reason.qwenworkMissing": "Qwen Work connector not installed (dsh-qwenwork-connect)",
        "reason.readFailed": "Read failed",
        "reason.rejected": "Call rejected",
        "reason.signedOut": "Signed out",
        "reason.stale": "Credit reading may be out of date",
        "reason.statusUnavailable": "Status unavailable",
        "reason.timeout": "Read timed out",
        "reason.unreadable": "Unable to read",
        "region.cn": "Mainland China",
        "region.cnShort": "CN",
        "region.intl": "International",
        "region.intlShort": "INT",
        "settings.enable": "Enable",
        "settings.features": "Features",
        "settings.footnote": "Stored on this machine only · desktop and phone share one configuration",
        "settings.group": "Group {n}",
        "settings.guide": "Need another connector? Show this guide to your AI ↗",
        "settings.imageStrip": "Session image strip",
        "settings.imageStripDesc": "Shows images produced in this session above the composer, side by side.",
        "settings.introAfter": "and never uploaded.",
        "settings.introBefore": "Controls which panel features are shown and the keyword coloring in the model list. Settings are stored on",
        "settings.keyword": "Model keyword highlighting",
        "settings.keywordDesc": "Colors model names in the model list by your keyword lists.",
        "settings.keywordHint": "Separate words with commas, newlines or the Chinese enumeration comma; matching is case-insensitive and matches are colored in model names. Desktop and phone share one configuration.",
        "settings.keywordPlaceholder": "e.g. flash, pro, free",
        "settings.language": "Language",
        "settings.local": "this machine",
        "settings.overview": "Overview",
        "settings.plugins": "Plugin status",
        "settings.pluginsHint": "Credits come from the plugins below. Missing ones only hide their channels; no errors are raised.",
        "settings.pluginsOff": "Not installed",
        "settings.pluginsOn": "Enabled",
        "settings.pluginsRead": "Not read",
        "settings.pocketDesc": "dsh-pocket-app — sync DSH and credits to your phone; set it once for both ends.",
        "settings.pocketTitle": "Put DSH in your pocket",
        "settings.wordCount": "Words: {n}",
        "tag.discount": "{value}",
        "tag.discountTitle": "Off-peak/promo discount: {value}",
        "tag.discountTitleWindow": "Off-peak/promo discount: {value} ({window})",
        "tag.free": "Free",
        "tag.freeTitle": "This model is billed at 0× right now",
        "tag.limitedDiscount": "Limited-time {value}",
        "tag.offPeakDiscount": "Off-peak {value}",
        "tooltip.credits": "Credits {value}",
        "tooltip.expiring": "Expiring {value}",
        "tooltip.expiringAmong": "{value} of it expiring",
        "tooltip.providerAccounts": "Accounts: {n}",
        "window.monthly": "Monthly",
        "window.rolling": "5 hours",
        "window.weekly": "Weekly",
      },
      ja: {
        "channel.doubao": "Doubao",
        "channel.minimaxCode": "MiniMax Code",
        "channel.qwenwork": "Qwen Work",
        "channel.qwenworkIntl": "Qwen Work International",
        "channel.qoderConnect": "Qoder コネクター",
        "channel.qoderConnectIntl": "Qoder コネクター国際版",
        "goReset.in": "{countdown}後にリセット",
        "goReset.now": "まもなくリセット",
        "host.account": "アカウント",
        "host.accountAlt": "プロフィール",
        "host.collapseSidebar": "サイドバーを折りたたむ",
        "host.openSidebar": "サイドバーを開く",
        "host.right": "右",
        "host.settings": "設定",
        "image.close": "閉じる",
        "image.copied": "画像をコピーしました",
        "image.copy": "画像をコピー",
        "image.copyFailed": "コピーに失敗しました。ダウンロードをお試しください",
        "image.download": "画像をダウンロード",
        "image.downloadStarted": "ダウンロードを開始しました",
        "image.insert": "入力欄に挿入",
        "image.insertFailed": "挿入に失敗しました。コピーをお試しください",
        "image.insertRejected": "入力欄は現在画像を受け付けません。後で再試行するか、コピーしてください",
        "image.inserted": "入力欄に挿入しました",
        "image.next": "次へ",
        "image.prev": "前へ",
        "image.session": "セッション画像",
        "image.sessionN": "セッション画像 {n}",
        "limit.busyBusy": "やや混雑",
        "limit.busyCongested": "非常に混雑",
        "limit.busyTitle": "上流の混雑レベル：{level}",
        "limit.busyUnavailable": "利用不可",
        "limit.model": "このモデル：{model}",
        "limit.modelBusy": "混雑",
        "limit.modelMany": "このモデルでは {n} アカウントすべてがレート制限中",
        "limit.modelManyUntil": "このモデルでは {n} アカウントすべてがレート制限中、最短 {time} に復旧",
        "limit.modelOne": "確認済みのアカウントがこのモデルでレート制限中",
        "limit.modelOneUntil": "確認済みのアカウントがこのモデルでレート制限中、最短 {time} に復旧",
        "limit.outOfCredit": "使い切り",
        "limit.queue": "キュー {n}",
        "limit.queued": "待機中",
        "limit.rateLimited": "レート制限",
        "limit.resetAt": "{time} にリセット（{countdown}後）",
        "limit.sourceWide": "このチャネルの会員アカウントはすべて利用不可（{n}）",
        "limit.sourceWideUntil": "このチャネルの会員アカウントはすべて利用不可（{n}）、最短 {time} に復旧",
        "ofm.buddy": "WorkBuddy（中国版）",
        "ofm.qodercn": "Qoder（中国版）",
        "ofm.workbuddy": "WorkBuddy（国際版）",
        "org.alibaba": "Alibaba",
        "org.bytedance": "ByteDance",
        "org.huawei": "Huawei Cloud",
        "org.iflytek": "iFlytek",
        "org.sensetime": "SenseTime",
        "org.tencent": "Tencent",
        "org.youdao": "NetEase Youdao",
        "org.zhipu": "Zhipu",
        "panel.accountsCount": "アカウント: {n}",
        "panel.aria": "コネクターのクレジット概要",
        "panel.colChannel": "チャネル・アカウント",
        "panel.colCredits": "クレジット",
        "panel.colExpiring": "期限間近",
        "panel.collapse": "折りたたむ",
        "panel.credits": "クレジット",
        "panel.currentAccount": "現在のアカウント",
        "panel.currentInUse": "使用中",
        "panel.expand": "展開",
        "panel.expandOverview": "クレジット概要を展開",
        "panel.expiringFull": "失効間近のクレジット",
        "panel.expiringShort": "期限間近",
        "panel.expiringUnknown": "失効間近のクレジット（このアカウントの失効データなし）",
        "panel.footPhone": "スマホで DSH を使う ↗",
        "panel.footUpdated": "更新 {time} · v{version}",
        "panel.freeModel": "無料モデルチャネル：{reason}",
        "panel.freeModelUnavailable": "利用不可",
        "panel.gear": "クレジット概要の設定",
        "panel.goUpdated": "{time} 更新",
        "panel.goUsed": "{label} 使用率 {percent}%",
        "panel.groupAccounts": "{label} · アカウント: {n}",
        "panel.groupExpiring": "アカウント: {n} · 期限間近 {value}",
        "panel.groupTotal": "アカウント: {n} · 合計 {value}",
        "panel.limited": "制限",
        "panel.limitedAllHint": "制限中・混雑・待機のアカウント: {n}（これらのチャネルに使えるアカウントなし）",
        "panel.limitedCount": "{n} 制限",
        "panel.limitedFor": "制限 {countdown}",
        "panel.limitedGroup": "制限中または待機中のアカウント: {n}",
        "panel.limitedHint": "制限中・混雑・待機のアカウント: {n}",
        "panel.limitedTitle": "{label} · 制限または待機中の会員アカウント: {n}",
        "panel.limitedTitleUntil": "{label} · 制限または待機中の会員アカウント: {n}、最短 {time}",
        "panel.loading": "読み込み中",
        "panel.loadingExpiring": "失効間近のクレジットを読み込み中",
        "panel.loadingGoQuota": "3 つの枠のクォータを読み込み中",
        "panel.member": "会員アカウント",
        "panel.mobileExpand": "タップしてクレジットを表示",
        "panel.monthlyHigh": "月間クォータ使用率 {percent}%",
        "panel.noAccounts": "アカウントなし",
        "panel.noCredits": "クレジットなし",
        "panel.noExpiring": "失効間近のクレジットなし",
        "panel.notRead": "未取得",
        "panel.notSelected": "未選択",
        "panel.phone": "スマホで DSH を使う",
        "panel.refresh": "クレジットを更新",
        "panel.title": "クレジット概要",
        "panel.totalExpiringAll": "全チャネルの失効間近合計: {value}",
        "panel.totalLoading": "読み込み中",
        "panel.unnamedAccount": "名称未設定のアカウント",
        "panel.usable": "可用 {n}",
        "panel.usableTitle": "{label} · 利用可能な会員アカウント: {n}",
        "plugin.doubao": "Doubao コネクター",
        "plugin.freeModel": "無料モデルチャネルパック",
        "plugin.minimaxCode": "MiniMax Code コネクター",
        "plugin.opencodeGo": "OpenCode Go",
        "plugin.qoder": "Qoder コネクター",
        "plugin.qoderConnect": "Qoder コネクター（masknull）",
        "plugin.qwenwork": "Qwen Work コネクター",
        "plugin.trae": "Trae コネクター",
        "plugin.workbuddy": "WorkBuddy コネクター",
        "reason.balanceFailed": "残高の取得に失敗",
        "reason.balanceTimeout": "残高の取得がタイムアウト",
        "reason.channelStatus": "チャネル状態の応答に項目が不足",
        "reason.creditsUnavailable": "クレジットは利用不可",
        "reason.doubaoMissing": "Doubao コネクター未インストール（dsh-connect-doubao）",
        "reason.exhausted": "利用可能なクォータを使い切り",
        "reason.expiryAt": "次回のクレジット失効 {time}",
        "reason.expiryMonth": "30 日以内に {value} が失効",
        "reason.http": "HTTP {status}",
        "reason.minimaxCodeMissing": "MiniMax Code コネクター未インストール（dsh-connect-minimaxcode）",
        "reason.minimaxCodeExpired": "MiniMax Code のログインが期限切れです。デスクトップアプリを開き直して再ログインしてください",
        "reason.qoderConnectMissing": "Qoder コネクター未インストール（dsh-qoder-connect）",
        "reason.qoderUnlimited": "無制限",
        "reason.noAccount": "アカウントが返されない",
        "reason.noConnection": "ホストの接続サービスが利用不可",
        "reason.notRead": "未取得",
        "reason.quotaReset": "クォータは {time} にリセット",
        "reason.quotaUnavailable": "クォータは利用不可",
        "reason.qwenworkMissing": "Qwen Work コネクター未インストール（dsh-qwenwork-connect）",
        "reason.readFailed": "取得に失敗",
        "reason.rejected": "呼び出しが拒否された",
        "reason.signedOut": "未ログイン",
        "reason.stale": "クレジットの値が最新でない可能性",
        "reason.statusUnavailable": "ステータスは利用不可",
        "reason.timeout": "取得がタイムアウト",
        "reason.unreadable": "読み取れません",
        "region.cn": "中国本土",
        "region.cnShort": "中国",
        "region.intl": "海外",
        "region.intlShort": "海外",
        "settings.enable": "有効化",
        "settings.features": "機能",
        "settings.footnote": "この端末にのみ保存 · デスクトップとスマホで同じ設定を共有",
        "settings.group": "グループ {n}",
        "settings.guide": "別のコネクターが必要ですか？このガイドを AI に見せてください ↗",
        "settings.imageStrip": "セッション画像バー",
        "settings.imageStripDesc": "このセッションで生成された画像を入力欄の上に並べて表示します。",
        "settings.introAfter": "にのみ保存され、アップロードされません。",
        "settings.introBefore": "パネルの表示機能とモデル一覧のキーワード着色を制御します。設定は",
        "settings.keyword": "モデルキーワードのハイライト",
        "settings.keywordDesc": "キーワード一覧に従ってモデル一覧のモデル名を着色します。",
        "settings.keywordHint": "キーワードはカンマ、改行、読点で区切ります。大文字と小文字は区別せず、一致した部分がモデル名の中で着色されます。デスクトップとスマホで同じ設定を共有します。",
        "settings.keywordPlaceholder": "例: flash, pro, free",
        "settings.language": "言語",
        "settings.local": "この端末",
        "settings.overview": "概要",
        "settings.plugins": "プラグインの状態",
        "settings.pluginsHint": "クレジットは以下のプラグインから取得します。未導入のものは対応チャネルを隠すだけで、エラーにはなりません。",
        "settings.pluginsOff": "未インストール",
        "settings.pluginsOn": "有効",
        "settings.pluginsRead": "未取得",
        "settings.pocketDesc": "dsh-pocket-app — DSH とクレジットをスマホに同期。一度設定すれば両端に反映されます。",
        "settings.pocketTitle": "DSH をポケットに",
        "settings.wordCount": "語数: {n}",
        "tag.discount": "{value}",
        "tag.discountTitle": "閑散時間/キャンペーン割引: {value}",
        "tag.discountTitleWindow": "閑散時間/キャンペーン割引: {value}（{window}）",
        "tag.free": "無料",
        "tag.freeTitle": "このモデルは現在 0 倍で課金されます",
        "tag.limitedDiscount": "期間限定 {value}",
        "tag.offPeakDiscount": "閑散時間 {value}",
        "tooltip.credits": "クレジット {value}",
        "tooltip.expiring": "期限間近 {value}",
        "tooltip.expiringAmong": "うち {value} が期限間近",
        "tooltip.providerAccounts": "アカウント: {n}",
        "window.monthly": "月間",
        "window.rolling": "5 時間",
        "window.weekly": "週間",
      },
      ko: {
        "channel.doubao": "Doubao",
        "channel.minimaxCode": "MiniMax Code",
        "channel.qwenwork": "Qwen Work",
        "channel.qwenworkIntl": "Qwen Work International",
        "channel.qoderConnect": "Qoder 커넥터",
        "channel.qoderConnectIntl": "Qoder 커넥터 국제판",
        "goReset.in": "{countdown} 후 재설정",
        "goReset.now": "곧 재설정",
        "host.account": "계정",
        "host.accountAlt": "프로필",
        "host.collapseSidebar": "사이드바 접기",
        "host.openSidebar": "사이드바 열기",
        "host.right": "오른쪽",
        "host.settings": "설정",
        "image.close": "닫기",
        "image.copied": "이미지 복사됨",
        "image.copy": "이미지 복사",
        "image.copyFailed": "복사하지 못했습니다. 대신 다운로드해 보세요",
        "image.download": "이미지 다운로드",
        "image.downloadStarted": "다운로드 시작됨",
        "image.insert": "입력창에 삽입",
        "image.insertFailed": "삽입하지 못했습니다. 대신 복사해 보세요",
        "image.insertRejected": "지금은 입력창에서 이미지를 받지 않습니다. 나중에 다시 시도하거나 복사하세요",
        "image.inserted": "입력창에 삽입됨",
        "image.next": "다음",
        "image.prev": "이전",
        "image.session": "세션 이미지",
        "image.sessionN": "세션 이미지 {n}",
        "limit.busyBusy": "약간 혼잡",
        "limit.busyCongested": "매우 혼잡",
        "limit.busyTitle": "업스트림 혼잡도: {level}",
        "limit.busyUnavailable": "사용 불가",
        "limit.model": "이 모델: {model}",
        "limit.modelBusy": "혼잡",
        "limit.modelMany": "이 모델에서 계정 {n}개가 모두 속도 제한 중",
        "limit.modelManyUntil": "이 모델에서 계정 {n}개가 모두 속도 제한 중, 최단 {time} 복구",
        "limit.modelOne": "확인한 계정이 이 모델에서 속도 제한 중",
        "limit.modelOneUntil": "확인한 계정이 이 모델에서 속도 제한 중, 최단 {time} 복구",
        "limit.outOfCredit": "소진됨",
        "limit.queue": "대기열 {n}",
        "limit.queued": "대기 중",
        "limit.rateLimited": "속도 제한",
        "limit.resetAt": "{time} 재설정 ({countdown} 후)",
        "limit.sourceWide": "이 채널의 멤버 계정을 모두 사용할 수 없음 ({n})",
        "limit.sourceWideUntil": "이 채널의 멤버 계정을 모두 사용할 수 없음 ({n}), 최단 {time} 복구",
        "ofm.buddy": "WorkBuddy (중국)",
        "ofm.qodercn": "Qoder (중국)",
        "ofm.workbuddy": "WorkBuddy (국제)",
        "org.alibaba": "Alibaba",
        "org.bytedance": "ByteDance",
        "org.huawei": "Huawei Cloud",
        "org.iflytek": "iFlytek",
        "org.sensetime": "SenseTime",
        "org.tencent": "Tencent",
        "org.youdao": "NetEase Youdao",
        "org.zhipu": "Zhipu",
        "panel.accountsCount": "계정: {n}",
        "panel.aria": "커넥터 크레딧 개요",
        "panel.colChannel": "채널 · 계정",
        "panel.colCredits": "크레딧",
        "panel.colExpiring": "만료 예정",
        "panel.collapse": "접기",
        "panel.credits": "크레딧",
        "panel.currentAccount": "현재 계정",
        "panel.currentInUse": "사용 중",
        "panel.expand": "펼치기",
        "panel.expandOverview": "크레딧 개요 펼치기",
        "panel.expiringFull": "만료 예정 크레딧",
        "panel.expiringShort": "만료 예정",
        "panel.expiringUnknown": "만료 예정 크레딧 (이 계정의 만료 데이터 없음)",
        "panel.footPhone": "휴대폰에서 DSH 사용 ↗",
        "panel.footUpdated": "업데이트 {time} · v{version}",
        "panel.freeModel": "무료 모델 채널: {reason}",
        "panel.freeModelUnavailable": "사용 불가",
        "panel.gear": "크레딧 개요 설정",
        "panel.goUpdated": "{time} 업데이트",
        "panel.goUsed": "{label} 사용 {percent}%",
        "panel.groupAccounts": "{label} · 계정: {n}",
        "panel.groupExpiring": "계정: {n} · 만료 예정 {value}",
        "panel.groupTotal": "계정: {n} · 합계 {value}",
        "panel.limited": "제한",
        "panel.limitedAllHint": "제한·혼잡·대기 중인 계정: {n} (이 채널에 사용 가능한 계정 없음)",
        "panel.limitedCount": "{n} 제한",
        "panel.limitedFor": "제한 {countdown}",
        "panel.limitedGroup": "제한 또는 대기 중인 계정: {n}",
        "panel.limitedHint": "제한·혼잡·대기 중인 계정: {n}",
        "panel.limitedTitle": "{label} · 제한 또는 대기 중인 멤버 계정: {n}",
        "panel.limitedTitleUntil": "{label} · 제한 또는 대기 중인 멤버 계정: {n}, 최단 {time}",
        "panel.loading": "불러오는 중",
        "panel.loadingExpiring": "만료 예정 크레딧 불러오는 중",
        "panel.loadingGoQuota": "세 구간 할당량 불러오는 중",
        "panel.member": "멤버 계정",
        "panel.mobileExpand": "탭하여 크레딧 펼치기",
        "panel.monthlyHigh": "월간 할당량 사용 {percent}%",
        "panel.noAccounts": "계정 없음",
        "panel.noCredits": "크레딧 없음",
        "panel.noExpiring": "만료 예정 크레딧 없음",
        "panel.notRead": "읽지 못함",
        "panel.notSelected": "선택 안 됨",
        "panel.phone": "휴대폰에서 DSH 사용",
        "panel.refresh": "크레딧 새로고침",
        "panel.title": "크레딧 개요",
        "panel.totalExpiringAll": "전체 채널 만료 예정: {value}",
        "panel.totalLoading": "불러오는 중",
        "panel.unnamedAccount": "이름 없는 계정",
        "panel.usable": "사용 가능 {n}",
        "panel.usableTitle": "{label} · 사용 가능한 멤버 계정: {n}",
        "plugin.doubao": "Doubao 커넥터",
        "plugin.freeModel": "무료 모델 채널 팩",
        "plugin.minimaxCode": "MiniMax Code 커넥터",
        "plugin.opencodeGo": "OpenCode Go",
        "plugin.qoder": "Qoder 커넥터",
        "plugin.qoderConnect": "Qoder 커넥터 (masknull)",
        "plugin.qwenwork": "Qwen Work 커넥터",
        "plugin.trae": "Trae 커넥터",
        "plugin.workbuddy": "WorkBuddy 커넥터",
        "reason.balanceFailed": "잔액을 읽지 못함",
        "reason.balanceTimeout": "잔액 읽기 시간 초과",
        "reason.channelStatus": "채널 상태 응답에 필드가 없음",
        "reason.creditsUnavailable": "크레딧 사용 불가",
        "reason.doubaoMissing": "Doubao 커넥터 미설치 (dsh-connect-doubao)",
        "reason.exhausted": "사용 가능한 할당량 소진",
        "reason.expiryAt": "다음 크레딧 만료 {time}",
        "reason.expiryMonth": "30일 이내 {value} 만료",
        "reason.http": "HTTP {status}",
        "reason.minimaxCodeMissing": "MiniMax Code 커넥터 미설치 (dsh-connect-minimaxcode)",
        "reason.minimaxCodeExpired": "MiniMax Code 로그인이 만료되었습니다. 데스크톱 앱을 다시 열어 로그인하세요",
        "reason.qoderConnectMissing": "Qoder 커넥터 미설치 (dsh-qoder-connect)",
        "reason.qoderUnlimited": "무제한",
        "reason.noAccount": "반환된 계정 없음",
        "reason.noConnection": "호스트 연결 서비스 사용 불가",
        "reason.notRead": "읽지 않음",
        "reason.quotaReset": "할당량 {time} 재설정",
        "reason.quotaUnavailable": "할당량 사용 불가",
        "reason.qwenworkMissing": "Qwen Work 커넥터 미설치 (dsh-qwenwork-connect)",
        "reason.readFailed": "읽기 실패",
        "reason.rejected": "호출 거부됨",
        "reason.signedOut": "로그아웃됨",
        "reason.stale": "크레딧 값이 최신이 아닐 수 있음",
        "reason.statusUnavailable": "상태 사용 불가",
        "reason.timeout": "읽기 시간 초과",
        "reason.unreadable": "읽을 수 없음",
        "region.cn": "중국 본토",
        "region.cnShort": "중국",
        "region.intl": "해외",
        "region.intlShort": "해외",
        "settings.enable": "사용",
        "settings.features": "기능",
        "settings.footnote": "이 기기에만 저장 · 데스크톱과 휴대폰이 같은 설정 공유",
        "settings.group": "그룹 {n}",
        "settings.guide": "다른 커넥터가 필요하신가요? 이 가이드를 AI에게 보여 주세요 ↗",
        "settings.imageStrip": "세션 이미지 바",
        "settings.imageStripDesc": "이 세션에서 생성된 이미지를 입력창 위에 나란히 표시합니다.",
        "settings.introAfter": "에만 저장되며 업로드되지 않습니다.",
        "settings.introBefore": "패널 기능 표시와 모델 목록의 키워드 색상을 제어합니다. 설정은",
        "settings.keyword": "모델 키워드 강조",
        "settings.keywordDesc": "키워드 목록에 따라 모델 목록의 모델 이름에 색을 입힙니다.",
        "settings.keywordHint": "키워드는 쉼표, 줄바꿈, 가운뎃점으로 구분합니다. 대소문자를 구분하지 않으며 일치하는 부분이 모델 이름에 색칠됩니다. 데스크톱과 휴대폰이 같은 설정을 공유합니다.",
        "settings.keywordPlaceholder": "예: flash, pro, free",
        "settings.language": "언어",
        "settings.local": "이 기기",
        "settings.overview": "개요",
        "settings.plugins": "플러그인 상태",
        "settings.pluginsHint": "크레딧은 아래 플러그인에서 가져옵니다. 없는 플러그인은 해당 채널만 숨기며 오류는 발생하지 않습니다.",
        "settings.pluginsOff": "미설치",
        "settings.pluginsOn": "사용 중",
        "settings.pluginsRead": "읽지 못함",
        "settings.pocketDesc": "dsh-pocket-app — DSH와 크레딧을 휴대폰으로 동기화하고, 한 번만 설정하면 양쪽에 적용됩니다.",
        "settings.pocketTitle": "DSH를 주머니에",
        "settings.wordCount": "단어: {n}",
        "tag.discount": "{value}",
        "tag.discountTitle": "한가한 시간/이벤트 할인: {value}",
        "tag.discountTitleWindow": "한가한 시간/이벤트 할인: {value} ({window})",
        "tag.free": "무료",
        "tag.freeTitle": "이 모델은 현재 0배로 과금됩니다",
        "tag.limitedDiscount": "기간 한정 {value}",
        "tag.offPeakDiscount": "한가한 시간 {value}",
        "tooltip.credits": "크레딧 {value}",
        "tooltip.expiring": "만료 예정 {value}",
        "tooltip.expiringAmong": "그중 {value} 만료 예정",
        "tooltip.providerAccounts": "계정: {n}",
        "window.monthly": "월간",
        "window.rolling": "5시간",
        "window.weekly": "주간",
      },
      ru: {
        "channel.doubao": "Doubao",
        "channel.minimaxCode": "MiniMax Code",
        "channel.qwenwork": "Qwen Work",
        "channel.qwenworkIntl": "Qwen Work International",
        "channel.qoderConnect": "Qoder Connect",
        "channel.qoderConnectIntl": "Qoder Connect Global",
        "goReset.in": "Сброс через {countdown}",
        "goReset.now": "Скоро сброс",
        "host.account": "Аккаунт",
        "host.accountAlt": "Профиль",
        "host.collapseSidebar": "Свернуть боковую панель",
        "host.openSidebar": "Открыть боковую панель",
        "host.right": "справа",
        "host.settings": "Настройки",
        "image.close": "Закрыть",
        "image.copied": "Изображение скопировано",
        "image.copy": "Копировать изображение",
        "image.copyFailed": "Не удалось скопировать. Попробуйте скачать",
        "image.download": "Скачать изображение",
        "image.downloadStarted": "Загрузка начата",
        "image.insert": "Вставить в поле ввода",
        "image.insertFailed": "Не удалось вставить. Попробуйте скопировать",
        "image.insertRejected": "Поле ввода сейчас не принимает изображения. Повторите позже или скопируйте",
        "image.inserted": "Вставлено в поле ввода",
        "image.next": "Следующее",
        "image.prev": "Предыдущее",
        "image.session": "Изображение сессии",
        "image.sessionN": "Изображение сессии {n}",
        "limit.busyBusy": "Слабая перегрузка",
        "limit.busyCongested": "Сильная перегрузка",
        "limit.busyTitle": "Перегрузка апстрима: {level}",
        "limit.busyUnavailable": "Недоступно",
        "limit.model": "эта модель: {model}",
        "limit.modelBusy": "Перегрузка",
        "limit.modelMany": "Все аккаунты ({n}) с ограничением на этой модели",
        "limit.modelManyUntil": "Все аккаунты ({n}) с ограничением на этой модели, ближайшее восстановление {time}",
        "limit.modelOne": "Проверенные аккаунты с ограничением на этой модели",
        "limit.modelOneUntil": "Проверенные аккаунты с ограничением на этой модели, ближайшее восстановление {time}",
        "limit.outOfCredit": "Исчерпано",
        "limit.queue": "Очередь {n}",
        "limit.queued": "В очереди",
        "limit.rateLimited": "Ограничено",
        "limit.resetAt": "сброс {time} (через {countdown})",
        "limit.sourceWide": "Нет доступных аккаунтов участника на этом канале ({n})",
        "limit.sourceWideUntil": "Нет доступных аккаунтов участника на этом канале ({n}), ближайшее восстановление {time}",
        "ofm.buddy": "WorkBuddy (Китай)",
        "ofm.qodercn": "Qoder (Китай)",
        "ofm.workbuddy": "WorkBuddy (Международный)",
        "org.alibaba": "Alibaba",
        "org.bytedance": "ByteDance",
        "org.huawei": "Huawei Cloud",
        "org.iflytek": "iFlytek",
        "org.sensetime": "SenseTime",
        "org.tencent": "Tencent",
        "org.youdao": "NetEase Youdao",
        "org.zhipu": "Zhipu",
        "panel.accountsCount": "Аккаунты: {n}",
        "panel.aria": "Обзор кредитов коннекторов",
        "panel.colChannel": "Канал · Аккаунт",
        "panel.colCredits": "Кредиты",
        "panel.colExpiring": "Истекают",
        "panel.collapse": "Свернуть",
        "panel.credits": "Кредиты",
        "panel.currentAccount": "Текущий аккаунт",
        "panel.currentInUse": "Используется",
        "panel.expand": "Развернуть",
        "panel.expandOverview": "Развернуть обзор кредитов",
        "panel.expiringFull": "Истекающие кредиты",
        "panel.expiringShort": "Истекают",
        "panel.expiringUnknown": "Истекающие кредиты (для этого аккаунта нет данных об истечении)",
        "panel.footPhone": "DSH на телефоне ↗",
        "panel.footUpdated": "Обновлено {time} · v{version}",
        "panel.freeModel": "Каналы бесплатных моделей: {reason}",
        "panel.freeModelUnavailable": "недоступно",
        "panel.gear": "Настройки обзора кредитов",
        "panel.goUpdated": "Обновлено {time}",
        "panel.goUsed": "{label}: использовано {percent}%",
        "panel.groupAccounts": "{label} · Аккаунты: {n}",
        "panel.groupExpiring": "Аккаунты: {n} · Истекают {value}",
        "panel.groupTotal": "Аккаунты: {n} · Всего {value}",
        "panel.limited": "Огр.",
        "panel.limitedAllHint": "Аккаунты с ограничением, перегрузкой или в очереди: {n} (на этих каналах нет доступных аккаунтов)",
        "panel.limitedCount": "{n} огр.",
        "panel.limitedFor": "Огр. {countdown}",
        "panel.limitedGroup": "Аккаунты с ограничением или в очереди: {n}",
        "panel.limitedHint": "Аккаунты с ограничением, перегрузкой или в очереди: {n}",
        "panel.limitedTitle": "{label} · аккаунты участника с ограничением или в очереди: {n}",
        "panel.limitedTitleUntil": "{label} · аккаунты участника с ограничением или в очереди: {n}, ближайшее {time}",
        "panel.loading": "Загрузка",
        "panel.loadingExpiring": "Загрузка истекающих кредитов",
        "panel.loadingGoQuota": "Загрузка квоты по трём окнам",
        "panel.member": "Аккаунт участника",
        "panel.mobileExpand": "Нажмите, чтобы развернуть кредиты",
        "panel.monthlyHigh": "Месячная квота использована на {percent}%",
        "panel.noAccounts": "Аккаунты не найдены",
        "panel.noCredits": "Кредитов пока нет",
        "panel.noExpiring": "Нет истекающих кредитов",
        "panel.notRead": "Не прочитано",
        "panel.notSelected": "Не выбрано",
        "panel.phone": "DSH на телефоне",
        "panel.refresh": "Обновить кредиты",
        "panel.title": "Обзор кредитов",
        "panel.totalExpiringAll": "Истекают по всем каналам: {value}",
        "panel.totalLoading": "Загрузка",
        "panel.unnamedAccount": "Аккаунт без имени",
        "panel.usable": "Доступно {n}",
        "panel.usableTitle": "{label} · доступные аккаунты участника: {n}",
        "plugin.doubao": "Коннектор Doubao",
        "plugin.freeModel": "Пакет каналов бесплатных моделей",
        "plugin.minimaxCode": "Коннектор MiniMax Code",
        "plugin.opencodeGo": "OpenCode Go",
        "plugin.qoder": "Коннектор Qoder",
        "plugin.qoderConnect": "Коннектор Qoder (masknull)",
        "plugin.qwenwork": "Коннектор Qwen Work",
        "plugin.trae": "Коннектор Trae",
        "plugin.workbuddy": "Коннектор WorkBuddy",
        "reason.balanceFailed": "Не удалось прочитать баланс",
        "reason.balanceTimeout": "Таймаут чтения баланса",
        "reason.channelStatus": "В ответе о состоянии канала не хватает полей",
        "reason.creditsUnavailable": "Кредиты недоступны",
        "reason.doubaoMissing": "Коннектор Doubao не установлен (dsh-connect-doubao)",
        "reason.exhausted": "Доступная квота исчерпана",
        "reason.expiryAt": "Ближайшее истечение кредитов {time}",
        "reason.expiryMonth": "в течение 30 дней истекает {value}",
        "reason.http": "HTTP {status}",
        "reason.minimaxCodeMissing": "Коннектор MiniMax Code не установлен (dsh-connect-minimaxcode)",
        "reason.minimaxCodeExpired": "Вход в MiniMax Code истёк — откройте настольное приложение и войдите снова",
        "reason.qoderConnectMissing": "Коннектор Qoder не установлен (dsh-qoder-connect)",
        "reason.qoderUnlimited": "Безлимит",
        "reason.noAccount": "Аккаунт не получен",
        "reason.noConnection": "Служба подключения хоста недоступна",
        "reason.notRead": "Не прочитано",
        "reason.quotaReset": "Квота сбросится {time}",
        "reason.quotaUnavailable": "Квота недоступна",
        "reason.qwenworkMissing": "Коннектор Qwen Work не установлен (dsh-qwenwork-connect)",
        "reason.readFailed": "Ошибка чтения",
        "reason.rejected": "Вызов отклонён",
        "reason.signedOut": "Вход не выполнен",
        "reason.stale": "Данные о кредитах могли устареть",
        "reason.statusUnavailable": "Статус недоступен",
        "reason.timeout": "Таймаут чтения",
        "reason.unreadable": "Не удаётся прочитать",
        "region.cn": "Материковый Китай",
        "region.cnShort": "КНР",
        "region.intl": "Международный",
        "region.intlShort": "INT",
        "settings.enable": "Включить",
        "settings.features": "Функции",
        "settings.footnote": "Хранится только на этом устройстве · компьютер и телефон используют одну конфигурацию",
        "settings.group": "Группа {n}",
        "settings.guide": "Нужен другой коннектор? Покажите это руководство своему ИИ ↗",
        "settings.imageStrip": "Полоса изображений сессии",
        "settings.imageStripDesc": "Показывает изображения из этой сессии над полем ввода, рядом друг с другом.",
        "settings.introAfter": "и никуда не отправляются.",
        "settings.introBefore": "Управляет отображением функций панели и подсветкой ключевых слов в списке моделей. Настройки хранятся на",
        "settings.keyword": "Подсветка ключевых слов моделей",
        "settings.keywordDesc": "Окрашивает названия моделей в списке по вашим спискам ключевых слов.",
        "settings.keywordHint": "Разделяйте слова запятыми или переводами строк; регистр не учитывается, совпадения подсвечиваются в названиях моделей. Компьютер и телефон используют одну конфигурацию.",
        "settings.keywordPlaceholder": "например: flash, pro, free",
        "settings.language": "Язык",
        "settings.local": "этом устройстве",
        "settings.overview": "Обзор",
        "settings.plugins": "Состояние плагинов",
        "settings.pluginsHint": "Кредиты берутся из плагинов ниже. Отсутствующие просто скрывают свои каналы; ошибок не возникает.",
        "settings.pluginsOff": "Не установлен",
        "settings.pluginsOn": "Включён",
        "settings.pluginsRead": "Не прочитано",
        "settings.pocketDesc": "dsh-pocket-app — синхронизирует DSH и кредиты с телефоном; настройте один раз для обеих сторон.",
        "settings.pocketTitle": "DSH в кармане",
        "settings.wordCount": "Слов: {n}",
        "tag.discount": "{value}",
        "tag.discountTitle": "Скидка в непиковые часы/по акции: {value}",
        "tag.discountTitleWindow": "Скидка в непиковые часы/по акции: {value} ({window})",
        "tag.free": "Бесплатно",
        "tag.freeTitle": "Сейчас эта модель тарифицируется с коэффициентом 0×",
        "tag.limitedDiscount": "Временно {value}",
        "tag.offPeakDiscount": "Непик {value}",
        "tooltip.credits": "Кредиты {value}",
        "tooltip.expiring": "Истекают {value}",
        "tooltip.expiringAmong": "из них истекают {value}",
        "tooltip.providerAccounts": "Аккаунты: {n}",
        "window.monthly": "Месяц",
        "window.rolling": "5 часов",
        "window.weekly": "Неделя",
      },
      hi: {
        "channel.doubao": "Doubao",
        "channel.minimaxCode": "MiniMax Code",
        "channel.qwenwork": "Qwen Work",
        "channel.qwenworkIntl": "Qwen Work (अंतर्राष्ट्रीय)",
        "channel.qoderConnect": "Qoder Connect",
        "channel.qoderConnectIntl": "Qoder Connect Global",
        "goReset.in": "{countdown} में रीसेट",
        "goReset.now": "जल्द रीसेट",
        "host.account": "खाता",
        "host.accountAlt": "प्रोफ़ाइल",
        "host.collapseSidebar": "साइडबार समेटें",
        "host.openSidebar": "साइडबार खोलें",
        "host.right": "दाएँ",
        "host.settings": "सेटिंग्स",
        "image.close": "बंद करें",
        "image.copied": "छवि कॉपी हो गई",
        "image.copy": "छवि कॉपी करें",
        "image.copyFailed": "कॉपी नहीं हुई, डाउनलोड आज़माएँ",
        "image.download": "छवि डाउनलोड करें",
        "image.downloadStarted": "डाउनलोड शुरू",
        "image.insert": "इनपुट बॉक्स में डालें",
        "image.insertFailed": "डालना नहीं हुआ, कॉपी आज़माएँ",
        "image.insertRejected": "इनपुट बॉक्स अभी छवियाँ नहीं ले रहा; बाद में फिर आज़माएँ या कॉपी करें",
        "image.inserted": "इनपुट बॉक्स में डाल दी",
        "image.next": "अगली",
        "image.prev": "पिछली",
        "image.session": "सत्र छवि",
        "image.sessionN": "सत्र छवि {n}",
        "limit.busyBusy": "हल्की भीड़",
        "limit.busyCongested": "भारी भीड़",
        "limit.busyTitle": "अपस्ट्रीम भीड़ स्तर: {level}",
        "limit.busyUnavailable": "अनुपलब्ध",
        "limit.model": "इस मॉडल पर: {model}",
        "limit.modelBusy": "भीड़",
        "limit.modelMany": "इस मॉडल पर सभी {n} खाते सीमित हैं",
        "limit.modelManyUntil": "इस मॉडल पर सभी {n} खाते सीमित हैं, सबसे पहले {time} पर खुलेंगे",
        "limit.modelOne": "जाँचे गए खाते इस मॉडल पर सीमित हैं",
        "limit.modelOneUntil": "जाँचे गए खाते इस मॉडल पर सीमित हैं, सबसे पहले {time} पर खुलेंगे",
        "limit.outOfCredit": "खत्म",
        "limit.queue": "कतार {n}",
        "limit.queued": "कतार में",
        "limit.rateLimited": "सीमित",
        "limit.resetAt": "{time} पर रीसेट ({countdown} में)",
        "limit.sourceWide": "इस चैनल का कोई सदस्य खाता उपलब्ध नहीं ({n})",
        "limit.sourceWideUntil": "इस चैनल का कोई सदस्य खाता उपलब्ध नहीं ({n}), सबसे पहले {time} पर",
        "ofm.buddy": "WorkBuddy (चीन)",
        "ofm.qodercn": "Qoder (चीन)",
        "ofm.workbuddy": "WorkBuddy (अंतर्राष्ट्रीय)",
        "org.alibaba": "अलीबाबा",
        "org.bytedance": "बाइटडांस",
        "org.huawei": "हुआवे क्लाउड",
        "org.iflytek": "आईफ़्लाईटेक",
        "org.sensetime": "सेंसटाइम",
        "org.tencent": "टेनसेंट",
        "org.youdao": "नेटईज़ यूडाओ",
        "org.zhipu": "ज़िपु",
        "panel.accountsCount": "खाते: {n}",
        "panel.aria": "कनेक्टर क्रेडिट अवलोकन",
        "panel.colChannel": "चैनल · खाता",
        "panel.colCredits": "क्रेडिट",
        "panel.colExpiring": "समाप्ति",
        "panel.collapse": "समेटें",
        "panel.credits": "क्रेडिट",
        "panel.currentAccount": "मौजूदा खाता",
        "panel.currentInUse": "उपयोग में",
        "panel.expand": "फैलाएँ",
        "panel.expandOverview": "क्रेडिट अवलोकन फैलाएँ",
        "panel.expiringFull": "समाप्त होने वाले क्रेडिट",
        "panel.expiringShort": "समाप्ति",
        "panel.expiringUnknown": "समाप्त होने वाले क्रेडिट (इस खाते के लिए समाप्ति रीडिंग नहीं)",
        "panel.footPhone": "फ़ोन पर DSH चलाएँ ↗",
        "panel.footUpdated": "अपडेट {time} · v{version}",
        "panel.freeModel": "मुफ़्त मॉडल चैनल: {reason}",
        "panel.freeModelUnavailable": "अनुपलब्ध",
        "panel.gear": "क्रेडिट अवलोकन सेटिंग्स",
        "panel.goUpdated": "{time} पर अपडेट",
        "panel.goUsed": "{label} इस्तेमाल {percent}%",
        "panel.groupAccounts": "{label} · खाते: {n}",
        "panel.groupExpiring": "खाते: {n} · समाप्ति {value}",
        "panel.groupTotal": "खाते: {n} · कुल {value}",
        "panel.limited": "सीमा",
        "panel.limitedAllHint": "सीमित, भीड़ वाले या कतार में खाते: {n} (इन चैनलों पर कोई खाता उपलब्ध नहीं)",
        "panel.limitedCount": "{n} सीमित",
        "panel.limitedFor": "सीमा {countdown}",
        "panel.limitedGroup": "सीमित या कतार में खाते: {n}",
        "panel.limitedHint": "सीमित, भीड़ वाले या कतार में खाते: {n}",
        "panel.limitedTitle": "{label} · सीमित या कतार में सदस्य खाते: {n}",
        "panel.limitedTitleUntil": "{label} · सीमित या कतार में सदस्य खाते: {n}, सबसे पहले {time}",
        "panel.loading": "लोडिंग",
        "panel.loadingExpiring": "समाप्ति क्रेडिट लोड हो रहे हैं",
        "panel.loadingGoQuota": "तीन-विंडो कोटा लोड हो रहा है",
        "panel.member": "सदस्य खाता",
        "panel.mobileExpand": "क्रेडिट देखने के लिए टैप करें",
        "panel.monthlyHigh": "मासिक कोटा इस्तेमाल {percent}%",
        "panel.noAccounts": "कोई खाता नहीं मिला",
        "panel.noCredits": "अभी कोई क्रेडिट नहीं",
        "panel.noExpiring": "कोई समाप्ति क्रेडिट नहीं",
        "panel.notRead": "नहीं पढ़ा",
        "panel.notSelected": "चुना नहीं गया",
        "panel.phone": "फ़ोन पर DSH चलाएँ",
        "panel.refresh": "क्रेडिट रीफ़्रेश करें",
        "panel.title": "क्रेडिट अवलोकन",
        "panel.totalExpiringAll": "सभी चैनलों की समाप्ति: {value}",
        "panel.totalLoading": "लोडिंग",
        "panel.unnamedAccount": "बिना नाम का खाता",
        "panel.usable": "खुले {n}",
        "panel.usableTitle": "{label} · खुले सदस्य खाते: {n}",
        "plugin.doubao": "Doubao कनेक्टर",
        "plugin.freeModel": "मुफ़्त मॉडल चैनल पैक",
        "plugin.minimaxCode": "MiniMax Code कनेक्टर",
        "plugin.opencodeGo": "OpenCode Go",
        "plugin.qoder": "Qoder कनेक्टर",
        "plugin.qoderConnect": "Qoder कनेक्टर (masknull)",
        "plugin.qwenwork": "Qwen Work कनेक्टर",
        "plugin.trae": "Trae कनेक्टर",
        "plugin.workbuddy": "WorkBuddy कनेक्टर",
        "reason.balanceFailed": "बैलेंस पढ़ना नहीं हुआ",
        "reason.balanceTimeout": "बैलेंस पढ़ने में समय बीता",
        "reason.channelStatus": "चैनल स्थिति प्रतिक्रिया में फ़ील्ड छूटे हैं",
        "reason.creditsUnavailable": "क्रेडिट अनुपलब्ध",
        "reason.doubaoMissing": "Doubao कनेक्टर इंस्टॉल नहीं (dsh-connect-doubao)",
        "reason.exhausted": "उपलब्ध कोटा खत्म",
        "reason.expiryAt": "अगले क्रेडिट समाप्ति {time}",
        "reason.expiryMonth": "30 दिनों में {value} समाप्त",
        "reason.http": "HTTP {status}",
        "reason.minimaxCodeMissing": "MiniMax Code कनेक्टर इंस्टॉल नहीं (dsh-connect-minimaxcode)",
        "reason.minimaxCodeExpired": "MiniMax Code साइन-इन समाप्त हो गया — डेस्कटॉप ऐप फिर से खोलकर साइन इन करें",
        "reason.qoderConnectMissing": "Qoder कनेक्टर इंस्टॉल नहीं (dsh-qoder-connect)",
        "reason.qoderUnlimited": "असीमित",
        "reason.noAccount": "कोई खाता नहीं लौटा",
        "reason.noConnection": "होस्ट कनेक्शन सेवा अनुपलब्ध",
        "reason.notRead": "नहीं पढ़ा",
        "reason.quotaReset": "कोटा {time} पर रीसेट",
        "reason.quotaUnavailable": "कोटा अनुपलब्ध",
        "reason.qwenworkMissing": "Qwen Work कनेक्टर इंस्टॉल नहीं (dsh-qwenwork-connect)",
        "reason.readFailed": "पढ़ना नहीं हुआ",
        "reason.rejected": "कॉल अस्वीकार",
        "reason.signedOut": "साइन आउट",
        "reason.stale": "क्रेडिट रीडिंग पुरानी हो सकती है",
        "reason.statusUnavailable": "स्थिति अनुपलब्ध",
        "reason.timeout": "पढ़ने में समय बीता",
        "reason.unreadable": "पढ़ा नहीं जा सका",
        "region.cn": "मुख्यभूमि चीन",
        "region.cnShort": "चीन",
        "region.intl": "अंतर्राष्ट्रीय",
        "region.intlShort": "इंट",
        "settings.enable": "सक्षम करें",
        "settings.features": "सुविधाएँ",
        "settings.footnote": "सिर्फ़ इस मशीन पर सहेजा जाता है · डेस्कटॉप और फ़ोन एक ही कॉन्फ़िग साझा करते हैं",
        "settings.group": "समूह {n}",
        "settings.guide": "कोई और कनेक्टर चाहिए? यह गाइड अपने AI को दिखाएँ ↗",
        "settings.imageStrip": "सत्र छवि पट्टी",
        "settings.imageStripDesc": "इस सत्र में बनी छवियाँ इनपुट बॉक्स के ऊपर साथ-साथ दिखाता है।",
        "settings.introAfter": "सहेजी जाती हैं, कभी अपलोड नहीं होतीं।",
        "settings.introBefore": "पैनल में कौन सी सुविधाएँ दिखें और मॉडल सूची में कीवर्ड कैसे रंगें, यह तय करता है। सेटिंग्स सिर्फ़",
        "settings.keyword": "मॉडल कीवर्ड हाइलाइट",
        "settings.keywordDesc": "आपकी कीवर्ड सूचियों के हिसाब से मॉडल सूची में नाम रंगता है।",
        "settings.keywordHint": "शब्दों को कॉमा, नई पंक्ति या चीनी डंडा (、) से अलग करें; मिलान बिना केस का है और मेल खाने वाले हिस्से मॉडल नाम में रंगे दिखते हैं। डेस्कटॉप और फ़ोन एक ही कॉन्फ़िग साझा करते हैं।",
        "settings.keywordPlaceholder": "जैसे: flash, pro, free",
        "settings.language": "भाषा",
        "settings.local": "इस मशीन पर",
        "settings.overview": "अवलोकन",
        "settings.plugins": "प्लगइन स्थिति",
        "settings.pluginsHint": "क्रेडिट नीचे दिए प्लगइन से आते हैं। न होने पर सिर्फ़ उनके चैनल छिपते हैं; कोई त्रुटि नहीं आती।",
        "settings.pluginsOff": "इंस्टॉल नहीं",
        "settings.pluginsOn": "सक्षम",
        "settings.pluginsRead": "नहीं पढ़ा",
        "settings.pocketDesc": "dsh-pocket-app — DSH और क्रेडिट फ़ोन पर सिंक करें; एक बार सेट करें, दोनों सिरों पर लागू।",
        "settings.pocketTitle": "DSH को जेब में रखें",
        "settings.wordCount": "शब्द: {n}",
        "tag.discount": "{value}",
        "tag.discountTitle": "ऑफ़-पीक/प्रोमो छूट: {value}",
        "tag.discountTitleWindow": "ऑफ़-पीक/प्रोमो छूट: {value} ({window})",
        "tag.free": "मुफ़्त",
        "tag.freeTitle": "यह मॉडल अभी 0× पर बिल होता है",
        "tag.limitedDiscount": "सीमित समय {value}",
        "tag.offPeakDiscount": "ऑफ़-पीक {value}",
        "tooltip.credits": "क्रेडिट {value}",
        "tooltip.expiring": "समाप्ति {value}",
        "tooltip.expiringAmong": "इसमें से {value} समाप्त होने वाले",
        "tooltip.providerAccounts": "खाते: {n}",
        "window.monthly": "मासिक",
        "window.rolling": "5 घंटे",
        "window.weekly": "साप्ताहिक",
      },
      es: {
        "channel.doubao": "Doubao",
        "channel.minimaxCode": "MiniMax Code",
        "channel.qwenwork": "Qwen Work",
        "channel.qwenworkIntl": "Qwen Work Internacional",
        "channel.qoderConnect": "Qoder Connect",
        "channel.qoderConnectIntl": "Qoder Connect Global",
        "goReset.in": "Se reinicia en {countdown}",
        "goReset.now": "Se reinicia pronto",
        "host.account": "Cuenta",
        "host.accountAlt": "Perfil",
        "host.collapseSidebar": "Contraer barra lateral",
        "host.openSidebar": "Abrir barra lateral",
        "host.right": "derecha",
        "host.settings": "Ajustes",
        "image.close": "Cerrar",
        "image.copied": "Imagen copiada",
        "image.copy": "Copiar imagen",
        "image.copyFailed": "No se pudo copiar; prueba a descargar",
        "image.download": "Descargar imagen",
        "image.downloadStarted": "Descarga iniciada",
        "image.insert": "Insertar en el compositor",
        "image.insertFailed": "No se pudo insertar; prueba a copiar",
        "image.insertRejected": "El compositor no acepta imágenes ahora mismo; reinténtalo más tarde o copia",
        "image.inserted": "Insertado en el compositor",
        "image.next": "Siguiente",
        "image.prev": "Anterior",
        "image.session": "Imagen de la sesión",
        "image.sessionN": "Imagen de la sesión {n}",
        "limit.busyBusy": "Congestión leve",
        "limit.busyCongested": "Congestión grave",
        "limit.busyTitle": "Nivel de congestión del proveedor: {level}",
        "limit.busyUnavailable": "No disponible",
        "limit.model": "este modelo: {model}",
        "limit.modelBusy": "Congestionado",
        "limit.modelMany": "Cuentas limitadas en este modelo: {n}",
        "limit.modelManyUntil": "Cuentas limitadas en este modelo: {n}, recuperación más próxima {time}",
        "limit.modelOne": "Las cuentas sondeadas están limitadas en este modelo",
        "limit.modelOneUntil": "Las cuentas sondeadas están limitadas en este modelo, recuperación más próxima {time}",
        "limit.outOfCredit": "Agotado",
        "limit.queue": "Cola {n}",
        "limit.queued": "En cola",
        "limit.rateLimited": "Limitado",
        "limit.resetAt": "se restablece {time} (en {countdown})",
        "limit.sourceWide": "Ninguna cuenta de miembro utilizable en este canal ({n})",
        "limit.sourceWideUntil": "Ninguna cuenta de miembro utilizable en este canal ({n}), recuperación más próxima {time}",
        "ofm.buddy": "WorkBuddy (China)",
        "ofm.qodercn": "Qoder (China)",
        "ofm.workbuddy": "WorkBuddy (Internacional)",
        "org.alibaba": "Alibaba",
        "org.bytedance": "ByteDance",
        "org.huawei": "Huawei Cloud",
        "org.iflytek": "iFlytek",
        "org.sensetime": "SenseTime",
        "org.tencent": "Tencent",
        "org.youdao": "NetEase Youdao",
        "org.zhipu": "Zhipu",
        "panel.accountsCount": "Cuentas: {n}",
        "panel.aria": "Resumen de créditos de conectores",
        "panel.colChannel": "Canal · Cuenta",
        "panel.colCredits": "Créditos",
        "panel.colExpiring": "Caduca",
        "panel.collapse": "Contraer",
        "panel.credits": "Créditos",
        "panel.currentAccount": "Cuenta actual",
        "panel.currentInUse": "En uso",
        "panel.expand": "Expandir",
        "panel.expandOverview": "Expandir resumen de créditos",
        "panel.expiringFull": "Créditos que caducan",
        "panel.expiringShort": "Caduca",
        "panel.expiringUnknown": "Créditos que caducan (sin lectura de caducidad para esta cuenta)",
        "panel.footPhone": "Usa DSH en tu móvil ↗",
        "panel.footUpdated": "Actualizado {time} · v{version}",
        "panel.freeModel": "Canales de modelos gratuitos: {reason}",
        "panel.freeModelUnavailable": "no disponible",
        "panel.gear": "Ajustes del resumen de créditos",
        "panel.goUpdated": "Actualizado {time}",
        "panel.goUsed": "{label}: {percent}% usado",
        "panel.groupAccounts": "{label} · Cuentas: {n}",
        "panel.groupExpiring": "Cuentas: {n} · Caduca {value}",
        "panel.groupTotal": "Cuentas: {n} · Total {value}",
        "panel.limited": "Lim",
        "panel.limitedAllHint": "Cuentas limitadas, congestionadas o en cola: {n} (sin cuentas utilizables en estos canales)",
        "panel.limitedCount": "{n} limitadas",
        "panel.limitedFor": "Lim {countdown}",
        "panel.limitedGroup": "Cuentas limitadas o en cola: {n}",
        "panel.limitedHint": "Cuentas limitadas, congestionadas o en cola: {n}",
        "panel.limitedTitle": "{label} · cuentas de miembro limitadas o en cola: {n}",
        "panel.limitedTitleUntil": "{label} · cuentas de miembro limitadas o en cola: {n}, recuperación más próxima {time}",
        "panel.loading": "Cargando",
        "panel.loadingExpiring": "Cargando créditos que caducan",
        "panel.loadingGoQuota": "Cargando cuota de tres ventanas",
        "panel.member": "Cuenta de miembro",
        "panel.mobileExpand": "Toca para ver los créditos",
        "panel.monthlyHigh": "Cuota mensual usada: {percent}%",
        "panel.noAccounts": "No se encontraron cuentas",
        "panel.noCredits": "Aún no hay créditos",
        "panel.noExpiring": "No hay créditos que caduquen",
        "panel.notRead": "Sin leer",
        "panel.notSelected": "No seleccionado",
        "panel.phone": "Usa DSH en tu móvil",
        "panel.refresh": "Actualizar créditos",
        "panel.title": "Resumen de créditos",
        "panel.totalExpiringAll": "Total que caduca en todos los canales: {value}",
        "panel.totalLoading": "Cargando",
        "panel.unnamedAccount": "Cuenta sin nombre",
        "panel.usable": "Disponibles {n}",
        "panel.usableTitle": "{label} · cuentas de miembro disponibles: {n}",
        "plugin.doubao": "Conector Doubao",
        "plugin.freeModel": "Paquete de canales de modelos gratuitos",
        "plugin.minimaxCode": "Conector MiniMax Code",
        "plugin.opencodeGo": "OpenCode Go",
        "plugin.qoder": "Conector Qoder",
        "plugin.qoderConnect": "Conector Qoder (masknull)",
        "plugin.qwenwork": "Conector Qwen Work",
        "plugin.trae": "Conector Trae",
        "plugin.workbuddy": "Conector WorkBuddy",
        "reason.balanceFailed": "Error al leer el saldo",
        "reason.balanceTimeout": "Se agotó el tiempo al leer el saldo",
        "reason.channelStatus": "La respuesta de estado del canal no trae campos",
        "reason.creditsUnavailable": "Créditos no disponibles",
        "reason.doubaoMissing": "Conector Doubao no instalado (dsh-connect-doubao)",
        "reason.exhausted": "Cuota disponible agotada",
        "reason.expiryAt": "Próxima caducidad de créditos {time}",
        "reason.expiryMonth": "{value} caduca en 30 días",
        "reason.http": "HTTP {status}",
        "reason.minimaxCodeMissing": "Conector MiniMax Code no instalado (dsh-connect-minimaxcode)",
        "reason.minimaxCodeExpired": "La sesión de MiniMax Code caducó: vuelve a abrir la app de escritorio para iniciar sesión",
        "reason.qoderConnectMissing": "Conector Qoder no instalado (dsh-qoder-connect)",
        "reason.qoderUnlimited": "Ilimitado",
        "reason.noAccount": "No se devolvió cuenta",
        "reason.noConnection": "Servicio de conexión del host no disponible",
        "reason.notRead": "Sin leer",
        "reason.quotaReset": "La cuota se restablece {time}",
        "reason.quotaUnavailable": "Cuota no disponible",
        "reason.qwenworkMissing": "Conector Qwen Work no instalado (dsh-qwenwork-connect)",
        "reason.readFailed": "Error de lectura",
        "reason.rejected": "Llamada rechazada",
        "reason.signedOut": "Sesión cerrada",
        "reason.stale": "La lectura de créditos puede estar desactualizada",
        "reason.statusUnavailable": "Estado no disponible",
        "reason.timeout": "Se agotó el tiempo de lectura",
        "reason.unreadable": "No se puede leer",
        "region.cn": "China continental",
        "region.cnShort": "CN",
        "region.intl": "Internacional",
        "region.intlShort": "INT",
        "settings.enable": "Activar",
        "settings.features": "Funciones",
        "settings.footnote": "Solo se guarda en este equipo · escritorio y móvil comparten configuración",
        "settings.group": "Grupo {n}",
        "settings.guide": "¿Necesitas otro conector? Muestra esta guía a tu IA ↗",
        "settings.imageStrip": "Tira de imágenes de la sesión",
        "settings.imageStripDesc": "Muestra las imágenes generadas en esta sesión sobre el compositor, una al lado de otra.",
        "settings.introAfter": "y nunca se suben.",
        "settings.introBefore": "Controla qué funciones del panel se muestran y el coloreado por palabras clave en la lista de modelos. Los ajustes se guardan en",
        "settings.keyword": "Resaltado de palabras clave en modelos",
        "settings.keywordDesc": "Colorea los nombres de los modelos en la lista según tus listas de palabras clave.",
        "settings.keywordHint": "Separa las palabras con comas, saltos de línea o la coma de enumeración china; la búsqueda no distingue mayúsculas y las coincidencias se colorean en los nombres de los modelos. Escritorio y móvil comparten la misma configuración.",
        "settings.keywordPlaceholder": "p. ej. flash, pro, gratis",
        "settings.language": "Idioma",
        "settings.local": "este equipo",
        "settings.overview": "Resumen",
        "settings.plugins": "Estado de los plugins",
        "settings.pluginsHint": "Los créditos vienen de los plugins siguientes. Si falta alguno, solo se ocultan sus canales; no se produce ningún error.",
        "settings.pluginsOff": "No instalado",
        "settings.pluginsOn": "Activado",
        "settings.pluginsRead": "Sin leer",
        "settings.pocketDesc": "dsh-pocket-app — sincroniza DSH y los créditos con tu móvil; configúralo una vez para ambos extremos.",
        "settings.pocketTitle": "Lleva DSH en el bolsillo",
        "settings.wordCount": "Palabras: {n}",
        "tag.discount": "{value}",
        "tag.discountTitle": "Descuento por franja valle/promoción: {value}",
        "tag.discountTitleWindow": "Descuento por franja valle/promoción: {value} ({window})",
        "tag.free": "Gratis",
        "tag.freeTitle": "Este modelo se factura a 0× ahora mismo",
        "tag.limitedDiscount": "Por tiempo limitado {value}",
        "tag.offPeakDiscount": "Franja valle {value}",
        "tooltip.credits": "Créditos {value}",
        "tooltip.expiring": "Caduca {value}",
        "tooltip.expiringAmong": "De ellos caduca {value}",
        "tooltip.providerAccounts": "Cuentas: {n}",
        "window.monthly": "Mensual",
        "window.rolling": "5 horas",
        "window.weekly": "Semanal",
      },
      fr: {
        "channel.doubao": "Doubao",
        "channel.minimaxCode": "MiniMax Code",
        "channel.qwenwork": "Qwen Work",
        "channel.qwenworkIntl": "Qwen Work International",
        "channel.qoderConnect": "Qoder Connect",
        "channel.qoderConnectIntl": "Qoder Connect Global",
        "goReset.in": "Réinitialisation dans {countdown}",
        "goReset.now": "Réinitialisation imminente",
        "host.account": "Compte",
        "host.accountAlt": "Profil",
        "host.collapseSidebar": "Réduire la barre latérale",
        "host.openSidebar": "Ouvrir la barre latérale",
        "host.right": "droite",
        "host.settings": "Paramètres",
        "image.close": "Fermer",
        "image.copied": "Image copiée",
        "image.copy": "Copier l’image",
        "image.copyFailed": "Échec de la copie, essayez de télécharger",
        "image.download": "Télécharger l’image",
        "image.downloadStarted": "Téléchargement lancé",
        "image.insert": "Insérer dans la zone de saisie",
        "image.insertFailed": "Échec de l’insertion, essayez de copier",
        "image.insertRejected": "La zone de saisie n’accepte pas d’images pour l’instant ; réessayez plus tard ou copiez",
        "image.inserted": "Inséré dans la zone de saisie",
        "image.next": "Suivante",
        "image.prev": "Précédente",
        "image.session": "Image de la session",
        "image.sessionN": "Image de la session {n}",
        "limit.busyBusy": "Légère congestion",
        "limit.busyCongested": "Forte congestion",
        "limit.busyTitle": "Niveau de congestion du fournisseur : {level}",
        "limit.busyUnavailable": "Indisponible",
        "limit.model": "ce modèle : {model}",
        "limit.modelBusy": "Congestionné",
        "limit.modelMany": "Comptes limités sur ce modèle : {n}",
        "limit.modelManyUntil": "Comptes limités sur ce modèle : {n}, rétablissement au plus tôt {time}",
        "limit.modelOne": "Les comptes sondés sont limités sur ce modèle",
        "limit.modelOneUntil": "Les comptes sondés sont limités sur ce modèle, rétablissement au plus tôt {time}",
        "limit.outOfCredit": "Épuisé",
        "limit.queue": "File {n}",
        "limit.queued": "En file",
        "limit.rateLimited": "Limité",
        "limit.resetAt": "réinitialisation {time} (dans {countdown})",
        "limit.sourceWide": "Aucun compte membre utilisable sur ce canal ({n})",
        "limit.sourceWideUntil": "Aucun compte membre utilisable sur ce canal ({n}), rétablissement au plus tôt {time}",
        "ofm.buddy": "WorkBuddy (Chine)",
        "ofm.qodercn": "Qoder (Chine)",
        "ofm.workbuddy": "WorkBuddy (International)",
        "org.alibaba": "Alibaba",
        "org.bytedance": "ByteDance",
        "org.huawei": "Huawei Cloud",
        "org.iflytek": "iFlytek",
        "org.sensetime": "SenseTime",
        "org.tencent": "Tencent",
        "org.youdao": "NetEase Youdao",
        "org.zhipu": "Zhipu",
        "panel.accountsCount": "Comptes : {n}",
        "panel.aria": "Aperçu des crédits des connecteurs",
        "panel.colChannel": "Canal · Compte",
        "panel.colCredits": "Crédits",
        "panel.colExpiring": "Expire",
        "panel.collapse": "Réduire",
        "panel.credits": "Crédits",
        "panel.currentAccount": "Compte actuel",
        "panel.currentInUse": "Utilisé",
        "panel.expand": "Développer",
        "panel.expandOverview": "Développer l’aperçu des crédits",
        "panel.expiringFull": "Crédits arrivant à expiration",
        "panel.expiringShort": "Expire",
        "panel.expiringUnknown": "Crédits arrivant à expiration (aucune lecture d’expiration pour ce compte)",
        "panel.footPhone": "DSH sur votre téléphone ↗",
        "panel.footUpdated": "Mis à jour {time} · v{version}",
        "panel.freeModel": "Canaux de modèles gratuits : {reason}",
        "panel.freeModelUnavailable": "indisponible",
        "panel.gear": "Paramètres de l’aperçu des crédits",
        "panel.goUpdated": "Mis à jour {time}",
        "panel.goUsed": "{label} : {percent} % utilisé",
        "panel.groupAccounts": "{label} · Comptes : {n}",
        "panel.groupExpiring": "Comptes : {n} · Expire {value}",
        "panel.groupTotal": "Comptes : {n} · Total {value}",
        "panel.limited": "Lim",
        "panel.limitedAllHint": "Comptes limités, congestionnés ou en file : {n} (aucun compte utilisable sur ces canaux)",
        "panel.limitedCount": "{n} limités",
        "panel.limitedFor": "Lim {countdown}",
        "panel.limitedGroup": "Comptes limités ou en file : {n}",
        "panel.limitedHint": "Comptes limités, congestionnés ou en file : {n}",
        "panel.limitedTitle": "{label} · comptes membres limités ou en file : {n}",
        "panel.limitedTitleUntil": "{label} · comptes membres limités ou en file : {n}, rétablissement au plus tôt {time}",
        "panel.loading": "Chargement",
        "panel.loadingExpiring": "Chargement des crédits expirant",
        "panel.loadingGoQuota": "Chargement du quota à trois fenêtres",
        "panel.member": "Compte membre",
        "panel.mobileExpand": "Touchez pour voir les crédits",
        "panel.monthlyHigh": "Quota mensuel utilisé : {percent} %",
        "panel.noAccounts": "Aucun compte trouvé",
        "panel.noCredits": "Pas encore de crédits",
        "panel.noExpiring": "Aucun crédit n’expire",
        "panel.notRead": "Non lu",
        "panel.notSelected": "Non sélectionné",
        "panel.phone": "DSH sur votre téléphone",
        "panel.refresh": "Actualiser les crédits",
        "panel.title": "Aperçu des crédits",
        "panel.totalExpiringAll": "Total expirant, tous canaux : {value}",
        "panel.totalLoading": "Chargement",
        "panel.unnamedAccount": "Compte sans nom",
        "panel.usable": "Ouverts {n}",
        "panel.usableTitle": "{label} · comptes membres ouverts : {n}",
        "plugin.doubao": "Connecteur Doubao",
        "plugin.freeModel": "Pack de canaux de modèles gratuits",
        "plugin.minimaxCode": "Connecteur MiniMax Code",
        "plugin.opencodeGo": "OpenCode Go",
        "plugin.qoder": "Connecteur Qoder",
        "plugin.qoderConnect": "Connecteur Qoder (masknull)",
        "plugin.qwenwork": "Connecteur Qwen Work",
        "plugin.trae": "Connecteur Trae",
        "plugin.workbuddy": "Connecteur WorkBuddy",
        "reason.balanceFailed": "Échec de la lecture du solde",
        "reason.balanceTimeout": "Délai dépassé pour la lecture du solde",
        "reason.channelStatus": "Réponse d’état du canal incomplète",
        "reason.creditsUnavailable": "Crédits indisponibles",
        "reason.doubaoMissing": "Connecteur Doubao non installé (dsh-connect-doubao)",
        "reason.exhausted": "Quota disponible épuisé",
        "reason.expiryAt": "Prochaine expiration de crédits {time}",
        "reason.expiryMonth": "{value} expire sous 30 jours",
        "reason.http": "HTTP {status}",
        "reason.minimaxCodeMissing": "Connecteur MiniMax Code non installé (dsh-connect-minimaxcode)",
        "reason.minimaxCodeExpired": "Session MiniMax Code expirée — rouvrez l’application de bureau pour vous reconnecter",
        "reason.qoderConnectMissing": "Connecteur Qoder non installé (dsh-qoder-connect)",
        "reason.qoderUnlimited": "Illimité",
        "reason.noAccount": "Aucun compte renvoyé",
        "reason.noConnection": "Service de connexion de l’hôte indisponible",
        "reason.notRead": "Non lu",
        "reason.quotaReset": "Quota réinitialisé {time}",
        "reason.quotaUnavailable": "Quota indisponible",
        "reason.qwenworkMissing": "Connecteur Qwen Work non installé (dsh-qwenwork-connect)",
        "reason.readFailed": "Échec de la lecture",
        "reason.rejected": "Appel rejeté",
        "reason.signedOut": "Déconnecté",
        "reason.stale": "La lecture des crédits peut être obsolète",
        "reason.statusUnavailable": "État indisponible",
        "reason.timeout": "Délai de lecture dépassé",
        "reason.unreadable": "Lecture impossible",
        "region.cn": "Chine continentale",
        "region.cnShort": "CN",
        "region.intl": "International",
        "region.intlShort": "INT",
        "settings.enable": "Activer",
        "settings.features": "Fonctionnalités",
        "settings.footnote": "Stocké uniquement sur cette machine · ordinateur et téléphone partagent la même configuration",
        "settings.group": "Groupe {n}",
        "settings.guide": "Besoin d’un autre connecteur ? Montrez ce guide à votre IA ↗",
        "settings.imageStrip": "Bande d’images de la session",
        "settings.imageStripDesc": "Affiche côte à côte les images produites dans cette session au-dessus de la zone de saisie.",
        "settings.introAfter": "et ne sont jamais envoyés.",
        "settings.introBefore": "Détermine les fonctions affichées dans le panneau et la coloration par mots-clés dans la liste des modèles. Les réglages sont stockés sur",
        "settings.keyword": "Coloration des mots-clés des modèles",
        "settings.keywordDesc": "Colore les noms de modèles dans la liste selon vos listes de mots-clés.",
        "settings.keywordHint": "Séparez les mots par des virgules, des retours à la ligne ou la virgule d’énumération chinoise ; la correspondance ignore la casse et les occurrences sont colorées dans les noms de modèles. Ordinateur et téléphone partagent la même configuration.",
        "settings.keywordPlaceholder": "p. ex. flash, pro, gratuit",
        "settings.language": "Langue",
        "settings.local": "cette machine",
        "settings.overview": "Aperçu",
        "settings.plugins": "État des plugins",
        "settings.pluginsHint": "Les crédits proviennent des plugins ci-dessous. Un plugin manquant masque simplement ses canaux, sans erreur.",
        "settings.pluginsOff": "Non installé",
        "settings.pluginsOn": "Activé",
        "settings.pluginsRead": "Non lu",
        "settings.pocketDesc": "dsh-pocket-app — synchronisez DSH et les crédits sur votre téléphone ; configurez une fois pour les deux côtés.",
        "settings.pocketTitle": "DSH dans votre poche",
        "settings.wordCount": "Mots : {n}",
        "tag.discount": "{value}",
        "tag.discountTitle": "Remise heures creuses/promo : {value}",
        "tag.discountTitleWindow": "Remise heures creuses/promo : {value} ({window})",
        "tag.free": "Gratuit",
        "tag.freeTitle": "Ce modèle est facturé à 0× en ce moment",
        "tag.limitedDiscount": "Durée limitée {value}",
        "tag.offPeakDiscount": "Heures creuses {value}",
        "tooltip.credits": "Crédits {value}",
        "tooltip.expiring": "Expire {value}",
        "tooltip.expiringAmong": "dont {value} expirant",
        "tooltip.providerAccounts": "Comptes : {n}",
        "window.monthly": "Mensuel",
        "window.rolling": "5 heures",
        "window.weekly": "Hebdomadaire",
      },
      ar: {
        "channel.doubao": "Doubao",
        "channel.minimaxCode": "MiniMax Code",
        "channel.qwenwork": "Qwen Work",
        "channel.qwenworkIntl": "Qwen Work (دولي)",
        "channel.qoderConnect": "Qoder Connect",
        "channel.qoderConnectIntl": "Qoder Connect Global",
        "goReset.in": "إعادة الضبط خلال {countdown}",
        "goReset.now": "إعادة ضبط قريبًا",
        "host.account": "الحساب",
        "host.accountAlt": "الملف الشخصي",
        "host.collapseSidebar": "طيّ الشريط الجانبي",
        "host.openSidebar": "فتح الشريط الجانبي",
        "host.right": "يمين",
        "host.settings": "الإعدادات",
        "image.close": "إغلاق",
        "image.copied": "تم نسخ الصورة",
        "image.copy": "نسخ الصورة",
        "image.copyFailed": "فشل النسخ، جرّب التنزيل بدلًا منه",
        "image.download": "تنزيل الصورة",
        "image.downloadStarted": "بدأ التنزيل",
        "image.insert": "إدراج في حقل الكتابة",
        "image.insertFailed": "فشل الإدراج، جرّب النسخ بدلًا منه",
        "image.insertRejected": "حقل الكتابة لا يقبل الصور الآن؛ أعد المحاولة لاحقًا أو انسخ بدلًا من ذلك",
        "image.inserted": "أُدرجت في حقل الكتابة",
        "image.next": "التالي",
        "image.prev": "السابق",
        "image.session": "صورة الجلسة",
        "image.sessionN": "صورة الجلسة {n}",
        "limit.busyBusy": "ازدحام خفيف",
        "limit.busyCongested": "ازدحام شديد",
        "limit.busyTitle": "مستوى ازدحام المصدر: {level}",
        "limit.busyUnavailable": "غير متاح",
        "limit.model": "هذا النموذج: {model}",
        "limit.modelBusy": "ازدحام",
        "limit.modelMany": "الحسابات ({n}) كلها مُقيَّدة على هذا النموذج",
        "limit.modelManyUntil": "الحسابات ({n}) كلها مُقيَّدة على هذا النموذج، أقرب تعافٍ {time}",
        "limit.modelOne": "الحسابات التي جُربت مُقيَّدة على هذا النموذج",
        "limit.modelOneUntil": "الحسابات التي جُربت مُقيَّدة على هذا النموذج، أقرب تعافٍ {time}",
        "limit.outOfCredit": "نفدت",
        "limit.queue": "الصف {n}",
        "limit.queued": "في الصف",
        "limit.rateLimited": "مُقيَّد",
        "limit.resetAt": "إعادة الضبط {time} (خلال {countdown})",
        "limit.sourceWide": "لا حساب عضو صالح على هذه القناة ({n})",
        "limit.sourceWideUntil": "لا حساب عضو صالح على هذه القناة ({n})، أقرب تعافٍ {time}",
        "ofm.buddy": "WorkBuddy (الصين)",
        "ofm.qodercn": "Qoder (الصين)",
        "ofm.workbuddy": "WorkBuddy (دولي)",
        "org.alibaba": "Alibaba",
        "org.bytedance": "ByteDance",
        "org.huawei": "Huawei Cloud",
        "org.iflytek": "iFlytek",
        "org.sensetime": "SenseTime",
        "org.tencent": "Tencent",
        "org.youdao": "NetEase Youdao",
        "org.zhipu": "Zhipu",
        "panel.accountsCount": "الحسابات: {n}",
        "panel.aria": "نظرة عامة على أرصدة الموصلات",
        "panel.colChannel": "القناة · الحساب",
        "panel.colCredits": "الأرصدة",
        "panel.colExpiring": "قريب الانتهاء",
        "panel.collapse": "طيّ",
        "panel.credits": "الأرصدة",
        "panel.currentAccount": "الحساب الحالي",
        "panel.currentInUse": "قيد الاستخدام",
        "panel.expand": "توسيع",
        "panel.expandOverview": "توسيع نظرة الأرصدة",
        "panel.expiringFull": "أرصدة قريبة الانتهاء",
        "panel.expiringShort": "قريب الانتهاء",
        "panel.expiringUnknown": "أرصدة قريبة الانتهاء (لا قراءة لهذا الحساب)",
        "panel.footPhone": "استخدم DSH على هاتفك ↗",
        "panel.footUpdated": "تحديث {time} · v{version}",
        "panel.freeModel": "قنوات النماذج المجانية: {reason}",
        "panel.freeModelUnavailable": "غير متاح",
        "panel.gear": "إعدادات نظرة الأرصدة",
        "panel.goUpdated": "تحديث {time}",
        "panel.goUsed": "{label} استُخدم {percent}%",
        "panel.groupAccounts": "{label} · الحسابات: {n}",
        "panel.groupExpiring": "الحسابات: {n} · قريب الانتهاء {value}",
        "panel.groupTotal": "الحسابات: {n} · الإجمالي {value}",
        "panel.limited": "مقيد",
        "panel.limitedAllHint": "حسابات مُقيَّدة أو مزدحمة أو في الصف: {n} (لا حساب صالح على هذه القنوات)",
        "panel.limitedCount": "{n} مُقيَّد",
        "panel.limitedFor": "مقيد {countdown}",
        "panel.limitedGroup": "حسابات مُقيَّدة أو في الصف: {n}",
        "panel.limitedHint": "حسابات مُقيَّدة أو مزدحمة أو في الصف: {n}",
        "panel.limitedTitle": "{label} · حسابات الأعضاء المُقيَّدة أو في الصف: {n}",
        "panel.limitedTitleUntil": "{label} · حسابات الأعضاء المُقيَّدة أو في الصف: {n}، الأقرب {time}",
        "panel.loading": "جارٍ التحميل",
        "panel.loadingExpiring": "جارٍ تحميل الأرصدة قريبة الانتهاء",
        "panel.loadingGoQuota": "جارٍ تحميل حصة النوافذ الثلاث",
        "panel.member": "حساب عضو",
        "panel.mobileExpand": "اضغط لتوسيع الأرصدة",
        "panel.monthlyHigh": "استُخدم {percent}% من الحصة الشهرية",
        "panel.noAccounts": "لا توجد حسابات",
        "panel.noCredits": "لا أرصدة بعد",
        "panel.noExpiring": "لا أرصدة قريبة الانتهاء",
        "panel.notRead": "لم تُقرأ",
        "panel.notSelected": "غير محدد",
        "panel.phone": "استخدم DSH على هاتفك",
        "panel.refresh": "تحديث الأرصدة",
        "panel.title": "نظرة عامة على الأرصدة",
        "panel.totalExpiringAll": "كل القنوات قريبة الانتهاء: {value}",
        "panel.totalLoading": "جارٍ التحميل",
        "panel.unnamedAccount": "حساب بلا اسم",
        "panel.usable": "متاح {n}",
        "panel.usableTitle": "{label} · حسابات الأعضاء المتاحة: {n}",
        "plugin.doubao": "موصل Doubao",
        "plugin.freeModel": "حزمة قنوات النماذج المجانية",
        "plugin.minimaxCode": "موصل MiniMax Code",
        "plugin.opencodeGo": "OpenCode Go",
        "plugin.qoder": "موصل Qoder",
        "plugin.qoderConnect": "موصل Qoder (masknull)",
        "plugin.qwenwork": "موصل Qwen Work",
        "plugin.trae": "موصل Trae",
        "plugin.workbuddy": "موصل WorkBuddy",
        "reason.balanceFailed": "فشل قراءة الرصيد",
        "reason.balanceTimeout": "انتهت مهلة قراءة الرصيد",
        "reason.channelStatus": "استجابة حالة القناة تنقصها حقول",
        "reason.creditsUnavailable": "الأرصدة غير متاحة",
        "reason.doubaoMissing": "موصل Doubao غير مثبَّت (dsh-connect-doubao)",
        "reason.exhausted": "نفدت الحصة المتاحة",
        "reason.expiryAt": "انتهاء الأرصدة التالية {time}",
        "reason.expiryMonth": "{value} تنتهي خلال 30 يومًا",
        "reason.http": "HTTP {status}",
        "reason.minimaxCodeMissing": "موصل MiniMax Code غير مثبَّت (dsh-connect-minimaxcode)",
        "reason.minimaxCodeExpired": "انتهت جلسة MiniMax Code — أعد فتح تطبيق سطح المكتب لتسجيل الدخول",
        "reason.qoderConnectMissing": "موصل Qoder غير مثبَّت (dsh-qoder-connect)",
        "reason.qoderUnlimited": "غير محدود",
        "reason.noAccount": "لم يُرجَع أي حساب",
        "reason.noConnection": "خدمة اتصال المضيف غير متاحة",
        "reason.notRead": "لم تُقرأ",
        "reason.quotaReset": "إعادة ضبط الحصة {time}",
        "reason.quotaUnavailable": "الحصة غير متاحة",
        "reason.qwenworkMissing": "موصل Qwen Work غير مثبَّت (dsh-qwenwork-connect)",
        "reason.readFailed": "فشلت القراءة",
        "reason.rejected": "رُفض الاستدعاء",
        "reason.signedOut": "غير مسجَّل الدخول",
        "reason.stale": "قراءة الأرصدة قد لا تكون حديثة",
        "reason.statusUnavailable": "الحالة غير متاحة",
        "reason.timeout": "انتهت مهلة القراءة",
        "reason.unreadable": "تعذّرت القراءة",
        "region.cn": "الصين القارية",
        "region.cnShort": "CN",
        "region.intl": "دولي",
        "region.intlShort": "INT",
        "settings.enable": "تفعيل",
        "settings.features": "الميزات",
        "settings.footnote": "محفوظ على هذا الجهاز فقط · سطح المكتب والهاتف يتشاركان إعدادًا واحدًا",
        "settings.group": "المجموعة {n}",
        "settings.guide": "تحتاج موصلًا آخر؟ اعرض هذا الدليل على الذكاء الاصطناعي ↗",
        "settings.imageStrip": "شريط صور الجلسة",
        "settings.imageStripDesc": "يعرض الصور الناتجة في هذه الجلسة فوق حقل الكتابة، جنبًا إلى جنب.",
        "settings.introAfter": "ولا تُرفع إلى أي خدمة.",
        "settings.introBefore": "يتحكم في الميزات الظاهرة في لوحة الأرصدة وفي تلوين الكلمات المفتاحية في قائمة النماذج. تُحفظ الإعدادات على",
        "settings.keyword": "تلوين كلمات النماذج المفتاحية",
        "settings.keywordDesc": "يلوّن أسماء النماذج في القائمة حسب قوائم كلماتك المفتاحية.",
        "settings.keywordHint": "افصل الكلمات بفواصل أو أسطر جديدة أو الفاصلة الصينية (、)؛ المطابقة غير حساسة لحالة الأحرف وتُلوَّن داخل أسماء النماذج. سطح المكتب والهاتف يتشاركان إعدادًا واحدًا.",
        "settings.keywordPlaceholder": "مثال: flash, pro, free",
        "settings.language": "اللغة",
        "settings.local": "هذا الجهاز",
        "settings.overview": "نظرة عامة",
        "settings.plugins": "حالة الإضافات",
        "settings.pluginsHint": "تأتي الأرصدة من الإضافات أدناه. الإضافات الناقصة تخفي قنواتها فقط ولا تُطلق أخطاء.",
        "settings.pluginsOff": "غير مثبَّت",
        "settings.pluginsOn": "مُفعَّل",
        "settings.pluginsRead": "لم تُقرأ",
        "settings.pocketDesc": "dsh-pocket-app — زامن DSH والأرصدة إلى هاتفك؛ اضبطه مرة واحدة للطرفين.",
        "settings.pocketTitle": "ضع DSH في جيبك",
        "settings.wordCount": "الكلمات: {n}",
        "tag.discount": "{value}",
        "tag.discountTitle": "خصم خارج الذروة/العرض: {value}",
        "tag.discountTitleWindow": "خصم خارج الذروة/العرض: {value} ({window})",
        "tag.free": "مجاني",
        "tag.freeTitle": "يُحتسب هذا النموذج بمعامل 0× الآن",
        "tag.limitedDiscount": "{value} لفترة محدودة",
        "tag.offPeakDiscount": "{value} خارج الذروة",
        "tooltip.credits": "الأرصدة {value}",
        "tooltip.expiring": "قريب الانتهاء {value}",
        "tooltip.expiringAmong": "منها {value} قريب الانتهاء",
        "tooltip.providerAccounts": "الحسابات: {n}",
        "window.monthly": "شهري",
        "window.rolling": "5 ساعات",
        "window.weekly": "أسبوعي",
      },
      bn: {
        "channel.doubao": "Doubao",
        "channel.minimaxCode": "MiniMax Code",
        "channel.qwenwork": "Qwen Work",
        "channel.qwenworkIntl": "Qwen Work (আন্তর্জাতিক)",
        "channel.qoderConnect": "Qoder Connect",
        "channel.qoderConnectIntl": "Qoder Connect Global",
        "goReset.in": "{countdown} পরে রিসেট",
        "goReset.now": "শিগগির রিসেট",
        "host.account": "অ্যাকাউন্ট",
        "host.accountAlt": "প্রোফাইল",
        "host.collapseSidebar": "সাইডবার গুটিয়ে নিন",
        "host.openSidebar": "সাইডবার খুলুন",
        "host.right": "ডানে",
        "host.settings": "সেটিংস",
        "image.close": "বন্ধ করুন",
        "image.copied": "ছবি কপি হয়েছে",
        "image.copy": "ছবি কপি করুন",
        "image.copyFailed": "কপি হয়নি, ডাউনলোড করে দেখুন",
        "image.download": "ছবি ডাউনলোড করুন",
        "image.downloadStarted": "ডাউনলোড শুরু হয়েছে",
        "image.insert": "ইনপুট বক্সে ঢোকান",
        "image.insertFailed": "ঢোকানো যায়নি, কপি করে দেখুন",
        "image.insertRejected": "ইনপুট বক্স এখন ছবি নিচ্ছে না; পরে আবার চেষ্টা করুন বা কপি করুন",
        "image.inserted": "ইনপুট বক্সে ঢোকানো হয়েছে",
        "image.next": "পরের",
        "image.prev": "আগের",
        "image.session": "সেশনের ছবি",
        "image.sessionN": "সেশনের ছবি {n}",
        "limit.busyBusy": "হালকা ভিড়",
        "limit.busyCongested": "ভীষণ ভিড়",
        "limit.busyTitle": "আপস্ট্রিম ভিড়ের মাত্রা: {level}",
        "limit.busyUnavailable": "অনুপলব্ধ",
        "limit.model": "এই মডেলে: {model}",
        "limit.modelBusy": "ভিড়",
        "limit.modelMany": "এই মডেলে {n}টি অ্যাকাউন্টই রেট-লিমিটেড",
        "limit.modelManyUntil": "এই মডেলে {n}টি অ্যাকাউন্টই রেট-লিমিটেড, সবচেয়ে আগে {time}-এ খুলবে",
        "limit.modelOne": "যাচাই করা অ্যাকাউন্টগুলো এই মডেলে রেট-লিমিটেড",
        "limit.modelOneUntil": "যাচাই করা অ্যাকাউন্টগুলো এই মডেলে রেট-লিমিটেড, সবচেয়ে আগে {time}-এ খুলবে",
        "limit.outOfCredit": "শেষ",
        "limit.queue": "সারি {n}",
        "limit.queued": "সারিতে",
        "limit.rateLimited": "রেট-লিমিটেড",
        "limit.resetAt": "{time}-এ রিসেট ({countdown} পরে)",
        "limit.sourceWide": "এই চ্যানেলের কোনো সদস্য অ্যাকাউন্ট ব্যবহারযোগ্য নয় ({n})",
        "limit.sourceWideUntil": "এই চ্যানেলের কোনো সদস্য অ্যাকাউন্ট ব্যবহারযোগ্য নয় ({n}), সবচেয়ে আগে {time}-এ",
        "ofm.buddy": "WorkBuddy (চীন)",
        "ofm.qodercn": "Qoder (চীন)",
        "ofm.workbuddy": "WorkBuddy (আন্তর্জাতিক)",
        "org.alibaba": "আলিবাবা",
        "org.bytedance": "বাইটড্যান্স",
        "org.huawei": "হুয়াওয়ে ক্লাউড",
        "org.iflytek": "আইফ্লাইটেক",
        "org.sensetime": "সেন্সটাইম",
        "org.tencent": "টেনসেন্ট",
        "org.youdao": "নেটইজ ইউডাও",
        "org.zhipu": "ঝিপু",
        "panel.accountsCount": "অ্যাকাউন্ট: {n}",
        "panel.aria": "কানেক্টর ক্রেডিট ওভারভিউ",
        "panel.colChannel": "চ্যানেল · অ্যাকাউন্ট",
        "panel.colCredits": "ক্রেডিট",
        "panel.colExpiring": "মেয়াদ",
        "panel.collapse": "গুটিয়ে নিন",
        "panel.credits": "ক্রেডিট",
        "panel.currentAccount": "বর্তমান অ্যাকাউন্ট",
        "panel.currentInUse": "ব্যবহারে",
        "panel.expand": "খুলুন",
        "panel.expandOverview": "ক্রেডিট ওভারভিউ খুলুন",
        "panel.expiringFull": "মেয়াদ শেষ হতে চলা ক্রেডিট",
        "panel.expiringShort": "মেয়াদ",
        "panel.expiringUnknown": "মেয়াদ শেষ হতে চলা ক্রেডিট (এই অ্যাকাউন্টের মেয়াদ পড়া যায়নি)",
        "panel.footPhone": "ফোনে DSH ব্যবহার করুন ↗",
        "panel.footUpdated": "আপডেট {time} · v{version}",
        "panel.freeModel": "ফ্রি-মডেল চ্যানেল: {reason}",
        "panel.freeModelUnavailable": "অনুপলব্ধ",
        "panel.gear": "ক্রেডিট ওভারভিউ সেটিংস",
        "panel.goUpdated": "{time}-এ আপডেট",
        "panel.goUsed": "{label} ব্যবহৃত {percent}%",
        "panel.groupAccounts": "{label} · অ্যাকাউন্ট: {n}",
        "panel.groupExpiring": "অ্যাকাউন্ট: {n} · মেয়াদ {value}",
        "panel.groupTotal": "অ্যাকাউন্ট: {n} · মোট {value}",
        "panel.limited": "সীমা",
        "panel.limitedAllHint": "রেট-লিমিটেড, ভিড় বা সারিতে থাকা অ্যাকাউন্ট: {n} (এই চ্যানেলগুলোতে ব্যবহারযোগ্য অ্যাকাউন্ট নেই)",
        "panel.limitedCount": "{n} সীমিত",
        "panel.limitedFor": "সীমা {countdown}",
        "panel.limitedGroup": "রেট-লিমিটেড বা সারিতে থাকা অ্যাকাউন্ট: {n}",
        "panel.limitedHint": "রেট-লিমিটেড, ভিড় বা সারিতে থাকা অ্যাকাউন্ট: {n}",
        "panel.limitedTitle": "{label} · রেট-লিমিটেড বা সারিতে থাকা সদস্য অ্যাকাউন্ট: {n}",
        "panel.limitedTitleUntil": "{label} · রেট-লিমিটেড বা সারিতে থাকা সদস্য অ্যাকাউন্ট: {n}, সবচেয়ে আগে {time}",
        "panel.loading": "লোড হচ্ছে",
        "panel.loadingExpiring": "মেয়াদী ক্রেডিট লোড হচ্ছে",
        "panel.loadingGoQuota": "তিন-উইন্ডো কোটা লোড হচ্ছে",
        "panel.member": "সদস্য অ্যাকাউন্ট",
        "panel.mobileExpand": "ক্রেডিট দেখতে ট্যাপ করুন",
        "panel.monthlyHigh": "মাসিক কোটা ব্যবহৃত {percent}%",
        "panel.noAccounts": "কোনো অ্যাকাউন্ট পাওয়া যায়নি",
        "panel.noCredits": "এখনও কোনো ক্রেডিট নেই",
        "panel.noExpiring": "মেয়াদ শেষ হতে চলা ক্রেডিট নেই",
        "panel.notRead": "পড়া হয়নি",
        "panel.notSelected": "নির্বাচিত নয়",
        "panel.phone": "ফোনে DSH ব্যবহার করুন",
        "panel.refresh": "ক্রেডিট রিফ্রেশ করুন",
        "panel.title": "ক্রেডিট ওভারভিউ",
        "panel.totalExpiringAll": "সব চ্যানেলে মেয়াদ শেষ: {value}",
        "panel.totalLoading": "লোড হচ্ছে",
        "panel.unnamedAccount": "নামহীন অ্যাকাউন্ট",
        "panel.usable": "খোলা {n}",
        "panel.usableTitle": "{label} · খোলা সদস্য অ্যাকাউন্ট: {n}",
        "plugin.doubao": "Doubao কানেক্টর",
        "plugin.freeModel": "ফ্রি-মডেল চ্যানেল প্যাক",
        "plugin.minimaxCode": "MiniMax Code কানেক্টর",
        "plugin.opencodeGo": "OpenCode Go",
        "plugin.qoder": "Qoder কানেক্টর",
        "plugin.qoderConnect": "Qoder কানেক্টর (masknull)",
        "plugin.qwenwork": "Qwen Work কানেক্টর",
        "plugin.trae": "Trae কানেক্টর",
        "plugin.workbuddy": "WorkBuddy কানেক্টর",
        "reason.balanceFailed": "ব্যালেন্স পড়া যায়নি",
        "reason.balanceTimeout": "ব্যালেন্স পড়ার সময় শেষ",
        "reason.channelStatus": "চ্যানেল স্ট্যাটাস উত্তরে ফিল্ড অনুপস্থিত",
        "reason.creditsUnavailable": "ক্রেডিট অনুপলব্ধ",
        "reason.doubaoMissing": "Doubao কানেক্টর ইনস্টল নেই (dsh-connect-doubao)",
        "reason.exhausted": "উপলব্ধ কোটা শেষ",
        "reason.expiryAt": "পরবর্তী ক্রেডিট মেয়াদ শেষ {time}",
        "reason.expiryMonth": "৩০ দিনে {value} মেয়াদ শেষ",
        "reason.http": "HTTP {status}",
        "reason.minimaxCodeMissing": "MiniMax Code কানেক্টর ইনস্টল নেই (dsh-connect-minimaxcode)",
        "reason.minimaxCodeExpired": "MiniMax Code সাইন-ইন মেয়াদোত্তীর্ণ — ডেস্কটপ অ্যাপ আবার খুলে সাইন ইন করুন",
        "reason.qoderConnectMissing": "Qoder কানেক্টর ইনস্টল নেই (dsh-qoder-connect)",
        "reason.qoderUnlimited": "সীমাহীন",
        "reason.noAccount": "কোনো অ্যাকাউন্ট ফেরত আসেনি",
        "reason.noConnection": "হোস্ট কানেকশন সার্ভিস অনুপলব্ধ",
        "reason.notRead": "পড়া হয়নি",
        "reason.quotaReset": "কোটা {time}-এ রিসেট",
        "reason.quotaUnavailable": "কোটা অনুপলব্ধ",
        "reason.qwenworkMissing": "Qwen Work কানেক্টর ইনস্টল নেই (dsh-qwenwork-connect)",
        "reason.readFailed": "পড়া যায়নি",
        "reason.rejected": "কল প্রত্যাখ্যাত",
        "reason.signedOut": "সাইন আউট",
        "reason.stale": "ক্রেডিট রিডিং পুরোনো হতে পারে",
        "reason.statusUnavailable": "স্ট্যাটাস অনুপলব্ধ",
        "reason.timeout": "পড়ার সময় শেষ",
        "reason.unreadable": "পড়া সম্ভব নয়",
        "region.cn": "মূল ভূখণ্ড চীন",
        "region.cnShort": "চীন",
        "region.intl": "আন্তর্জাতিক",
        "region.intlShort": "ইন্ট",
        "settings.enable": "চালু করুন",
        "settings.features": "ফিচার",
        "settings.footnote": "শুধু এই মেশিনে সংরক্ষিত · ডেস্কটপ ও ফোন একই কনফিগ ভাগ করে",
        "settings.group": "গ্রুপ {n}",
        "settings.guide": "আরেকটি কানেক্টর দরকার? এই গাইডটি আপনার AI-কে দেখান ↗",
        "settings.imageStrip": "সেশন ছবির স্ট্রিপ",
        "settings.imageStripDesc": "এই সেশনে তৈরি ছবিগুলো ইনপুট বক্সের উপরে পাশাপাশি দেখায়।",
        "settings.introAfter": "সংরক্ষিত হয়, কখনও আপলোড হয় না।",
        "settings.introBefore": "প্যানেলে কোন ফিচার দেখাবে আর মডেল তালিকায় কীওয়ার্ডের রং কেমন হবে, তা নিয়ন্ত্রণ করে। সেটিংস শুধু",
        "settings.keyword": "মডেল কীওয়ার্ড হাইলাইট",
        "settings.keywordDesc": "আপনার কীওয়ার্ড তালিকা অনুযায়ী মডেল তালিকার নাম রাঙায়।",
        "settings.keywordHint": "শব্দগুলো কমা, নতুন লাইন বা চীনা ডান্ডা (、) দিয়ে আলাদা করুন; মিল বড়-ছোট হাতের অক্ষরে একই ধরনের, এবং মিলে যাওয়া অংশ মডেল নামে রঙিন হয়। ডেস্কটপ ও ফোন একই কনফিগ ভাগ করে।",
        "settings.keywordPlaceholder": "যেমন: flash, pro, free",
        "settings.language": "ভাষা",
        "settings.local": "এই মেশিনে",
        "settings.overview": "ওভারভিউ",
        "settings.plugins": "প্লাগইন স্ট্যাটাস",
        "settings.pluginsHint": "ক্রেডিট নিচের প্লাগইনগুলো থেকে আসে। না থাকলে শুধু সংশ্লিষ্ট চ্যানেল লুকায়; কোনো ত্রুটি দেখায় না।",
        "settings.pluginsOff": "ইনস্টল নেই",
        "settings.pluginsOn": "সক্রিয়",
        "settings.pluginsRead": "পড়া হয়নি",
        "settings.pocketDesc": "dsh-pocket-app — DSH ও ক্রেডিট ফোনে সিঙ্ক করুন; একবার সেট করলেই দুই প্রান্তে কাজ করবে।",
        "settings.pocketTitle": "DSH পকেটে নিন",
        "settings.wordCount": "শব্দ: {n}",
        "tag.discount": "{value}",
        "tag.discountTitle": "অফ-পিক/প্রোমো ছাড়: {value}",
        "tag.discountTitleWindow": "অফ-পিক/প্রোমো ছাড়: {value} ({window})",
        "tag.free": "ফ্রি",
        "tag.freeTitle": "এই মডেল এখন 0× হারে বিল হয়",
        "tag.limitedDiscount": "সীমিত সময় {value}",
        "tag.offPeakDiscount": "অফ-পিক {value}",
        "tooltip.credits": "ক্রেডিট {value}",
        "tooltip.expiring": "মেয়াদ {value}",
        "tooltip.expiringAmong": "এর মধ্যে {value} মেয়াদ শেষ হবে",
        "tooltip.providerAccounts": "অ্যাকাউন্ট: {n}",
        "window.monthly": "মাসিক",
        "window.rolling": "5 ঘণ্টা",
        "window.weekly": "সাপ্তাহিক",
      },
      pt: {
        "channel.doubao": "Doubao",
        "channel.minimaxCode": "MiniMax Code",
        "channel.qwenwork": "Qwen Work",
        "channel.qwenworkIntl": "Qwen Work Internacional",
        "channel.qoderConnect": "Qoder Connect",
        "channel.qoderConnectIntl": "Qoder Connect Global",
        "goReset.in": "Reinicia em {countdown}",
        "goReset.now": "Reinicia em breve",
        "host.account": "Conta",
        "host.accountAlt": "Perfil",
        "host.collapseSidebar": "Recolher barra lateral",
        "host.openSidebar": "Abrir barra lateral",
        "host.right": "direita",
        "host.settings": "Configurações",
        "image.close": "Fechar",
        "image.copied": "Imagem copiada",
        "image.copy": "Copiar imagem",
        "image.copyFailed": "Falha ao copiar; tente baixar",
        "image.download": "Baixar imagem",
        "image.downloadStarted": "Download iniciado",
        "image.insert": "Inserir no campo de mensagem",
        "image.insertFailed": "Falha ao inserir; tente copiar",
        "image.insertRejected": "O campo de mensagem não aceita imagens agora; tente mais tarde ou copie",
        "image.inserted": "Inserido no campo de mensagem",
        "image.next": "Próxima",
        "image.prev": "Anterior",
        "image.session": "Imagem da sessão",
        "image.sessionN": "Imagem da sessão {n}",
        "limit.busyBusy": "Congestão leve",
        "limit.busyCongested": "Congestão alta",
        "limit.busyTitle": "Nível de congestão da origem: {level}",
        "limit.busyUnavailable": "Indisponível",
        "limit.model": "este modelo: {model}",
        "limit.modelBusy": "Congestionado",
        "limit.modelMany": "Contas limitadas neste modelo: {n}",
        "limit.modelManyUntil": "Contas limitadas neste modelo: {n}, recuperação mais próxima {time}",
        "limit.modelOne": "As contas verificadas estão limitadas neste modelo",
        "limit.modelOneUntil": "As contas verificadas estão limitadas neste modelo, recuperação mais próxima {time}",
        "limit.outOfCredit": "Esgotado",
        "limit.queue": "Fila {n}",
        "limit.queued": "Na fila",
        "limit.rateLimited": "Limitado",
        "limit.resetAt": "reinicia {time} (em {countdown})",
        "limit.sourceWide": "Nenhuma conta de membro utilizável neste canal ({n})",
        "limit.sourceWideUntil": "Nenhuma conta de membro utilizável neste canal ({n}), recuperação mais próxima {time}",
        "ofm.buddy": "WorkBuddy (China)",
        "ofm.qodercn": "Qoder (China)",
        "ofm.workbuddy": "WorkBuddy (Internacional)",
        "org.alibaba": "Alibaba",
        "org.bytedance": "ByteDance",
        "org.huawei": "Huawei Cloud",
        "org.iflytek": "iFlytek",
        "org.sensetime": "SenseTime",
        "org.tencent": "Tencent",
        "org.youdao": "NetEase Youdao",
        "org.zhipu": "Zhipu",
        "panel.accountsCount": "Contas: {n}",
        "panel.aria": "Visão geral dos créditos dos conectores",
        "panel.colChannel": "Canal · Conta",
        "panel.colCredits": "Créditos",
        "panel.colExpiring": "Expira",
        "panel.collapse": "Recolher",
        "panel.credits": "Créditos",
        "panel.currentAccount": "Conta atual",
        "panel.currentInUse": "Em uso",
        "panel.expand": "Expandir",
        "panel.expandOverview": "Expandir visão geral dos créditos",
        "panel.expiringFull": "Créditos a expirar",
        "panel.expiringShort": "Expira",
        "panel.expiringUnknown": "Créditos a expirar (sem leitura de expiração para esta conta)",
        "panel.footPhone": "Use o DSH no celular ↗",
        "panel.footUpdated": "Atualizado {time} · v{version}",
        "panel.freeModel": "Canais de modelos gratuitos: {reason}",
        "panel.freeModelUnavailable": "indisponível",
        "panel.gear": "Configurações da visão geral dos créditos",
        "panel.goUpdated": "Atualizado {time}",
        "panel.goUsed": "{label}: {percent}% usado",
        "panel.groupAccounts": "{label} · Contas: {n}",
        "panel.groupExpiring": "Contas: {n} · Expira {value}",
        "panel.groupTotal": "Contas: {n} · Total {value}",
        "panel.limited": "Lim",
        "panel.limitedAllHint": "Contas limitadas, congestionadas ou na fila: {n} (sem conta utilizável nestes canais)",
        "panel.limitedCount": "{n} limitadas",
        "panel.limitedFor": "Lim {countdown}",
        "panel.limitedGroup": "Contas limitadas ou na fila: {n}",
        "panel.limitedHint": "Contas limitadas, congestionadas ou na fila: {n}",
        "panel.limitedTitle": "{label} · contas de membro limitadas ou na fila: {n}",
        "panel.limitedTitleUntil": "{label} · contas de membro limitadas ou na fila: {n}, recuperação mais próxima {time}",
        "panel.loading": "Carregando",
        "panel.loadingExpiring": "Carregando créditos a expirar",
        "panel.loadingGoQuota": "Carregando cota de três janelas",
        "panel.member": "Conta de membro",
        "panel.mobileExpand": "Toque para ver os créditos",
        "panel.monthlyHigh": "Cota mensal usada: {percent}%",
        "panel.noAccounts": "Nenhuma conta encontrada",
        "panel.noCredits": "Ainda sem créditos",
        "panel.noExpiring": "Nenhum crédito a expirar",
        "panel.notRead": "Não lido",
        "panel.notSelected": "Não selecionado",
        "panel.phone": "Use o DSH no celular",
        "panel.refresh": "Atualizar créditos",
        "panel.title": "Visão geral dos créditos",
        "panel.totalExpiringAll": "Total a expirar em todos os canais: {value}",
        "panel.totalLoading": "Carregando",
        "panel.unnamedAccount": "Conta sem nome",
        "panel.usable": "Abertas {n}",
        "panel.usableTitle": "{label} · contas de membro abertas: {n}",
        "plugin.doubao": "Conector Doubao",
        "plugin.freeModel": "Pacote de canais de modelos gratuitos",
        "plugin.minimaxCode": "Conector MiniMax Code",
        "plugin.opencodeGo": "OpenCode Go",
        "plugin.qoder": "Conector Qoder",
        "plugin.qoderConnect": "Conector Qoder (masknull)",
        "plugin.qwenwork": "Conector Qwen Work",
        "plugin.trae": "Conector Trae",
        "plugin.workbuddy": "Conector WorkBuddy",
        "reason.balanceFailed": "Falha ao ler o saldo",
        "reason.balanceTimeout": "Tempo esgotado ao ler o saldo",
        "reason.channelStatus": "Resposta de status do canal incompleta",
        "reason.creditsUnavailable": "Créditos indisponíveis",
        "reason.doubaoMissing": "Conector Doubao não instalado (dsh-connect-doubao)",
        "reason.exhausted": "Cota disponível esgotada",
        "reason.expiryAt": "Próxima expiração de créditos {time}",
        "reason.expiryMonth": "{value} expira em 30 dias",
        "reason.http": "HTTP {status}",
        "reason.minimaxCodeMissing": "Conector MiniMax Code não instalado (dsh-connect-minimaxcode)",
        "reason.minimaxCodeExpired": "Sessão do MiniMax Code expirou — reabra o app de desktop para entrar novamente",
        "reason.qoderConnectMissing": "Conector Qoder não instalado (dsh-qoder-connect)",
        "reason.qoderUnlimited": "Ilimitado",
        "reason.noAccount": "Nenhuma conta retornada",
        "reason.noConnection": "Serviço de conexão do host indisponível",
        "reason.notRead": "Não lido",
        "reason.quotaReset": "Cota reinicia {time}",
        "reason.quotaUnavailable": "Cota indisponível",
        "reason.qwenworkMissing": "Conector Qwen Work não instalado (dsh-qwenwork-connect)",
        "reason.readFailed": "Falha na leitura",
        "reason.rejected": "Chamada rejeitada",
        "reason.signedOut": "Sessão encerrada",
        "reason.stale": "A leitura de créditos pode estar desatualizada",
        "reason.statusUnavailable": "Status indisponível",
        "reason.timeout": "Tempo de leitura esgotado",
        "reason.unreadable": "Não é possível ler",
        "region.cn": "China continental",
        "region.cnShort": "CN",
        "region.intl": "Internacional",
        "region.intlShort": "INT",
        "settings.enable": "Ativar",
        "settings.features": "Recursos",
        "settings.footnote": "Salvo apenas neste computador · desktop e celular compartilham a configuração",
        "settings.group": "Grupo {n}",
        "settings.guide": "Precisa de outro conector? Mostre este guia à sua IA ↗",
        "settings.imageStrip": "Faixa de imagens da sessão",
        "settings.imageStripDesc": "Mostra as imagens geradas nesta sessão acima do campo de mensagem, lado a lado.",
        "settings.introAfter": "e nunca são enviadas.",
        "settings.introBefore": "Controla quais recursos do painel aparecem e a coloração por palavras-chave na lista de modelos. As configurações são salvas",
        "settings.keyword": "Destaque de palavras-chave em modelos",
        "settings.keywordDesc": "Colore os nomes dos modelos na lista conforme suas listas de palavras-chave.",
        "settings.keywordHint": "Separe as palavras com vírgulas, quebras de linha ou a vírgula de enumeração chinesa; a correspondência ignora maiúsculas e minúsculas e os trechos encontrados são coloridos nos nomes dos modelos. Desktop e celular compartilham a mesma configuração.",
        "settings.keywordPlaceholder": "ex.: flash, pro, grátis",
        "settings.language": "Idioma",
        "settings.local": "neste computador",
        "settings.overview": "Visão geral",
        "settings.plugins": "Status dos plugins",
        "settings.pluginsHint": "Os créditos vêm dos plugins abaixo. Plugins ausentes apenas ocultam seus canais; nenhum erro é exibido.",
        "settings.pluginsOff": "Não instalado",
        "settings.pluginsOn": "Ativado",
        "settings.pluginsRead": "Não lido",
        "settings.pocketDesc": "dsh-pocket-app — sincronize o DSH e os créditos com o celular; configure uma vez para os dois lados.",
        "settings.pocketTitle": "Leve o DSH no bolso",
        "settings.wordCount": "Palavras: {n}",
        "tag.discount": "{value}",
        "tag.discountTitle": "Desconto fora de pico/promoção: {value}",
        "tag.discountTitleWindow": "Desconto fora de pico/promoção: {value} ({window})",
        "tag.free": "Grátis",
        "tag.freeTitle": "Este modelo é cobrado a 0× agora",
        "tag.limitedDiscount": "Por tempo limitado {value}",
        "tag.offPeakDiscount": "Fora de pico {value}",
        "tooltip.credits": "Créditos {value}",
        "tooltip.expiring": "Expira {value}",
        "tooltip.expiringAmong": "sendo {value} a expirar",
        "tooltip.providerAccounts": "Contas: {n}",
        "window.monthly": "Mensal",
        "window.rolling": "5 horas",
        "window.weekly": "Semanal",
      },
      ur: {
        "channel.doubao": "Doubao",
        "channel.minimaxCode": "MiniMax Code",
        "channel.qwenwork": "Qwen Work",
        "channel.qwenworkIntl": "Qwen Work (بین الاقوامی)",
        "channel.qoderConnect": "Qoder Connect",
        "channel.qoderConnectIntl": "Qoder Connect Global",
        "goReset.in": "{countdown} میں ری سیٹ",
        "goReset.now": "جلد ری سیٹ",
        "host.account": "اکاؤنٹ",
        "host.accountAlt": "پروفائل",
        "host.collapseSidebar": "سائیڈبار سمیٹیں",
        "host.openSidebar": "سائیڈبار کھولیں",
        "host.right": "دائیں",
        "host.settings": "ترتیبات",
        "image.close": "بند کریں",
        "image.copied": "تصویر کاپی ہو گئی",
        "image.copy": "تصویر کاپی کریں",
        "image.copyFailed": "کاپی نہیں ہوئی، ڈاؤن لوڈ آزمائیں",
        "image.download": "تصویر ڈاؤن لوڈ کریں",
        "image.downloadStarted": "ڈاؤن لوڈ شروع",
        "image.insert": "ان پٹ باکس میں ڈالیں",
        "image.insertFailed": "ڈالنا نہیں ہوا، کاپی آزمائیں",
        "image.insertRejected": "ان پٹ باکس ابھی تصویریں نہیں لے رہا؛ بعد میں دوبارہ کوشش کریں یا کاپی کریں",
        "image.inserted": "ان پٹ باکس میں ڈال دیا",
        "image.next": "اگلی",
        "image.prev": "پچھلی",
        "image.session": "سیشن تصویر",
        "image.sessionN": "سیشن تصویر {n}",
        "limit.busyBusy": "ہلکی بھیڑ",
        "limit.busyCongested": "شدید بھیڑ",
        "limit.busyTitle": "اپ اسٹریم بھیڑ کی سطح: {level}",
        "limit.busyUnavailable": "دستیاب نہیں",
        "limit.model": "اس ماڈل پر: {model}",
        "limit.modelBusy": "بھیڑ",
        "limit.modelMany": "اس ماڈل پر تمام {n} اکاؤنٹس ریٹ لمٹ ہیں",
        "limit.modelManyUntil": "اس ماڈل پر تمام {n} اکاؤنٹس ریٹ لمٹ ہیں، سب سے پہلے {time} پر کھلیں گے",
        "limit.modelOne": "جانچے گئے اکاؤنٹس اس ماڈل پر ریٹ لمٹ ہیں",
        "limit.modelOneUntil": "جانچے گئے اکاؤنٹس اس ماڈل پر ریٹ لمٹ ہیں، سب سے پہلے {time} پر کھلیں گے",
        "limit.outOfCredit": "ختم",
        "limit.queue": "قطار {n}",
        "limit.queued": "قطار میں",
        "limit.rateLimited": "ریٹ لمٹ",
        "limit.resetAt": "{time} پر ری سیٹ ({countdown} میں)",
        "limit.sourceWide": "اس چینل کا کوئی ممبر اکاؤنٹ قابل استعمال نہیں ({n})",
        "limit.sourceWideUntil": "اس چینل کا کوئی ممبر اکاؤنٹ قابل استعمال نہیں ({n})، سب سے پہلے {time}",
        "ofm.buddy": "WorkBuddy (چین)",
        "ofm.qodercn": "Qoder (چین)",
        "ofm.workbuddy": "WorkBuddy (بین الاقوامی)",
        "org.alibaba": "علی بابا",
        "org.bytedance": "بائٹ ڈانس",
        "org.huawei": "ہواوے کلاؤڈ",
        "org.iflytek": "آئی فلائی ٹیک",
        "org.sensetime": "سینس ٹائم",
        "org.tencent": "ٹینسنٹ",
        "org.youdao": "نیٹ ایز یوڈاؤ",
        "org.zhipu": "زی پو",
        "panel.accountsCount": "اکاؤنٹس: {n}",
        "panel.aria": "کنیکٹر کریڈٹس کا جائزہ",
        "panel.colChannel": "چینل · اکاؤنٹ",
        "panel.colCredits": "کریڈٹس",
        "panel.colExpiring": "میعاد",
        "panel.collapse": "سمیٹیں",
        "panel.credits": "کریڈٹس",
        "panel.currentAccount": "موجودہ اکاؤنٹ",
        "panel.currentInUse": "استعمال میں",
        "panel.expand": "پھیلائیں",
        "panel.expandOverview": "کریڈٹس کا جائزہ کھولیں",
        "panel.expiringFull": "میعاد ختم ہونے والے کریڈٹس",
        "panel.expiringShort": "میعاد",
        "panel.expiringUnknown": "میعاد ختم ہونے والے کریڈٹس (اس اکاؤنٹ کی میعاد نہیں پڑھی گئی)",
        "panel.footPhone": "فون پر DSH استعمال کریں ↗",
        "panel.footUpdated": "اپ ڈیٹ {time} · v{version}",
        "panel.freeModel": "مفت ماڈل چینلز: {reason}",
        "panel.freeModelUnavailable": "دستیاب نہیں",
        "panel.gear": "کریڈٹس جائزے کی ترتیبات",
        "panel.goUpdated": "{time} پر اپ ڈیٹ",
        "panel.goUsed": "{label} استعمال {percent}%",
        "panel.groupAccounts": "{label} · اکاؤنٹس: {n}",
        "panel.groupExpiring": "اکاؤنٹس: {n} · میعاد {value}",
        "panel.groupTotal": "اکاؤنٹس: {n} · کل {value}",
        "panel.limited": "حد",
        "panel.limitedAllHint": "ریٹ لمٹ، بھیڑ یا قطار والے اکاؤنٹس: {n} (ان چینلز پر کوئی قابل استعمال اکاؤنٹ نہیں)",
        "panel.limitedCount": "{n} محدود",
        "panel.limitedFor": "حد {countdown}",
        "panel.limitedGroup": "ریٹ لمٹ یا قطار والے اکاؤنٹس: {n}",
        "panel.limitedHint": "ریٹ لمٹ، بھیڑ یا قطار والے اکاؤنٹس: {n}",
        "panel.limitedTitle": "{label} · ریٹ لمٹ یا قطار والے ممبر اکاؤنٹس: {n}",
        "panel.limitedTitleUntil": "{label} · ریٹ لمٹ یا قطار والے ممبر اکاؤنٹس: {n}، سب سے پہلے {time}",
        "panel.loading": "لوڈ ہو رہا ہے",
        "panel.loadingExpiring": "میعاد والے کریڈٹس لوڈ ہو رہے ہیں",
        "panel.loadingGoQuota": "تین ونڈو کوٹہ لوڈ ہو رہا ہے",
        "panel.member": "ممبر اکاؤنٹ",
        "panel.mobileExpand": "کریڈٹس دیکھنے کے لیے ٹیپ کریں",
        "panel.monthlyHigh": "ماہانہ کوٹہ استعمال {percent}%",
        "panel.noAccounts": "کوئی اکاؤنٹ نہیں ملا",
        "panel.noCredits": "ابھی کوئی کریڈٹ نہیں",
        "panel.noExpiring": "میعاد ختم ہونے والے کریڈٹس نہیں",
        "panel.notRead": "نہیں پڑھا",
        "panel.notSelected": "منتخب نہیں",
        "panel.phone": "فون پر DSH استعمال کریں",
        "panel.refresh": "کریڈٹس ریفریش کریں",
        "panel.title": "کریڈٹس کا جائزہ",
        "panel.totalExpiringAll": "تمام چینلز کی میعاد: {value}",
        "panel.totalLoading": "لوڈ ہو رہا ہے",
        "panel.unnamedAccount": "بے نام اکاؤنٹ",
        "panel.usable": "کھلے {n}",
        "panel.usableTitle": "{label} · کھلے ممبر اکاؤنٹس: {n}",
        "plugin.doubao": "Doubao کنیکٹر",
        "plugin.freeModel": "مفت ماڈل چینل پیک",
        "plugin.minimaxCode": "MiniMax Code کنیکٹر",
        "plugin.opencodeGo": "OpenCode Go",
        "plugin.qoder": "Qoder کنیکٹر",
        "plugin.qoderConnect": "Qoder کنیکٹر (masknull)",
        "plugin.qwenwork": "Qwen Work کنیکٹر",
        "plugin.trae": "Trae کنیکٹر",
        "plugin.workbuddy": "WorkBuddy کنیکٹر",
        "reason.balanceFailed": "بیلنس پڑھنا ناکام",
        "reason.balanceTimeout": "بیلنس پڑھنے کا وقت ختم",
        "reason.channelStatus": "چینل اسٹیٹس جواب میں فیلڈز غائب ہیں",
        "reason.creditsUnavailable": "کریڈٹس دستیاب نہیں",
        "reason.doubaoMissing": "Doubao کنیکٹر انسٹال نہیں (dsh-connect-doubao)",
        "reason.exhausted": "دستیاب کوٹہ ختم",
        "reason.expiryAt": "اگلے کریڈٹس کی میعاد {time}",
        "reason.expiryMonth": "30 دن میں {value} میعاد ختم",
        "reason.http": "HTTP {status}",
        "reason.minimaxCodeMissing": "MiniMax Code کنیکٹر انسٹال نہیں (dsh-connect-minimaxcode)",
        "reason.minimaxCodeExpired": "MiniMax Code سائن اِن کی میعاد ختم — ڈیسک ٹاپ ایپ دوبارہ کھول کر سائن اِن کریں",
        "reason.qoderConnectMissing": "Qoder کنیکٹر انسٹال نہیں (dsh-qoder-connect)",
        "reason.qoderUnlimited": "لامحدود",
        "reason.noAccount": "کوئی اکاؤنٹ واپس نہیں آیا",
        "reason.noConnection": "ہوسٹ کنکشن سروس دستیاب نہیں",
        "reason.notRead": "نہیں پڑھا",
        "reason.quotaReset": "کوٹہ {time} پر ری سیٹ",
        "reason.quotaUnavailable": "کوٹہ دستیاب نہیں",
        "reason.qwenworkMissing": "Qwen Work کنیکٹر انسٹال نہیں (dsh-qwenwork-connect)",
        "reason.readFailed": "پڑھنا ناکام",
        "reason.rejected": "کال مسترد",
        "reason.signedOut": "سائن آؤٹ",
        "reason.stale": "کریڈٹ ریڈنگ پرانی ہو سکتی ہے",
        "reason.statusUnavailable": "اسٹیٹس دستیاب نہیں",
        "reason.timeout": "پڑھنے کا وقت ختم",
        "reason.unreadable": "پڑھا نہیں جا سکا",
        "region.cn": "مین لینڈ چین",
        "region.cnShort": "چین",
        "region.intl": "بین الاقوامی",
        "region.intlShort": "انٹر",
        "settings.enable": "فعال کریں",
        "settings.features": "خصوصیات",
        "settings.footnote": "صرف اسی مشین پر محفوظ · ڈیسک ٹاپ اور فون ایک ہی کنفیگ شیئر کرتے ہیں",
        "settings.group": "گروپ {n}",
        "settings.guide": "کوئی اور کنیکٹر چاہیے؟ یہ گائیڈ اپنے AI کو دکھائیں ↗",
        "settings.imageStrip": "سیشن تصویر پٹی",
        "settings.imageStripDesc": "اس سیشن میں بنی تصویریں ان پٹ باکس کے اوپر ساتھ ساتھ دکھاتا ہے۔",
        "settings.introAfter": "محفوظ ہوتی ہیں، کبھی اپ لوڈ نہیں ہوتیں۔",
        "settings.introBefore": "یہ طے کرتا ہے کہ پینل میں کون سی خصوصیات دکھیں اور ماڈل فہرست میں کلیدی الفاظ کی رنگت کیسی ہو۔ ترتیبات صرف",
        "settings.keyword": "ماڈل کلیدی لفظ نمایاں کرنا",
        "settings.keywordDesc": "آپ کی کلیدی لفظ فہرستوں کے مطابق ماڈل فہرست میں ناموں کو رنگتا ہے۔",
        "settings.keywordHint": "الفاظ کو کوما، نئی سطر یا چینی ڈنڈا (、) سے الگ کریں؛ موازنہ بڑے اور چھوٹے حروف میں ایک جیسا ہے اور ملنے والے حصے ماڈل نام میں رنگے جاتے ہیں۔ ڈیسک ٹاپ اور فون ایک ہی کنفیگ شیئر کرتے ہیں۔",
        "settings.keywordPlaceholder": "مثلاً: flash, pro, free",
        "settings.language": "زبان",
        "settings.local": "اسی مشین پر",
        "settings.overview": "جائزہ",
        "settings.plugins": "پلگ ان اسٹیٹس",
        "settings.pluginsHint": "کریڈٹس نیچے دیے پلگ انز سے آتے ہیں۔ نہ ہونے پر صرف ان کے چینل چھپتے ہیں؛ کوئی خرابی نہیں آتی۔",
        "settings.pluginsOff": "انسٹال نہیں",
        "settings.pluginsOn": "فعال",
        "settings.pluginsRead": "نہیں پڑھا",
        "settings.pocketDesc": "dsh-pocket-app — DSH اور کریڈٹس فون پر سنک کریں؛ ایک بار سیٹ کریں، دونوں طرف لاگو۔",
        "settings.pocketTitle": "DSH کو جیب میں رکھیں",
        "settings.wordCount": "الفاظ: {n}",
        "tag.discount": "{value}",
        "tag.discountTitle": "آف پیک/پرومو رعایت: {value}",
        "tag.discountTitleWindow": "آف پیک/پرومو رعایت: {value} ({window})",
        "tag.free": "مفت",
        "tag.freeTitle": "یہ ماڈل ابھی 0× پر بل ہوتا ہے",
        "tag.limitedDiscount": "محدود وقت {value}",
        "tag.offPeakDiscount": "آف پیک {value}",
        "tooltip.credits": "کریڈٹس {value}",
        "tooltip.expiring": "میعاد {value}",
        "tooltip.expiringAmong": "اس میں سے {value} کی میعاد ختم",
        "tooltip.providerAccounts": "اکاؤنٹس: {n}",
        "window.monthly": "ماہانہ",
        "window.rolling": "5 گھنٹے",
        "window.weekly": "ہفتہ وار",
      },
      id: {
        "channel.doubao": "Doubao",
        "channel.minimaxCode": "MiniMax Code",
        "channel.qwenwork": "Qwen Work",
        "channel.qwenworkIntl": "Qwen Work (Internasional)",
        "channel.qoderConnect": "Qoder Connect",
        "channel.qoderConnectIntl": "Qoder Connect Global",
        "goReset.in": "Reset dalam {countdown}",
        "goReset.now": "Segera reset",
        "host.account": "Akun",
        "host.accountAlt": "Profil",
        "host.collapseSidebar": "Ciutkan bilah sisi",
        "host.openSidebar": "Buka bilah sisi",
        "host.right": "kanan",
        "host.settings": "Pengaturan",
        "image.close": "Tutup",
        "image.copied": "Gambar disalin",
        "image.copy": "Salin gambar",
        "image.copyFailed": "Gagal menyalin, coba unduh saja",
        "image.download": "Unduh gambar",
        "image.downloadStarted": "Unduhan dimulai",
        "image.insert": "Sisipkan ke kolom input",
        "image.insertFailed": "Gagal menyisipkan, coba salin saja",
        "image.insertRejected": "Kolom input sedang tidak menerima gambar; coba lagi nanti atau salin saja",
        "image.inserted": "Disisipkan ke kolom input",
        "image.next": "Berikutnya",
        "image.prev": "Sebelumnya",
        "image.session": "Gambar sesi",
        "image.sessionN": "Gambar sesi {n}",
        "limit.busyBusy": "Kemacetan ringan",
        "limit.busyCongested": "Kemacetan berat",
        "limit.busyTitle": "Tingkat kemacetan upstream: {level}",
        "limit.busyUnavailable": "Tidak tersedia",
        "limit.model": "model ini: {model}",
        "limit.modelBusy": "Macet",
        "limit.modelMany": "Semua {n} akun dibatasi pada model ini",
        "limit.modelManyUntil": "Semua {n} akun dibatasi pada model ini, pemulihan tercepat {time}",
        "limit.modelOne": "Akun yang diuji dibatasi pada model ini",
        "limit.modelOneUntil": "Akun yang diuji dibatasi pada model ini, pemulihan tercepat {time}",
        "limit.outOfCredit": "Habis",
        "limit.queue": "Antrean {n}",
        "limit.queued": "Antre",
        "limit.rateLimited": "Dibatasi",
        "limit.resetAt": "reset {time} (dalam {countdown})",
        "limit.sourceWide": "Tidak ada akun anggota yang bisa dipakai di kanal ini ({n})",
        "limit.sourceWideUntil": "Tidak ada akun anggota yang bisa dipakai di kanal ini ({n}), pemulihan tercepat {time}",
        "ofm.buddy": "WorkBuddy (Tiongkok)",
        "ofm.qodercn": "Qoder (Tiongkok)",
        "ofm.workbuddy": "WorkBuddy (Internasional)",
        "org.alibaba": "Alibaba",
        "org.bytedance": "ByteDance",
        "org.huawei": "Huawei Cloud",
        "org.iflytek": "iFlytek",
        "org.sensetime": "SenseTime",
        "org.tencent": "Tencent",
        "org.youdao": "NetEase Youdao",
        "org.zhipu": "Zhipu",
        "panel.accountsCount": "Akun: {n}",
        "panel.aria": "Ringkasan kredit konektor",
        "panel.colChannel": "Kanal · Akun",
        "panel.colCredits": "Kredit",
        "panel.colExpiring": "Segera habis",
        "panel.collapse": "Ciutkan",
        "panel.credits": "Kredit",
        "panel.currentAccount": "Akun saat ini",
        "panel.currentInUse": "Sedang dipakai",
        "panel.expand": "Perluas",
        "panel.expandOverview": "Perluas ringkasan kredit",
        "panel.expiringFull": "Kredit segera habis",
        "panel.expiringShort": "Segera habis",
        "panel.expiringUnknown": "Kredit segera habis (akun ini tidak punya bacaan)",
        "panel.footPhone": "Pakai DSH di ponsel ↗",
        "panel.footUpdated": "Diperbarui {time} · v{version}",
        "panel.freeModel": "Kanal model gratis: {reason}",
        "panel.freeModelUnavailable": "tidak tersedia",
        "panel.gear": "Pengaturan ringkasan kredit",
        "panel.goUpdated": "Diperbarui {time}",
        "panel.goUsed": "{label} terpakai {percent}%",
        "panel.groupAccounts": "{label} · Akun: {n}",
        "panel.groupExpiring": "Akun: {n} · Segera habis {value}",
        "panel.groupTotal": "Akun: {n} · Total {value}",
        "panel.limited": "Limit",
        "panel.limitedAllHint": "Akun dibatasi, macet, atau antre: {n} (tidak ada akun yang bisa dipakai di kanal ini)",
        "panel.limitedCount": "{n} dibatasi",
        "panel.limitedFor": "Limit {countdown}",
        "panel.limitedGroup": "Akun dibatasi atau antre: {n}",
        "panel.limitedHint": "Akun dibatasi, macet, atau antre: {n}",
        "panel.limitedTitle": "{label} · akun anggota dibatasi atau antre: {n}",
        "panel.limitedTitleUntil": "{label} · akun anggota dibatasi atau antre: {n}, paling awal {time}",
        "panel.loading": "Memuat",
        "panel.loadingExpiring": "Memuat kredit segera habis",
        "panel.loadingGoQuota": "Memuat kuota tiga jendela",
        "panel.member": "Akun anggota",
        "panel.mobileExpand": "Ketuk untuk memperluas kredit",
        "panel.monthlyHigh": "Kuota bulanan terpakai {percent}%",
        "panel.noAccounts": "Tidak ada akun",
        "panel.noCredits": "Belum ada kredit",
        "panel.noExpiring": "Tidak ada kredit yang segera habis",
        "panel.notRead": "Belum dibaca",
        "panel.notSelected": "Belum dipilih",
        "panel.phone": "Pakai DSH di ponsel",
        "panel.refresh": "Segarkan kredit",
        "panel.title": "Ringkasan kredit",
        "panel.totalExpiringAll": "Semua kanal segera habis: {value}",
        "panel.totalLoading": "Memuat",
        "panel.unnamedAccount": "Akun tanpa nama",
        "panel.usable": "Tersedia {n}",
        "panel.usableTitle": "{label} · akun anggota tersedia: {n}",
        "plugin.doubao": "Konektor Doubao",
        "plugin.freeModel": "Paket kanal model gratis",
        "plugin.minimaxCode": "Konektor MiniMax Code",
        "plugin.opencodeGo": "OpenCode Go",
        "plugin.qoder": "Konektor Qoder",
        "plugin.qoderConnect": "Konektor Qoder (masknull)",
        "plugin.qwenwork": "Konektor Qwen Work",
        "plugin.trae": "Konektor Trae",
        "plugin.workbuddy": "Konektor WorkBuddy",
        "reason.balanceFailed": "Gagal membaca saldo",
        "reason.balanceTimeout": "Waktu baca saldo habis",
        "reason.channelStatus": "Respons status kanal kurang field",
        "reason.creditsUnavailable": "Kredit tidak tersedia",
        "reason.doubaoMissing": "Konektor Doubao belum terpasang (dsh-connect-doubao)",
        "reason.exhausted": "Kuota tersedia habis",
        "reason.expiryAt": "Kredit berikutnya kedaluwarsa {time}",
        "reason.expiryMonth": "{value} kedaluwarsa dalam 30 hari",
        "reason.http": "HTTP {status}",
        "reason.minimaxCodeMissing": "Konektor MiniMax Code belum terpasang (dsh-connect-minimaxcode)",
        "reason.minimaxCodeExpired": "Sesi MiniMax Code kedaluwarsa — buka lagi aplikasi desktop untuk masuk",
        "reason.qoderConnectMissing": "Konektor Qoder belum terpasang (dsh-qoder-connect)",
        "reason.qoderUnlimited": "Tanpa batas",
        "reason.noAccount": "Tidak ada akun yang dikembalikan",
        "reason.noConnection": "Layanan koneksi host tidak tersedia",
        "reason.notRead": "Belum dibaca",
        "reason.quotaReset": "Kuota reset {time}",
        "reason.quotaUnavailable": "Kuota tidak tersedia",
        "reason.qwenworkMissing": "Konektor Qwen Work belum terpasang (dsh-qwenwork-connect)",
        "reason.readFailed": "Gagal membaca",
        "reason.rejected": "Panggilan ditolak",
        "reason.signedOut": "Belum masuk",
        "reason.stale": "Bacaan kredit mungkin sudah usang",
        "reason.statusUnavailable": "Status tidak tersedia",
        "reason.timeout": "Waktu baca habis",
        "reason.unreadable": "Tidak bisa dibaca",
        "region.cn": "Tiongkok Daratan",
        "region.cnShort": "CN",
        "region.intl": "Internasional",
        "region.intlShort": "INT",
        "settings.enable": "Aktifkan",
        "settings.features": "Fitur",
        "settings.footnote": "Hanya disimpan di perangkat ini · desktop dan ponsel berbagi satu konfigurasi",
        "settings.group": "Grup {n}",
        "settings.guide": "Butuh konektor lain? Tunjukkan panduan ini ke AI Anda ↗",
        "settings.imageStrip": "Strip gambar sesi",
        "settings.imageStripDesc": "Menampilkan gambar dari sesi ini di atas kolom input, berdampingan.",
        "settings.introAfter": "dan tidak pernah diunggah.",
        "settings.introBefore": "Mengatur fitur panel yang ditampilkan dan pewarnaan kata kunci di daftar model. Pengaturan disimpan di",
        "settings.keyword": "Penyorotan kata kunci model",
        "settings.keywordDesc": "Mewarnai nama model di daftar model sesuai daftar kata kunci Anda.",
        "settings.keywordHint": "Pisahkan kata dengan koma, baris baru, atau koma enumerasi Tionghoa; pencocokan tidak peka huruf besar-kecil dan bagian yang cocok diwarnai di nama model. Desktop dan ponsel berbagi satu konfigurasi.",
        "settings.keywordPlaceholder": "mis. flash, pro, free",
        "settings.language": "Bahasa",
        "settings.local": "perangkat ini",
        "settings.overview": "Ringkasan",
        "settings.plugins": "Status plugin",
        "settings.pluginsHint": "Kredit berasal dari plugin di bawah ini. Yang belum ada hanya menyembunyikan kanalnya; tidak ada galat.",
        "settings.pluginsOff": "Belum terpasang",
        "settings.pluginsOn": "Aktif",
        "settings.pluginsRead": "Belum dibaca",
        "settings.pocketDesc": "dsh-pocket-app — sinkronkan DSH dan kredit ke ponsel Anda; atur sekali untuk kedua ujung.",
        "settings.pocketTitle": "Bawa DSH di saku Anda",
        "settings.wordCount": "Kata: {n}",
        "tag.discount": "{value}",
        "tag.discountTitle": "Diskon luar sibuk/promo: {value}",
        "tag.discountTitleWindow": "Diskon luar sibuk/promo: {value} ({window})",
        "tag.free": "Gratis",
        "tag.freeTitle": "Model ini ditagih 0× saat ini",
        "tag.limitedDiscount": "{value} waktu terbatas",
        "tag.offPeakDiscount": "{value} luar sibuk",
        "tooltip.credits": "Kredit {value}",
        "tooltip.expiring": "Segera habis {value}",
        "tooltip.expiringAmong": "{value} di antaranya segera habis",
        "tooltip.providerAccounts": "Akun: {n}",
        "window.monthly": "Bulanan",
        "window.rolling": "5 jam",
        "window.weekly": "Mingguan",
      },
      de: {
        "channel.doubao": "Doubao",
        "channel.minimaxCode": "MiniMax Code",
        "channel.qwenwork": "Qwen Work",
        "channel.qwenworkIntl": "Qwen Work International",
        "channel.qoderConnect": "Qoder Connect",
        "channel.qoderConnectIntl": "Qoder Connect Global",
        "goReset.in": "Zurücksetzen in {countdown}",
        "goReset.now": "Wird bald zurückgesetzt",
        "host.account": "Konto",
        "host.accountAlt": "Profil",
        "host.collapseSidebar": "Seitenleiste einklappen",
        "host.openSidebar": "Seitenleiste öffnen",
        "host.right": "rechts",
        "host.settings": "Einstellungen",
        "image.close": "Schließen",
        "image.copied": "Bild kopiert",
        "image.copy": "Bild kopieren",
        "image.copyFailed": "Kopieren fehlgeschlagen, stattdessen herunterladen",
        "image.download": "Bild herunterladen",
        "image.downloadStarted": "Download gestartet",
        "image.insert": "In das Eingabefeld einfügen",
        "image.insertFailed": "Einfügen fehlgeschlagen, stattdessen kopieren",
        "image.insertRejected": "Das Eingabefeld nimmt derzeit keine Bilder an; später erneut versuchen oder kopieren",
        "image.inserted": "In Eingabefeld eingefügt",
        "image.next": "Weiter",
        "image.prev": "Zurück",
        "image.session": "Sitzungsbild",
        "image.sessionN": "Sitzungsbild {n}",
        "limit.busyBusy": "Leichte Überlastung",
        "limit.busyCongested": "Starke Überlastung",
        "limit.busyTitle": "Überlastungsstufe des Anbieters: {level}",
        "limit.busyUnavailable": "Nicht verfügbar",
        "limit.model": "dieses Modell: {model}",
        "limit.modelBusy": "Überlastet",
        "limit.modelMany": "Konten mit Ratenlimit für dieses Modell: {n}",
        "limit.modelManyUntil": "Konten mit Ratenlimit für dieses Modell: {n}, früheste Wiederherstellung {time}",
        "limit.modelOne": "Geprüfte Konten haben für dieses Modell ein Ratenlimit",
        "limit.modelOneUntil": "Geprüfte Konten haben für dieses Modell ein Ratenlimit, früheste Wiederherstellung {time}",
        "limit.outOfCredit": "Erschöpft",
        "limit.queue": "Warteschlange {n}",
        "limit.queued": "In Warteschlange",
        "limit.rateLimited": "Limitiert",
        "limit.resetAt": "Zurücksetzen {time} (in {countdown})",
        "limit.sourceWide": "Kein nutzbares Mitgliedskonto in diesem Kanal ({n})",
        "limit.sourceWideUntil": "Kein nutzbares Mitgliedskonto in diesem Kanal ({n}), früheste Wiederherstellung {time}",
        "ofm.buddy": "WorkBuddy (China)",
        "ofm.qodercn": "Qoder (China)",
        "ofm.workbuddy": "WorkBuddy (International)",
        "org.alibaba": "Alibaba",
        "org.bytedance": "ByteDance",
        "org.huawei": "Huawei Cloud",
        "org.iflytek": "iFlytek",
        "org.sensetime": "SenseTime",
        "org.tencent": "Tencent",
        "org.youdao": "NetEase Youdao",
        "org.zhipu": "Zhipu",
        "panel.accountsCount": "Konten: {n}",
        "panel.aria": "Übersicht der Connector-Guthaben",
        "panel.colChannel": "Kanal · Konto",
        "panel.colCredits": "Guthaben",
        "panel.colExpiring": "Verfällt",
        "panel.collapse": "Einklappen",
        "panel.credits": "Guthaben",
        "panel.currentAccount": "Aktuelles Konto",
        "panel.currentInUse": "In Verwendung",
        "panel.expand": "Ausklappen",
        "panel.expandOverview": "Guthabenübersicht ausklappen",
        "panel.expiringFull": "Verfallendes Guthaben",
        "panel.expiringShort": "Verfällt",
        "panel.expiringUnknown": "Verfallendes Guthaben (keine Verfallsanzeige für dieses Konto)",
        "panel.footPhone": "DSH auf dem Handy nutzen ↗",
        "panel.footUpdated": "Aktualisiert {time} · v{version}",
        "panel.freeModel": "Kanäle mit kostenlosen Modellen: {reason}",
        "panel.freeModelUnavailable": "nicht verfügbar",
        "panel.gear": "Einstellungen der Guthabenübersicht",
        "panel.goUpdated": "Aktualisiert {time}",
        "panel.goUsed": "{label}: {percent} % genutzt",
        "panel.groupAccounts": "{label} · Konten: {n}",
        "panel.groupExpiring": "Konten: {n} · Verfällt {value}",
        "panel.groupTotal": "Konten: {n} · Gesamt {value}",
        "panel.limited": "Lim",
        "panel.limitedAllHint": "Limitierte, überlastete oder wartende Konten: {n} (kein nutzbares Konto in diesen Kanälen)",
        "panel.limitedCount": "{n} limitiert",
        "panel.limitedFor": "Lim {countdown}",
        "panel.limitedGroup": "Limitierte oder wartende Konten: {n}",
        "panel.limitedHint": "Limitierte, überlastete oder wartende Konten: {n}",
        "panel.limitedTitle": "{label} · limitierte oder wartende Mitgliedskonten: {n}",
        "panel.limitedTitleUntil": "{label} · limitierte oder wartende Mitgliedskonten: {n}, früheste Wiederherstellung {time}",
        "panel.loading": "Lädt",
        "panel.loadingExpiring": "Verfallendes Guthaben wird geladen",
        "panel.loadingGoQuota": "Kontingent für drei Zeitfenster wird geladen",
        "panel.member": "Mitgliedskonto",
        "panel.mobileExpand": "Tippen für Guthaben",
        "panel.monthlyHigh": "Monatskontingent genutzt: {percent} %",
        "panel.noAccounts": "Keine Konten gefunden",
        "panel.noCredits": "Noch kein Guthaben",
        "panel.noExpiring": "Kein verfallendes Guthaben",
        "panel.notRead": "Nicht gelesen",
        "panel.notSelected": "Nicht ausgewählt",
        "panel.phone": "DSH auf dem Handy nutzen",
        "panel.refresh": "Guthaben aktualisieren",
        "panel.title": "Guthabenübersicht",
        "panel.totalExpiringAll": "Verfällt in allen Kanälen: {value}",
        "panel.totalLoading": "Lädt",
        "panel.unnamedAccount": "Unbenanntes Konto",
        "panel.usable": "Offen {n}",
        "panel.usableTitle": "{label} · offene Mitgliedskonten: {n}",
        "plugin.doubao": "Doubao-Connector",
        "plugin.freeModel": "Paket für Kanäle mit kostenlosen Modellen",
        "plugin.minimaxCode": "MiniMax Code-Connector",
        "plugin.opencodeGo": "OpenCode Go",
        "plugin.qoder": "Qoder-Connector",
        "plugin.qoderConnect": "Qoder-Connector (masknull)",
        "plugin.qwenwork": "Qwen Work Connector",
        "plugin.trae": "Trae-Connector",
        "plugin.workbuddy": "WorkBuddy-Connector",
        "reason.balanceFailed": "Guthaben konnte nicht gelesen werden",
        "reason.balanceTimeout": "Zeitüberschreitung beim Lesen des Guthabens",
        "reason.channelStatus": "Statusantwort des Kanals ist unvollständig",
        "reason.creditsUnavailable": "Guthaben nicht verfügbar",
        "reason.doubaoMissing": "Doubao-Connector nicht installiert (dsh-connect-doubao)",
        "reason.exhausted": "Verfügbares Kontingent erschöpft",
        "reason.expiryAt": "Nächstes Guthaben verfällt {time}",
        "reason.expiryMonth": "{value} verfällt innerhalb von 30 Tagen",
        "reason.http": "HTTP {status}",
        "reason.minimaxCodeMissing": "MiniMax Code-Connector nicht installiert (dsh-connect-minimaxcode)",
        "reason.minimaxCodeExpired": "MiniMax Code-Anmeldung abgelaufen – öffne die Desktop-App erneut und melde dich an",
        "reason.qoderConnectMissing": "Qoder-Connector nicht installiert (dsh-qoder-connect)",
        "reason.qoderUnlimited": "Unbegrenzt",
        "reason.noAccount": "Kein Konto zurückgegeben",
        "reason.noConnection": "Verbindungsdienst des Hosts nicht verfügbar",
        "reason.notRead": "Nicht gelesen",
        "reason.quotaReset": "Kontingent wird {time} zurückgesetzt",
        "reason.quotaUnavailable": "Kontingent nicht verfügbar",
        "reason.qwenworkMissing": "Qwen Work Connector nicht installiert (dsh-qwenwork-connect)",
        "reason.readFailed": "Lesen fehlgeschlagen",
        "reason.rejected": "Aufruf abgelehnt",
        "reason.signedOut": "Abgemeldet",
        "reason.stale": "Guthabenstand ist möglicherweise veraltet",
        "reason.statusUnavailable": "Status nicht verfügbar",
        "reason.timeout": "Zeitüberschreitung beim Lesen",
        "reason.unreadable": "Nicht lesbar",
        "region.cn": "Festlandchina",
        "region.cnShort": "CN",
        "region.intl": "International",
        "region.intlShort": "INT",
        "settings.enable": "Aktivieren",
        "settings.features": "Funktionen",
        "settings.footnote": "Nur lokal auf diesem Rechner gespeichert · Desktop und Handy teilen eine Konfiguration",
        "settings.group": "Gruppe {n}",
        "settings.guide": "Weiterer Connector gesucht? Zeig diese Anleitung deiner KI ↗",
        "settings.imageStrip": "Sitzungsbildleiste",
        "settings.imageStripDesc": "Zeigt die in dieser Sitzung erzeugten Bilder nebeneinander über dem Eingabefeld.",
        "settings.introAfter": "und nie hochgeladen.",
        "settings.introBefore": "Steuert, welche Panelfunktionen angezeigt werden und die Keyword-Färbung in der Modellliste. Einstellungen werden gespeichert auf",
        "settings.keyword": "Keyword-Hervorhebung für Modelle",
        "settings.keywordDesc": "Färbt Modellnamen in der Modellliste nach deinen Keyword-Listen.",
        "settings.keywordHint": "Wörter mit Kommas, Zeilenumbrüchen oder dem chinesischen Aufzählungskomma trennen; die Suche ignoriert Groß-/Kleinschreibung und Treffer werden in Modellnamen gefärbt. Desktop und Handy teilen eine Konfiguration.",
        "settings.keywordPlaceholder": "z. B. flash, pro, gratis",
        "settings.language": "Sprache",
        "settings.local": "diesem Rechner",
        "settings.overview": "Übersicht",
        "settings.plugins": "Plugin-Status",
        "settings.pluginsHint": "Die Guthaben stammen von den folgenden Plugins. Fehlende Plugins blenden nur ihre Kanäle aus; es entstehen keine Fehler.",
        "settings.pluginsOff": "Nicht installiert",
        "settings.pluginsOn": "Aktiviert",
        "settings.pluginsRead": "Nicht gelesen",
        "settings.pocketDesc": "dsh-pocket-app — DSH und Guthaben aufs Handy synchronisieren; einmal für beide Seiten einrichten.",
        "settings.pocketTitle": "DSH für die Hosentasche",
        "settings.wordCount": "Wörter: {n}",
        "tag.discount": "{value}",
        "tag.discountTitle": "Rabatt für Nebenzeiten/Aktion: {value}",
        "tag.discountTitleWindow": "Rabatt für Nebenzeiten/Aktion: {value} ({window})",
        "tag.free": "Gratis",
        "tag.freeTitle": "Dieses Modell wird derzeit mit 0× berechnet",
        "tag.limitedDiscount": "Zeitlich begrenzt {value}",
        "tag.offPeakDiscount": "Nebenzeiten {value}",
        "tooltip.credits": "Guthaben {value}",
        "tooltip.expiring": "Verfällt {value}",
        "tooltip.expiringAmong": "davon {value} verfallend",
        "tooltip.providerAccounts": "Konten: {n}",
        "window.monthly": "Monatlich",
        "window.rolling": "5 Stunden",
        "window.weekly": "Wöchentlich",
      },
      tr: {
        "channel.doubao": "Doubao",
        "channel.minimaxCode": "MiniMax Code",
        "channel.qwenwork": "Qwen Work",
        "channel.qwenworkIntl": "Qwen Work (Uluslararası)",
        "channel.qoderConnect": "Qoder Connect",
        "channel.qoderConnectIntl": "Qoder Connect Global",
        "goReset.in": "{countdown} sonra sıfırlanır",
        "goReset.now": "Sıfırlanmak üzere",
        "host.account": "Hesap",
        "host.accountAlt": "Profil",
        "host.collapseSidebar": "Kenar çubuğunu daralt",
        "host.openSidebar": "Kenar çubuğunu aç",
        "host.right": "sağ",
        "host.settings": "Ayarlar",
        "image.close": "Kapat",
        "image.copied": "Görsel kopyalandı",
        "image.copy": "Görseli kopyala",
        "image.copyFailed": "Kopyalanamadı, indirmeyi deneyin",
        "image.download": "Görseli indir",
        "image.downloadStarted": "İndirme başladı",
        "image.insert": "Giriş alanına ekle",
        "image.insertFailed": "Eklenemedi, kopyalamayı deneyin",
        "image.insertRejected": "Giriş alanı şu anda görsel kabul etmiyor; sonra deneyin veya kopyalayın",
        "image.inserted": "Giriş alanına eklendi",
        "image.next": "Sonraki",
        "image.prev": "Önceki",
        "image.session": "Oturum görseli",
        "image.sessionN": "Oturum görseli {n}",
        "limit.busyBusy": "Hafif yoğunluk",
        "limit.busyCongested": "Ağır yoğunluk",
        "limit.busyTitle": "Üst kaynak yoğunluk düzeyi: {level}",
        "limit.busyUnavailable": "Kullanılamıyor",
        "limit.model": "bu model: {model}",
        "limit.modelBusy": "Yoğun",
        "limit.modelMany": "Bu modelde {n} hesabın tümü sınırlı",
        "limit.modelManyUntil": "Bu modelde {n} hesabın tümü sınırlı, en erken toparlanma {time}",
        "limit.modelOne": "Denenen hesaplar bu modelde sınırlı",
        "limit.modelOneUntil": "Denenen hesaplar bu modelde sınırlı, en erken toparlanma {time}",
        "limit.outOfCredit": "Tükendi",
        "limit.queue": "Sıra {n}",
        "limit.queued": "Sırada",
        "limit.rateLimited": "Sınırlı",
        "limit.resetAt": "sıfırlanma {time} ({countdown} sonra)",
        "limit.sourceWide": "Bu kanalda kullanılabilir üye hesap yok ({n})",
        "limit.sourceWideUntil": "Bu kanalda kullanılabilir üye hesap yok ({n}), en erken toparlanma {time}",
        "ofm.buddy": "WorkBuddy (Çin)",
        "ofm.qodercn": "Qoder (Çin)",
        "ofm.workbuddy": "WorkBuddy (Uluslararası)",
        "org.alibaba": "Alibaba",
        "org.bytedance": "ByteDance",
        "org.huawei": "Huawei Cloud",
        "org.iflytek": "iFlytek",
        "org.sensetime": "SenseTime",
        "org.tencent": "Tencent",
        "org.youdao": "NetEase Youdao",
        "org.zhipu": "Zhipu",
        "panel.accountsCount": "Hesaplar: {n}",
        "panel.aria": "Bağlayıcı kredi özeti",
        "panel.colChannel": "Kanal · Hesap",
        "panel.colCredits": "Kredi",
        "panel.colExpiring": "Yakında",
        "panel.collapse": "Daralt",
        "panel.credits": "Kredi",
        "panel.currentAccount": "Geçerli hesap",
        "panel.currentInUse": "Kullanımda",
        "panel.expand": "Genişlet",
        "panel.expandOverview": "Kredi özetini genişlet",
        "panel.expiringFull": "Yakında bitecek kredi",
        "panel.expiringShort": "Yakında",
        "panel.expiringUnknown": "Yakında bitecek kredi (bu hesap için okuma yok)",
        "panel.footPhone": "DSH'yi telefonunda kullan ↗",
        "panel.footUpdated": "Güncellendi {time} · v{version}",
        "panel.freeModel": "Ücretsiz model kanalları: {reason}",
        "panel.freeModelUnavailable": "kullanılamıyor",
        "panel.gear": "Kredi özeti ayarları",
        "panel.goUpdated": "Güncellendi {time}",
        "panel.goUsed": "{label} kullanımı %{percent}",
        "panel.groupAccounts": "{label} · Hesaplar: {n}",
        "panel.groupExpiring": "Hesaplar: {n} · Yakında biten {value}",
        "panel.groupTotal": "Hesaplar: {n} · Toplam {value}",
        "panel.limited": "Sınır",
        "panel.limitedAllHint": "Sınırlı, yoğun veya sırada hesaplar: {n} (bu kanallarda kullanılabilir hesap yok)",
        "panel.limitedCount": "{n} sınırlı",
        "panel.limitedFor": "Sınır {countdown}",
        "panel.limitedGroup": "Sınırlı veya sırada hesaplar: {n}",
        "panel.limitedHint": "Sınırlı, yoğun veya sırada hesaplar: {n}",
        "panel.limitedTitle": "{label} · sınırlı veya sırada üye hesap: {n}",
        "panel.limitedTitleUntil": "{label} · sınırlı veya sırada üye hesap: {n}, en erken {time}",
        "panel.loading": "Yükleniyor",
        "panel.loadingExpiring": "Yakında bitecek krediler yükleniyor",
        "panel.loadingGoQuota": "Üç pencere kotası yükleniyor",
        "panel.member": "Üye hesap",
        "panel.mobileExpand": "Kredileri genişletmek için dokun",
        "panel.monthlyHigh": "Aylık kota kullanımı %{percent}",
        "panel.noAccounts": "Hesap bulunamadı",
        "panel.noCredits": "Henüz kredi yok",
        "panel.noExpiring": "Yakında bitecek kredi yok",
        "panel.notRead": "Okunmadı",
        "panel.notSelected": "Seçili değil",
        "panel.phone": "DSH'yi telefonunda kullan",
        "panel.refresh": "Kredileri yenile",
        "panel.title": "Kredi özeti",
        "panel.totalExpiringAll": "Tüm kanallarda yakında biten: {value}",
        "panel.totalLoading": "Yükleniyor",
        "panel.unnamedAccount": "Adsız hesap",
        "panel.usable": "Açık {n}",
        "panel.usableTitle": "{label} · açık üye hesap: {n}",
        "plugin.doubao": "Doubao bağlayıcısı",
        "plugin.freeModel": "Ücretsiz model kanal paketi",
        "plugin.minimaxCode": "MiniMax Code bağlayıcısı",
        "plugin.opencodeGo": "OpenCode Go",
        "plugin.qoder": "Qoder bağlayıcısı",
        "plugin.qoderConnect": "Qoder bağlayıcısı (masknull)",
        "plugin.qwenwork": "Qwen Work bağlayıcısı",
        "plugin.trae": "Trae bağlayıcısı",
        "plugin.workbuddy": "WorkBuddy bağlayıcısı",
        "reason.balanceFailed": "Bakiye okunamadı",
        "reason.balanceTimeout": "Bakiye okuma zaman aşımı",
        "reason.channelStatus": "Kanal durumu yanıtında alan eksik",
        "reason.creditsUnavailable": "Kredi kullanılamıyor",
        "reason.doubaoMissing": "Doubao bağlayıcısı kurulu değil (dsh-connect-doubao)",
        "reason.exhausted": "Kullanılabilir kota tükendi",
        "reason.expiryAt": "Sonraki kredi bitişi {time}",
        "reason.expiryMonth": "{value} 30 gün içinde bitiyor",
        "reason.http": "HTTP {status}",
        "reason.minimaxCodeMissing": "MiniMax Code bağlayıcısı kurulu değil (dsh-connect-minimaxcode)",
        "reason.minimaxCodeExpired": "MiniMax Code oturumu sona erdi — masaüstü uygulamasını yeniden açıp giriş yapın",
        "reason.qoderConnectMissing": "Qoder bağlayıcısı kurulu değil (dsh-qoder-connect)",
        "reason.qoderUnlimited": "Sınırsız",
        "reason.noAccount": "Hesap dönmedi",
        "reason.noConnection": "Ana makine bağlantı hizmeti kullanılamıyor",
        "reason.notRead": "Okunmadı",
        "reason.quotaReset": "Kota {time} sıfırlanır",
        "reason.quotaUnavailable": "Kota kullanılamıyor",
        "reason.qwenworkMissing": "Qwen Work bağlayıcısı kurulu değil (dsh-qwenwork-connect)",
        "reason.readFailed": "Okuma başarısız",
        "reason.rejected": "Çağrı reddedildi",
        "reason.signedOut": "Oturum kapalı",
        "reason.stale": "Kredi okuması eski olabilir",
        "reason.statusUnavailable": "Durum kullanılamıyor",
        "reason.timeout": "Okuma zaman aşımı",
        "reason.unreadable": "Okunamıyor",
        "region.cn": "Çin Anakarası",
        "region.cnShort": "CN",
        "region.intl": "Uluslararası",
        "region.intlShort": "INT",
        "settings.enable": "Etkinleştir",
        "settings.features": "Özellikler",
        "settings.footnote": "Yalnızca bu makinede saklanır · masaüstü ve telefon aynı yapılandırmayı paylaşır",
        "settings.group": "Grup {n}",
        "settings.guide": "Başka bağlayıcı mı gerek? Bu kılavuzu AI'na göster ↗",
        "settings.imageStrip": "Oturum görsel şeridi",
        "settings.imageStripDesc": "Bu oturumda üretilen görselleri giriş alanının üstünde yan yana gösterir.",
        "settings.introAfter": "için geçerlidir ve hiçbir yere yüklenmez.",
        "settings.introBefore": "Panelde hangi özelliklerin gösterileceğini ve model listesindeki anahtar sözcük renklendirmesini denetler. Ayarlar yalnızca",
        "settings.keyword": "Model anahtar sözcüğü vurgulama",
        "settings.keywordDesc": "Model listesindeki model adlarını anahtar sözcük listelerinize göre renklendirir.",
        "settings.keywordHint": "Sözcükleri virgül, satır sonu veya Çince numaralandırma virgülüyle ayırın; eşleşme büyük-küçük harfe duyarlı değildir ve eşleşen kısımlar model adlarında renklendirilir. Masaüstü ve telefon aynı yapılandırmayı paylaşır.",
        "settings.keywordPlaceholder": "örn. flash, pro, free",
        "settings.language": "Dil",
        "settings.local": "bu makine",
        "settings.overview": "Genel bakış",
        "settings.plugins": "Eklenti durumu",
        "settings.pluginsHint": "Krediler aşağıdaki eklentilerden gelir. Eksik olanlar yalnızca kanallarını gizler; hata vermez.",
        "settings.pluginsOff": "Kurulu değil",
        "settings.pluginsOn": "Etkin",
        "settings.pluginsRead": "Okunmadı",
        "settings.pocketDesc": "dsh-pocket-app — DSH'yi ve kredileri telefonuna eşitle; iki uç için bir kez ayarla.",
        "settings.pocketTitle": "DSH'yi cebine koy",
        "settings.wordCount": "Sözcük: {n}",
        "tag.discount": "{value}",
        "tag.discountTitle": "Yoğunluk dışı/kampanya indirimi: {value}",
        "tag.discountTitleWindow": "Yoğunluk dışı/kampanya indirimi: {value} ({window})",
        "tag.free": "Ücretsiz",
        "tag.freeTitle": "Bu model şu anda 0× ücretlendiriliyor",
        "tag.limitedDiscount": "Sınırlı süre {value}",
        "tag.offPeakDiscount": "Yoğunluk dışı {value}",
        "tooltip.credits": "Kredi {value}",
        "tooltip.expiring": "Yakında biten {value}",
        "tooltip.expiringAmong": "Bunun {value} kadarı yakında bitiyor",
        "tooltip.providerAccounts": "Hesaplar: {n}",
        "window.monthly": "Aylık",
        "window.rolling": "5 saat",
        "window.weekly": "Haftalık",
      },
    };
    /** 插件市场元数据（locale/*.json 由 tools/gen-locales.mjs 生成）。 */
    var I18N_META = {
      zh: { title: "连接器积分总览", description: "在侧栏底部聚合 WorkBuddy、Trae、Qoder、豆包、MiniMax Code 与免费模型渠道池的积分和临期积分，按渠道-账号分组显示；模型列表补促销胶囊与服务商积分，支持模型名关键词高亮、会话图片条和手机端界面精简，并向 dsh-pocket 提供 opencode-go 三窗口的只读额度字段。数据只读已登录连接器暴露的路由，不碰账号凭据。", detail: 'docs/DETAIL.md' },
      en: { title: "Connector credits", description: "Aggregates credits and expiring credits from WorkBuddy, Trae, Qoder, Doubao, MiniMax Code and the free-model channel pool in a sidebar panel, grouped by channel and account; adds promo badges and provider credit totals to the model picker, keyword highlighting, a session image strip and mobile UI tweaks, and exposes read-only opencode-go quota windows for dsh-pocket. Reads only routes already exposed by logged-in connectors.", detail: 'docs/DETAIL.md' },
      ja: { title: "コネクターのクレジット", description: "WorkBuddy、Trae、Qoder、Doubao、MiniMax Code と無料モデルチャネルプールのクレジットおよび失効間近のクレジットをサイドバーパネルに集約し、チャネルとアカウント別にグループ表示します。モデル選択画面にキャンペーンバッジとプロバイダー別クレジット合計を追加し、キーワードハイライト、セッション画像バー、モバイル UI の調整も行います。さらに dsh-pocket 向けに opencode-go の 3 つのクォータ枠を読み取り専用で公開します。読み取りはログイン済みコネクターが公開しているルートのみを使用します。", detail: 'docs/DETAIL.md' },
      ko: { title: "커넥터 크레딧", description: "WorkBuddy, Trae, Qoder, Doubao, MiniMax Code 및 무료 모델 채널 풀의 크레딧과 만료 예정 크레딧을 사이드바 패널에 모아 채널·계정별로 그룹화합니다. 모델 선택기에 프로모션 배지와 제공자별 크레딧 합계를 더하고, 키워드 강조, 세션 이미지 바, 모바일 UI 조정을 제공하며, dsh-pocket용 opencode-go 할당량 구간을 읽기 전용으로 노출합니다. 로그인된 커넥터가 이미 노출한 라우트만 읽습니다.", detail: 'docs/DETAIL.md' },
      ru: { title: "Кредиты коннекторов", description: "Собирает кредиты и истекающие кредиты из WorkBuddy, Trae, Qoder, Doubao, MiniMax Code и пула каналов бесплатных моделей в боковой панели, группируя по каналу и аккаунту; добавляет промо-бейджи и суммы кредитов провайдеров в выбор модели, подсветку ключевых слов, полосу изображений сессии и правки мобильного интерфейса, а также отдаёт dsh-pocket три окна квоты opencode-go только для чтения. Читает только маршруты, уже доступные авторизованным коннекторам.", detail: 'docs/DETAIL.md' },
      hi: { title: "कनेक्टर क्रेडिट", description: "साइडबार पैनल में WorkBuddy, Trae, Qoder, Doubao, MiniMax Code और मुफ़्त मॉडल चैनल पूल से क्रेडिट और समाप्त होने वाले क्रेडिट चैनल-खाते के हिसाब से इकट्ठा करता है; मॉडल चयन में प्रोमो बैज और प्रोवाइडर क्रेडिट कुल जोड़ता है, साथ में कीवर्ड हाइलाइट, सत्र छवि पट्टी और मोबाइल UI सुधार देता है, तथा dsh-pocket के लिए opencode-go की तीन विंडो वाला केवल-पढ़ने योग्य कोटा देता है। डेटा सिर्फ़ पहले से लॉग-इन कनेक्टर की खुली रूट से पढ़ता है।", detail: 'docs/DETAIL.md' },
      es: { title: "Créditos de conectores", description: "Agrega los créditos y los créditos que caducan de WorkBuddy, Trae, Qoder, Doubao, MiniMax Code y el conjunto de canales de modelos gratuitos en un panel lateral, agrupados por canal y cuenta; añade distintivos de promoción y totales de créditos por proveedor al selector de modelos, resaltado de palabras clave, una tira de imágenes de la sesión y ajustes de interfaz móvil, y expone ventanas de cuota de opencode-go de solo lectura para dsh-pocket. Solo lee rutas que los conectores con sesión iniciada ya exponen.", detail: 'docs/DETAIL.md' },
      fr: { title: "Crédits des connecteurs", description: "Regroupe les crédits et les crédits expirant de WorkBuddy, Trae, Qoder, Doubao, MiniMax Code et du vivier de canaux de modèles gratuits dans un panneau latéral, groupés par canal et par compte ; ajoute des badges promo et les totaux de crédits par fournisseur au sélecteur de modèles, la coloration par mots-clés, une bande d’images de session et des ajustements d’interface mobile, et expose en lecture seule les fenêtres de quota opencode-go pour dsh-pocket. Lit uniquement les routes déjà exposées par les connecteurs connectés.", detail: 'docs/DETAIL.md' },
      ar: { title: "أرصدة الموصلات", description: "يجمع الأرصدة والأرصدة القريبة من الانتهاء من WorkBuddy وTrae وQoder وDoubao وMiniMax Code ومجموعة قنوات النماذج المجانية في لوحة على الشريط الجانبي، مجمَّعة حسب القناة والحساب؛ ويضيف شارات العروض وإجماليات أرصدة المزوّدين إلى منتقي النماذج، وتلوين الكلمات المفتاحية، وشريط صور الجلسة، وتعديلات واجهة الهاتف، ويعرّض نوافذ حصة opencode-go للقراءة فقط لـ dsh-pocket. لا يقرأ إلا المسارات التي تعرّضها الموصلات المسجّل دخولها بالفعل.", detail: 'docs/DETAIL.md' },
      bn: { title: "কানেক্টর ক্রেডিট", description: "সাইডবার প্যানেলে WorkBuddy, Trae, Qoder, Doubao, MiniMax Code ও ফ্রি-মডেল চ্যানেল পুলের ক্রেডিট এবং মেয়াদ শেষ হতে চলা ক্রেডিট চ্যানেল-অ্যাকাউন্ট অনুযায়ী গুছিয়ে দেখায়; মডেল নির্বাচনে প্রোমো ব্যাজ ও প্রোভাইডার ক্রেডিট মোট যোগ করে, সাথে কীওয়ার্ড হাইলাইট, সেশন ছবির স্ট্রিপ ও মোবাইল UI সমন্বয় দেয়, এবং dsh-pocket-এর জন্য opencode-go-র তিন উইন্ডোর রিড-অনলি কোটা দেয়। ডেটা শুধু আগে থেকেই লগ-ইন করা কানেক্টরের খোলা রুট থেকে পড়ে।", detail: 'docs/DETAIL.md' },
      pt: { title: "Créditos dos conectores", description: "Agrega créditos e créditos a expirar de WorkBuddy, Trae, Qoder, Doubao, MiniMax Code e do conjunto de canais de modelos gratuitos em um painel lateral, agrupados por canal e conta; adiciona selos promocionais e totais de créditos por provedor ao seletor de modelos, destaque de palavras-chave, uma faixa de imagens da sessão e ajustes de interface mobile, e expõe janelas de cota do opencode-go somente leitura para o dsh-pocket. Lê apenas rotas já expostas por conectores com sessão iniciada.", detail: 'docs/DETAIL.md' },
      ur: { title: "کنیکٹر کریڈٹس", description: "سائیڈبار پینل میں WorkBuddy، Trae، Qoder، Doubao، MiniMax Code اور مفت ماڈل چینل پول سے کریڈٹس اور میعاد ختم ہونے والے کریڈٹس چینل اور اکاؤنٹ کے حساب سے یکجا دکھاتا ہے؛ ماڈل چناؤ میں پرومو بیج اور پرووائیڈر کریڈٹس کا کل جوڑتا ہے، ساتھ میں کلیدی لفظ نمایاں کرنا، سیشن تصویر پٹی اور موبائل UI کی تطبیق دیتا ہے، اور dsh-pocket کے لیے opencode-go کی تین ونڈو والی صرف پڑھنے کی کوٹہ فراہم کرتا ہے۔ ڈیٹا صرف پہلے سے لاگ اِن کنیکٹرز کے کھلے روٹس سے پڑھتا ہے۔", detail: 'docs/DETAIL.md' },
      id: { title: "Kredit konektor", description: "Menggabungkan kredit dan kredit yang segera habis dari WorkBuddy, Trae, Qoder, Doubao, MiniMax Code, dan kumpulan kanal model gratis di panel bilah sisi, dikelompokkan per kanal dan akun; menambahkan lencana promo dan total kredit penyedia ke pemilih model, penyorotan kata kunci, strip gambar sesi, dan penyesuaian UI ponsel, serta menyediakan jendela kuota opencode-go hanya-baca untuk dsh-pocket. Hanya membaca rute yang sudah diekspos oleh konektor yang sudah masuk.", detail: 'docs/DETAIL.md' },
      de: { title: "Connector-Guthaben", description: "Fasst Guthaben und verfallendes Guthaben von WorkBuddy, Trae, Qoder, Doubao, MiniMax Code und dem Kanalpool für kostenlose Modelle in einem Seitenleisten-Panel zusammen, gruppiert nach Kanal und Konto; ergänzt Aktions-Badges und Anbieter-Guthaben-Summen in der Modellauswahl, Keyword-Hervorhebung, eine Sitzungsbildleiste und Anpassungen der mobilen Oberfläche und stellt schreibgeschützte opencode-go-Kontingentfenster für dsh-pocket bereit. Liest nur Routen, die bereits angemeldete Connectoren bereitstellen.", detail: 'docs/DETAIL.md' },
      tr: { title: "Bağlayıcı kredileri", description: "WorkBuddy, Trae, Qoder, Doubao, MiniMax Code ve ücretsiz model kanal havuzundaki kredileri ve yakında bitecek kredileri kenar çubuğu panelinde kanal ve hesaba göre gruplayarak toplar; model seçiciye promosyon rozetleri ve sağlayıcı kredi toplamları, anahtar sözcük vurgulama, oturum görsel şeridi ve mobil arayüz düzeltmeleri ekler, dsh-pocket için opencode-go kota pencerelerini salt okunur olarak sunar. Yalnızca oturum açmış bağlayıcıların zaten sunduğu rotaları okur.", detail: 'docs/DETAIL.md' },
    };

    /** 把 DSH 的 locale id（可能带地区后缀）归一到插件支持的语言。 */
    function normalizeLocaleId(id) {
      var tag = String(id === undefined || id === null ? '' : id).trim().toLowerCase();
      if (!tag) return null;
      for (var index = 0; index < I18N_LOCALES.length; index += 1) {
        if (I18N_LOCALES[index] === tag) return tag;
      }
      var primary = tag.split('-')[0];
      for (var rest = 0; rest < I18N_LOCALES.length; rest += 1) {
        if (I18N_LOCALES[rest] === primary) return primary;
      }
      return null;
    }

    /** 当前界面语言：只读 DSH locale，插件不保存独立偏好。 */
    function activeLocale() {
      var id = null;
      try {
        id = localeRuntime && typeof localeRuntime.getLocale === 'function' ? localeRuntime.getLocale().active : null;
      } catch (error) { id = null; }
      return normalizeLocaleId(id) || I18N_FALLBACK;
    }

    /** 数字/时间格式化用的 BCP 47 标签。 */
    function activeLocaleTag() {
      var id = activeLocale();
      return id === 'zh' ? 'zh-CN' : id;
    }

    /** 阿拉伯语 / 乌尔都语从右往左排。 */
    function isRtlLocale() {
      return I18N_RTL.indexOf(activeLocale()) >= 0;
    }

    /** 连接器只给中/英两版营销文案：中文界面用中文，其余语言退英文。 */
    function dataLanguage() {
      return activeLocale() === 'zh' ? 'zh' : 'en';
    }

    /** 取某个语言下的文案并替换 {占位符}；缺键回显 key，便于发现漏翻。 */
    function translateIn(localeId, key, vars) {
      var normalized = normalizeLocaleId(localeId) || I18N_FALLBACK;
      var dict = I18N[normalized] || I18N[I18N_FALLBACK];
      var text = dict[key];
      if (text === undefined) text = I18N[I18N_FALLBACK][key];
      if (text === undefined) text = key;
      if (vars) {
        var names = Object.keys(vars);
        for (var index = 0; index < names.length; index += 1) {
          text = text.split('{' + names[index] + '}').join(String(vars[names[index]]));
        }
      }
      return text;
    }

    /** 按当前 DSH 语言翻译。 */
    function t(key, vars) {
      return translateIn(activeLocale(), key, vars);
    }
    // <<< dcc-i18n-catalog

    // 依赖插件清单：路由 404 表示「这个插件没装」，不是「积分为 0」。
    // 缺插件时只隐藏对应渠道 + 在面板里给一条安装提示，不当成读取失败、不抛错。
    var PLUGIN_LABELS = {
      'dsh-connect-workbuddy': 'plugin.workbuddy',
      'dsh-connect-trae': 'plugin.trae',
      'dsh-connect-qoder': 'plugin.qoder',
      'dsh-qoder-connect': 'plugin.qoderConnect',
      'dsh-connect-doubao': 'plugin.doubao',
      'dsh-qwenwork-connect': 'plugin.qwenwork',
      'dsh-connect-minimaxcode': 'plugin.minimaxCode',
      'our-free-model': 'plugin.freeModel',
      'dsh-opencode-go': 'plugin.opencodeGo'
    };

    function pluginLabel(entry) {
      var key = PLUGIN_LABELS[entry];
      return key ? t(key) : entry;
    }

    function missingPlugin(entry) {
      return { entry: entry, label: pluginLabel(entry) };
    }

    function addMissingPlugin(list, entry) {
      if (!entry) return;
      for (var index = 0; index < list.length; index += 1) {
        if (list[index].entry === entry) return;
      }
      list.push(missingPlugin(entry));
    }

    // 每个渠道的每个区域都是一个独立账号池；数据由该连接器插件自己的
    // `/plugins/<entry>/usage` 路由算好（Host 侧缓存），这里只读取与聚合。
    // trae 有 cn / ai 两个区域（region=global 是无效值，不请求）。
    var SOURCES = [
      { channel: 'workbuddy', channelLabel: 'WorkBuddy', entry: 'dsh-connect-workbuddy', region: 'cn', regionCode: 'cn', provider: 'workbuddy' },
      { channel: 'workbuddy', channelLabel: 'WorkBuddy', entry: 'dsh-connect-workbuddy', region: 'global', regionCode: 'intl', provider: 'workbuddy-global' },
      { channel: 'trae', channelLabel: 'Trae', entry: 'dsh-connect-trae', region: 'cn', regionCode: 'cn', provider: 'trae' },
      { channel: 'trae', channelLabel: 'Trae', entry: 'dsh-connect-trae', region: 'ai', regionCode: 'intl', provider: 'trae-global' },
      { channel: 'qoder', channelLabel: 'Qoder', entry: 'dsh-connect-qoder', region: 'cn', regionCode: 'cn', provider: 'qoder' },
      { channel: 'qoder', channelLabel: 'Qoder', entry: 'dsh-connect-qoder', region: 'global', regionCode: 'intl', provider: 'qoder-global' }
    ];

    // 地域只在渲染时翻译：内部一律用 cn / intl 两个稳定代码，
    // 避免拿译文互相比较（换语言后比较会全部失效）。
    function regionText(code, short) {
      if (code !== 'cn' && code !== 'intl') return '';
      var key = code === 'cn'
        ? (short ? 'region.cnShort' : 'region.cn')
        : (short ? 'region.intlShort' : 'region.intl');
      return t(key);
    }

    // our-free-model 的 13 个渠道：账号与积分由它的 channel pack 维护，页面侧
    // 通过连接服务的 `channel-pack` RPC 读取（和它自己设置页用的是同一条路）。
    var OFM_CHANNELS = [
      { id: 'codearts', name: 'CodeArts', orgKey: 'org.huawei' },
      { id: 'buddy', name: 'WorkBuddy', nameKey: 'ofm.buddy', orgKey: 'org.tencent' },
      { id: 'workbuddy', name: 'WorkBuddy', nameKey: 'ofm.workbuddy', orgKey: 'org.tencent' },
      { id: 'lobsterai', name: 'LobsterAI', orgKey: 'org.youdao' },
      { id: 'qoder', name: 'Qoder', orgKey: 'org.alibaba' },
      { id: 'qodercn', name: 'Qoder', nameKey: 'ofm.qodercn', orgKey: 'org.alibaba' },
      { id: 'trae', name: 'Trae', orgKey: 'org.bytedance' },
      { id: 'cline', name: 'Cline', org: 'Cline' },
      { id: 'loomy', name: 'Loomy', orgKey: 'org.iflytek' },
      { id: 'raccoon', name: 'Raccoon', orgKey: 'org.sensetime' },
      { id: 'minimax', name: 'MiniMax Code', org: 'MiniMax' },
      { id: 'zcode', name: 'ZCode', orgKey: 'org.zhipu' },
      { id: 'gemini', name: 'Gemini', org: 'Google' },
      { id: 'opencode', name: 'OpenCode', org: 'opencode.ai' }
    ];

    function ofmChannelName(channel) { return channel.nameKey ? t(channel.nameKey) : channel.name; }
    function ofmOrgName(channel) { return channel.orgKey ? t(channel.orgKey) : (channel.org || ''); }

    // dsh-qwenwork-connect：千问办公国内版（.cn）与国际版（.ai）是两个独立账号池。
    // 数据面是插件自己的只读 /status 路由（宿主已从官方网关取好额度），
    // 这里和豆包一样单独归一化，不碰凭据、不记日志、不新增免认证端点。
    var QWENWORK_SITES = [
      { site: 'cn', labelKey: 'channel.qwenwork', provider: 'qwenwork' },
      { site: 'intl', labelKey: 'channel.qwenworkIntl', provider: 'qwenwork-intl' }
    ];
    var QWENWORK_STATUS_URL = '/plugins/dsh-qwenwork-connect/status';

    // dsh-qoder-connect（masknull 版，和上面的 dsh-connect-qoder 是两个不同插件）：
    // 国内 / 国际两版各有自己的状态路由，浏览器侧 GET 即返回该变体当前 PAT 的额度。
    // 只读已暴露路由；credits.accounts[] 每个资源包一行（remain/size/packageEndTime），
    // credits.total 是「占用百分比」不是积分，不能直接当余额用。
    var QODER_CONNECT_VARIANTS = [
      { site: 'cn', labelKey: 'channel.qoderConnect', provider: 'qoder', path: '/plugins/dsh-qoder-connect/status' },
      { site: 'global', labelKey: 'channel.qoderConnectIntl', provider: 'qoder-global', path: '/plugins/dsh-qoder-connect/global/status' }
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
      '.dcc-panel{position:fixed;z-index:120;max-height:80vh;overflow:auto;pointer-events:auto;--dcc-surface:var(--dsh-claude-card, var(--dsw-specific-menu, var(--dsw-alias-bg-overlay)));background:var(--dcc-surface);color:var(--dsw-alias-label-primary);border:1px solid var(--dsh-claude-divider, var(--dsw-alias-border-l4));border-radius:10px;padding:8px 9px 7px;box-sizing:border-box;font-size:11.5px;line-height:1.5;text-align:left;backdrop-filter:var(--dsw-menu-backdrop-filter, blur(40px) saturate(150%))}',
      '.dcc-panel[data-collapsed="true"]{padding:6px 9px 5px;touch-action:none}',
      '.dcc-panel{--dcc-w:264px;width:var(--dcc-w)}',
      '.dcc-anchor{display:none}',
      '.dcc-head-amount{margin-left:auto;margin-right:2px;color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums;font-size:10.5px;font-weight:500}',
      '.dcc-head{display:flex;align-items:center;gap:2px;margin-bottom:7px}',
      // 标题是各语言里的第一个长文本：面板只有 264px，必须允许省略，
      // 否则德语/俄语/葡萄牙语会把右侧四个图标挤出去。
      '.dcc-title{font-size:10.5px;font-weight:500;flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));letter-spacing:0.06em}',
      '.dcc-iconbtn{display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;padding:0;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));cursor:pointer;flex:0 0 auto;line-height:0}',
      '.dcc-iconbtn svg{width:13px;height:13px;display:block}',
      '.dcc-mini-empty{padding:2px 5px;font-size:11px;color:var(--dsw-alias-label-secondary)}',
      '.dcc-mobile-line{display:flex;align-items:baseline;gap:6px;padding:2px 5px;white-space:nowrap;font-variant-numeric:tabular-nums}',
      '.dcc-mobile-label{color:var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));font-size:10.5px}',
      '.dcc-mobile-value{color:var(--dsw-alias-state-warn-primary);font-size:13px;font-weight:600}',
      '.dcc-mobile-value[data-zero="true"]{color:var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));font-weight:500}',
      '.dcc-panel[data-mobile="true"]{padding:5px 6px 5px}',
      // 收起态只留最紧凑的内容：标题栏（积分总览 / 设置 / 刷新 / 展开）整条藏掉，
      // 整块面板都是「点一下展开」的热区，桌面和手机一致。
      '.dcc-panel[data-collapsed="true"] .dcc-head{display:none}',
      // 槽位独占时用专用属性隐藏浮动层，不和实例归属共用 inline display。
      '.dcc-panel[data-dcc-slot-only="true"]{display:none}',
      '.dcc-panel[data-collapsed="true"]{cursor:pointer}',
      // 手机上面板可拖：标题栏当把手（正文仍可滚动），拖起来有个「抓着」的手感。
      // 手机端把标题栏撑成一个够拇指按住的把手（约 26px 高、整条宽），
      // 原来那一条只有十几像素，很容易按到旁边的空白。
      '.dcc-panel[data-mobile="true"] .dcc-head{cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;min-height:26px;margin-bottom:4px;padding:3px 2px}',
      // 拖拽期间整块 touch-action:none。只给标题栏设不够：面板自己是滚动容器
      // （overflow:auto），浏览器仍可能把这次触摸判成滚动而发 pointercancel，
      // 手感就是「拖着拖着不动了」。will-change 让位移走合成层，不重绘正文。
      '.dcc-panel[data-dragging="true"]{transition:none;cursor:grabbing;touch-action:none;will-change:transform}',
      '.dcc-panel[data-dragging="true"] .dcc-head{cursor:grabbing}',
      
      // 页脚的「标准」和「完全权限」原本是带外框的胶囊，和输入区的其它控件抢视觉重量。
      // 压成基础文字样式。宿主类名是哈希过的，用 data-slot 定位；把会重新加回
      // 底色/内阴影的状态列全（hover / focus-visible / data-active / data-open /
      // aria-expanded / aria-pressed），否则点一下或聚焦时外框又会冒出来。
      '[data-slot="conversation.input.left"] button,',
      '[data-slot="conversation.input.permission"] button{background:transparent!important;background-color:transparent!important;box-shadow:none!important;border:0!important;border-color:transparent!important;padding-left:2px!important;padding-right:2px!important}',
      '[data-slot="conversation.input.left"] button:hover,',
      '[data-slot="conversation.input.permission"] button:hover,',
      '[data-slot="conversation.input.left"] button:focus,',
      '[data-slot="conversation.input.permission"] button:focus,',
      '[data-slot="conversation.input.left"] button:focus-visible,',
      '[data-slot="conversation.input.permission"] button:focus-visible,',
      '[data-slot="conversation.input.left"] button:active,',
      '[data-slot="conversation.input.permission"] button:active,',
      '[data-slot="conversation.input.left"] button[aria-expanded="true"],',
      '[data-slot="conversation.input.permission"] button[aria-expanded="true"],',
      '[data-slot="conversation.input.left"] button[aria-pressed="true"],',
      '[data-slot="conversation.input.permission"] button[aria-pressed="true"],',
      '[data-slot="conversation.input.left"] button[data-active],',
      '[data-slot="conversation.input.permission"] button[data-active],',
      '[data-slot="conversation.input.left"] button[data-open="true"],',
      '[data-slot="conversation.input.permission"] button[data-open="true"]{background:transparent!important;background-color:transparent!important;box-shadow:none!important;border:0!important;border-color:transparent!important}',
      '.dcc-mini-lim{font-style:normal;flex:0 0 auto;font-size:9px;line-height:1.5;padding:0 4px;border-radius:4px;font-weight:600;white-space:nowrap;color:var(--dsw-alias-state-warn-primary, #e08a00);background:color-mix(in srgb, var(--dsw-alias-state-warn-primary, #e08a00) 14%, transparent)}',
      '.dcc-mini-lim[data-tone="ok"]{color:var(--dsw-alias-state-success-primary, #009273);background:color-mix(in srgb, var(--dsw-alias-state-success-primary, #009273) 14%, transparent)}',
      '.dcc-mini{display:flex;align-items:center;gap:3px;padding:2px 5px;font-size:11px;font-variant-numeric:tabular-nums}',
      '.dcc-mini .dcc-mini-lim{padding:0 2px}',
      '.dcc-mini .dcc-name{flex:0 1 auto}',
      '.dcc-mini .dcc-credits{margin-left:auto}',
      '.dcc-mini .dcc-expiring{font-size:10px}',
      '.dcc-mini .dcc-name{color:var(--dsw-alias-label-secondary)}',

      '.dcc-iconbtn:hover{background:var(--dsh-claude-hover-bg, var(--dsw-alias-bg-layer-1));color:var(--dsw-alias-label-primary)}',
      '.dcc-iconbtn[data-spin="true"] svg{animation:dcc-spin 1s linear infinite}',
      '@keyframes dcc-spin{to{transform:rotate(360deg)}}',
      '.dcc-total{display:flex;align-items:baseline;flex-wrap:wrap;gap:7px;row-gap:3px;padding:7px 9px;border-radius:8px;background:var(--dsh-claude-chip, var(--dsw-alias-bg-layer-1));margin-bottom:9px}',
      // 窄面板下这一行塞了三个指标（合计 / 限流 / 临期）。允许整块换行，但每个
      // 指标内部不许折断，否则会出现「合计积/分」「临/期」这种断字。
      '.dcc-total span,.dcc-total em{white-space:nowrap}',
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
      // 地域徽标每行都会出现。译文再长也不能把账号名/积分列挤走：
      // 固定 52px 上限 + 省略号，完整地域名放 title。短写见词典里的 *Short 键。
      '.dcc-tag{flex:0 0 auto;box-sizing:border-box;max-width:52px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:9px;line-height:1.3;padding:0 3px;border-radius:4px;border:1px solid var(--dsh-claude-divider, var(--dsw-alias-border-l2));color:var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary))}',
      '.dcc-credits{flex:0 0 52px;width:52px;text-align:right;font-variant-numeric:tabular-nums;font-weight:500}',
      '.dcc-expiring{flex:0 0 38px;width:38px;text-align:right;font-variant-numeric:tabular-nums;color:var(--dsw-alias-state-warn-primary);font-weight:500}',
      '.dcc-expiring[data-zero="true"]{color:var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));font-weight:400}',
      '.dcc-colhead{display:flex;align-items:center;gap:6px;padding:0 5px 2px;color:var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));font-size:10px}',
      // 列头也随语言变长（Channel · Account）：只许省略，不许换行撑高。
      '.dcc-colhead span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.dcc-colhead .dcc-expiring{color:var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));font-weight:400}',
      '.dcc-error{color:var(--dsw-alias-state-error-primary);font-size:10.5px;padding:1px 5px 3px}',
      // 依赖插件没装时的安装提示：弱提示，不冒充读取失败。
      '.dcc-missing{color:var(--dsw-alias-state-warn-primary,#e08a00);font-size:10px;line-height:1.45;padding:2px 5px 3px}',
      '.dcc-empty{color:var(--dsw-alias-label-secondary);font-size:11px;padding:4px 3px}',
      '.dcc-foot{margin-top:8px;padding-top:7px;border-top:1px solid var(--dsh-claude-divider, var(--dsw-alias-border-l2));color:var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));font-size:10px;display:flex;flex-wrap:wrap;justify-content:flex-end;gap:4px 8px;letter-spacing:0.01em}',
      '.dcc-foot span{white-space:nowrap}',
      '.dcc-foot{justify-content:flex-end}',
      '.dcc-foot-link{margin-right:auto;font-size:10px;color:var(--dsw-alias-brand-primary, #5686fe);text-decoration:underline;text-underline-offset:2px;white-space:nowrap}',
      '.dcc-foot-link:hover{text-decoration:underline}',
      // 侧栏底部迷你卡：一张普通卡片（边框 + 圆角 + 内边距），在槽位里正常占位。
      // 槽位那一行是 0 宽：卡片必须给固定宽度，否则会被压成 0 或裁掉。
      // 宽度用宿主侧栏列宽（--dcc-slot-w，渲染时实测写入），不再写死数字。
      '.dcc-slot-mini{position:relative;width:var(--dcc-slot-w, 100%);max-width:100%;box-sizing:border-box;margin:0 0 8px;padding:6px 9px;border:1px solid var(--dsh-claude-divider, var(--dsw-alias-border-l2));border-radius:8px;background:var(--dsh-claude-chip, var(--dsw-alias-bg-layer-1));color:var(--dsw-alias-label-primary);font-size:11px;line-height:1.4;cursor:pointer;overflow:visible}',
      // claude-style 的页脚接管会把整块 foot-area 嵌进账号浮层。此时积分
      // 面板已由插件嵌进 foot-area 流里，槽位卡再显示就是第二份。主题对
      // overlay 节点会清掉 footer-hidden，光靠标记抑制镜像不够，必须显式
      // 隐藏槽位卡（只在接管期，默认主题不受影响）。
      'body[data-dsh-claude-style][data-dsh-claude-footer-takeover="true"] [data-dsh-claude-part~="foot-area"] [data-slot="sidebar.footer.action"] .dcc-slot-mini[data-dsh-claude-footer-overlay]{display:none!important}',
      '.dcc-slot-mini .dcc-name{max-width:120px;font-size:11px}',
      '.dcc-slot-mini .dcc-mini{gap:6px;padding:2px 0}',
      '.dcc-slot-mini .dcc-credits{font-size:11.5px;font-weight:600;flex:0 0 auto;margin-left:auto}',
      '.dcc-slot-mini .dcc-expiring{flex:0 0 auto;min-width:44px;text-align:right;font-size:10.5px}',
      '.dcc-slot-mini .dcc-mini-lim{font-size:9px;padding:0 3px}',
      '.dcc-slot-mini:hover{background:var(--dsh-claude-hover-bg, var(--dsw-alias-bg-layer-2))}',
      '.dcc-slot-mini .dcc-mini{padding:1px 0}',
      '.dcc-slot-mini .dcc-mini-empty{padding:1px 0}',
      // 页脚槽位被主题接管（claude-style 的 footer takeover 把槽位内容镜像进
      // 账号浮层，原地槽位变成 0×0）时，收起态改由浮动面板兜底。这里把面板
      // 自身的边框/底色/内边距去掉，再给里面的迷你卡补一张不透明底卡 ——
      // 否则透明的行会直接压在侧栏会话标题上，字叠字。
      '.dcc-panel[data-dcc-fallback="slot"]{padding:0;background:transparent;border:0;box-shadow:none;backdrop-filter:none}',
      '.dcc-panel[data-dcc-fallback="slot"] .dcc-mini-card{box-sizing:border-box;width:100%;padding:6px 9px;border:1px solid var(--dsh-claude-divider, var(--dsw-alias-border-l2));border-radius:8px;background:var(--dsh-claude-card, var(--dsw-alias-bg-layer-1))}',
      // 主题页脚接管时，面板直接插进页脚流里（不再是 fixed 浮层）：页脚变高、
      // 会话列表相应变矮，面板不会压住任何会话行。
      '.dcc-panel[data-dcc-embed="footer"]{display:block!important;position:relative;left:auto;right:auto;top:auto;bottom:auto;z-index:auto;width:100%;max-width:100%;margin:0 0 8px;max-height:80vh;box-shadow:none;backdrop-filter:none}',
      '.dcc-foot span:first-child{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis}',
      '.dcc-foot span:last-child{flex:0 0 auto}',
      // ── OpenCode Go 三窗口额度 ────────────────────────────────────────────
      // 自有 dcc-go-* 前缀，避开主题哈希类；百分比只画在圆环与文字里，不挤积分行。
      '.dcc-goquota{border:1px solid var(--dsh-claude-divider, var(--dsw-alias-border-l2));border-radius:8px;padding:10px;margin-bottom:9px;background:var(--dsh-claude-chip, var(--dsw-alias-bg-layer-1))}',
      '.dcc-go-head{display:flex;align-items:baseline;gap:6px;margin-bottom:12px}',
      '.dcc-go-name{font-size:11.5px;font-weight:600;color:var(--dsw-alias-label-primary)}',
      '.dcc-go-stamp{margin-left:auto;font-size:10px;white-space:nowrap;color:var(--dsw-alias-label-secondary)}',
      '.dcc-go-rings{display:flex;align-items:flex-start;gap:8px}',
      '.dcc-go-ring-item{flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;gap:6px}',
      '.dcc-go-ring{--dcc-go-tone:var(--dsw-alias-brand-primary, #d97757);--dcc-go-track:color-mix(in srgb, var(--dsw-alias-label-tertiary, #70686a) 16%, transparent);position:relative;width:60px;height:60px;border-radius:50%;background:conic-gradient(var(--dcc-go-tone) calc(var(--p) * 1%), var(--dcc-go-track) 0);display:grid;place-items:center}',
      '.dcc-go-ring[data-level="high"]{--dcc-go-tone:var(--dsw-alias-state-warn-primary, #e08a00)}',
      '.dcc-go-ring[data-level="limited"]{--dcc-go-tone:var(--dsw-alias-state-error-primary, #b31d28)}',
      '.dcc-go-ring::before{content:"";position:absolute;inset:6px;border-radius:50%;background:var(--dsh-claude-chip, var(--dsw-alias-bg-layer-1))}',
      '.dcc-go-num{position:relative;z-index:1;display:flex;align-items:baseline;gap:1px;font-variant-numeric:tabular-nums}',
      '.dcc-go-num b{font-size:14px;font-weight:600;color:var(--dsw-alias-label-primary)}',
      '.dcc-go-num small{font-size:9px;color:var(--dsw-alias-label-secondary)}',
      '.dcc-go-label{font-size:10.5px;font-weight:500;white-space:nowrap;color:var(--dsw-alias-label-primary)}',
      '.dcc-go-reset{font-size:9px;white-space:nowrap;font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-secondary)}',
      '.dcc-go-alert{margin-top:10px;padding:5px 7px;border-radius:6px;font-size:10px;color:var(--dsw-alias-state-error-primary, #b31d28);background:color-mix(in srgb, var(--dsw-alias-state-error-primary, #b31d28) 12%, transparent)}',
      '.dcc-go-wait{text-align:center;font-size:10px;color:var(--dsw-alias-label-secondary)}',
      '.dcc-go-skeleton{display:flex;gap:8px;justify-content:center;padding:8px 0}',
      '.dcc-go-skeleton i{display:block;width:52px;height:52px;border-radius:50%;background:var(--dcc-go-track)}',

      // ── 模型列表里的促销胶囊 ──────────────────────────────────────────────
      // 主题的模型选择器只有「名字（已含 · x0.00）」和主题自己的峰谷胶囊，
      // 连接器算好的促销标签（限时免费/夜间折扣/订阅优先…）在这里补上。
      // 类名刻意避开 dsh-claude-*：主题的 sweep() 只清理它自己认识的选择器，
      // 用外来类名才不会在下一次重绘时被当成离群节点删掉。
      '.dcc-mtag{flex:0 0 auto;display:inline-flex;align-items:center;max-width:96px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:0 5px;border-radius:999px;font-size:10px;font-weight:600;line-height:16px;letter-spacing:0.01em;color:var(--dcc-mtag-color, var(--dsw-alias-brand-primary, #5686fe));background:color-mix(in srgb, var(--dcc-mtag-color, var(--dsw-alias-brand-primary, #5686fe)) 14%, transparent)}',
      '.dcc-mtag[data-tone="warm"]{color:var(--dsw-alias-state-warn-primary, #e08a00);background:color-mix(in srgb, var(--dsw-alias-state-warn-primary, #e08a00) 16%, transparent)}',
      '.dcc-mtag[data-tone="info"]{color:var(--dsw-alias-label-secondary, #70686a);background:var(--dsw-alias-interactive-bg-hover-solid, rgba(0,0,0,.06))}',

      // 限流胶囊（模型行）和限流徽标（面板行）用同一套语义色：
      // warn = 现在真的用不了；info = 排队 / 积分耗尽这类「换个账号或等一会」。
      '.dcc-ltag{flex:0 0 auto;display:inline-flex;align-items:center;max-width:96px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:0 5px;border-radius:999px;font-size:10px;font-weight:600;line-height:16px;letter-spacing:0.01em;color:var(--dsw-alias-state-warn-primary, #e08a00);background:color-mix(in srgb, var(--dsw-alias-state-warn-primary, #e08a00) 16%, transparent)}',
      '.dcc-ltag[data-tone="info"]{color:var(--dsw-alias-label-secondary, #70686a);background:var(--dsw-alias-interactive-bg-hover-solid, rgba(0,0,0,.06))}',

      // ── 模型列表服务商分组头的积分 ────────────────────────────────────────
      // 分组头是一条 flex 行：名称按钮 + ::after 分割线。胶囊用 order:1 排在
      // ::after 之后，分割线正好把名称和积分拉开，数字贴着右边缘对齐。
      // 不写 margin-left:auto：flex:1 的 ::after 会先吃掉全部剩余空间。
      // 积分走主题强调色。默认主题把 --dsw-alias-brand-primary 设成正文白（#f9fafb），
      // 拿它上色等于没高亮；真正的品牌色挂在 brand-primary-new-color 上，
      // 再回退到 link，claude 主题下则命中它自己的 --dsh-claude-* 令牌。
      '.dcc-gcredits{order:1;flex:0 0 auto;display:inline-flex;align-items:baseline;gap:3px;margin-left:6px;font-size:10px;line-height:14px;font-variant-numeric:tabular-nums;white-space:nowrap;color:var(--dsh-claude-brand, var(--dsw-alias-brand-primary-new-colorprimary-new-color, var(--dsw-alias-link, #5686fe)));letter-spacing:0.01em}',
      '.dcc-gcredits b{font-size:10.5px;font-weight:600;color:inherit}',
      '.dcc-gcredits[data-zero="true"]{color:var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary))}',
      '.dcc-gcredits[data-zero="true"] b{font-weight:500}',


      // 限流徽标单独占一段：面板只有 ~250px，塞进那一行会把账号名挤成「叶.」。
      // 缩进 19px 对齐名字（行内 padding 5 + 圆点 4 + gap 6 + 一点余量）。
      '.dcc-entry{border-radius:6px}',
      '.dcc-entry:hover{background:var(--dsh-claude-hover-bg, var(--dsw-alias-bg-layer-1))}',
      '.dcc-limit-line{display:flex;margin:-1px 5px 2px 19px}',
      // 限流徽标（「限流 3h53」/「Rate limited 3h53」）独占一行，但也要能省略：
      // 俄语和德语会明显更长，宁可截断也不许顶出面板。
      '.dcc-limit{flex:0 1 auto;max-width:100%;box-sizing:border-box;overflow:hidden;text-overflow:ellipsis;font-size:9px;line-height:1.5;padding:0 4px;border-radius:4px;font-weight:600;white-space:nowrap;color:var(--dsw-alias-state-warn-primary, #e08a00);background:color-mix(in srgb, var(--dsw-alias-state-warn-primary, #e08a00) 14%, transparent)}',
      '.dcc-limit[data-tone="info"]{color:var(--dsw-alias-label-secondary, #70686a);background:var(--dsw-alias-interactive-bg-hover-solid, rgba(0,0,0,.06))}',
      '.dcc-total-lim{font-style:normal;color:var(--dsw-alias-state-warn-primary, #e08a00);font-size:10.5px;font-weight:500}',


      // ── 关键词设置窗口 ────────────────────────────────────────────────────
      // 默认主题下和 DSH 原生菜单用同一套表面令牌：半透明 fill + 40px 背景模糊，
      // 既跟宿主底色一致，又靠模糊和阴影浮起来。claude 主题仍用它的 card 令牌。
      // ── DSH 设置窗口「积分总览」页 · Müller-Brockmann 瑞士网格 ─────────────
      '.dcc-set-page{display:flex;flex-direction:column;gap:0;max-width:720px;padding:4px 2px 24px;color:var(--dsw-alias-label-primary);font-size:13px;line-height:1.6}',
      '.dcc-set-masthead{display:grid;grid-template-columns:96px 1fr;gap:24px;border-top:3px solid var(--dsw-alias-label-primary);padding-top:16px}',
      '.dcc-set-mast-index{font-size:12px;font-weight:700;letter-spacing:.08em;color:var(--dsw-alias-brand-primary, #5686fe);padding-top:6px}',
      '.dcc-set-mast-title{font-size:34px;line-height:1.2;font-weight:700;letter-spacing:-.02em;margin:0}',
      // 语言栏与 dsh-pocket-plugin 同位置：页头 3px 分割线之上的独立一栏，
      // 与下面 masthead 共用 96px + 1fr 的网格，短标签平铺、放不下就换行。
      '.dcc-set-topbar{display:grid;grid-template-columns:96px minmax(0,1fr);gap:24px;padding-bottom:12px}',
      '.dcc-set-topbar .dcc-set-langs{grid-column:2}',
      '.dcc-set-langs{display:flex;align-items:center;flex-wrap:wrap;gap:2px;margin:0}',
      '.dcc-set-lang{font:inherit;font-size:12px;font-weight:600;line-height:1;letter-spacing:.02em;color:var(--dsw-alias-label-tertiary,#6b7280);background:none;border:0;border-radius:4px;padding:4px 5px;cursor:pointer}',
      '.dcc-set-lang:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.05))}',
      '.dcc-set-lang[data-active="true"]{color:var(--dsw-alias-brand-primary,#5686fe)}',
      '.dcc-set-lang:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#5686fe);outline-offset:1px}',
      '.dcc-set-lang-sep{font-size:11px;color:var(--dsw-alias-border-l3,#c9ced6);user-select:none}',
      '.dcc-set-intro{max-width:58ch;font-size:12px;line-height:1.7;color:var(--dsw-alias-label-secondary);margin:12px 0 0}',
      '.dcc-set-intro strong{color:var(--dsw-alias-label-primary);font-weight:600}',
      '.dcc-set-pocket{display:flex;align-items:center;gap:10px;margin-top:14px;padding:10px 12px;border:1px solid color-mix(in srgb, var(--dsw-alias-brand-primary, #5686fe) 45%, transparent);border-left:3px solid var(--dsw-alias-brand-primary, #5686fe);border-radius:6px;text-decoration:none;color:var(--dsw-alias-label-secondary);background:color-mix(in srgb, var(--dsw-alias-brand-primary, #5686fe) 10%, transparent);transition:background .16s ease}',
      '.dcc-set-pocket:hover{background:color-mix(in srgb, var(--dsw-alias-brand-primary, #5686fe) 16%, transparent);text-decoration:none}',
      '.dcc-set-pocket-icon{flex:0 0 auto;width:20px;height:20px;display:block}',
      '.dcc-set-pocket-icon svg{display:block;width:20px;height:20px}',
      '.dcc-set-pocket-text{flex:1 1 auto;min-width:0;font-size:12px;line-height:1.5}',
      '.dcc-set-pocket-text strong{color:var(--dsw-alias-label-primary);font-weight:600}',
      '.dcc-set-pocket-arrow{flex:0 0 auto;font-size:14px;color:var(--dsw-alias-brand-primary, #5686fe)}',
      '.dcc-set-section{margin-top:40px}',
      '.dcc-set-section-head{display:grid;grid-template-columns:96px 1fr;gap:24px;align-items:baseline;border-bottom:1px solid var(--dsw-alias-label-primary);padding-bottom:8px}',
      '.dcc-set-section-no{font-size:12px;font-weight:700;letter-spacing:.08em;color:var(--dsw-alias-brand-primary, #5686fe)}',
      '.dcc-set-section-title{font-size:18px;font-weight:700;letter-spacing:.02em;margin:0}',
      '.dcc-set-section-body{padding-left:120px;padding-top:8px}',
      '.dcc-set-row{display:flex;align-items:center;justify-content:space-between;gap:24px;min-height:52px;border-bottom:1px solid var(--dsh-claude-divider, var(--dsw-alias-border-l2))}',
      '.dcc-set-row-main{flex:1 1 auto;min-width:0}',
      '.dcc-set-row-title{font-size:13px;font-weight:600;color:var(--dsw-alias-label-primary)}',
      '.dcc-set-row-desc{font-size:12px;color:var(--dsw-alias-label-secondary);margin-top:2px}',
      '.dcc-set-switch{position:relative;display:inline-flex;align-items:center;flex:0 0 36px;width:36px;height:20px;cursor:pointer}',
      '.dcc-set-switch input{position:absolute;opacity:0;width:100%;height:100%;margin:0;cursor:pointer}',
      '.dcc-set-switch-track{display:block;width:36px;height:20px;border-radius:999px;background:color-mix(in srgb, var(--dsw-alias-label-primary, #16181d) 26%, transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--dsw-alias-label-primary, #16181d) 18%, transparent);transition:background .18s ease,box-shadow .18s ease}',
      '.dcc-set-switch input:checked + .dcc-set-switch-track{background:var(--dsw-alias-brand-primary, #5686fe);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--dsw-alias-brand-primary, #5686fe) 70%, transparent)}',
      '.dcc-set-switch-thumb{position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.35);transition:transform .18s ease}',
      '.dcc-set-switch input:checked + .dcc-set-switch-track + .dcc-set-switch-thumb{transform:translateX(16px)}',
      '.dcc-set-switch input:focus-visible + .dcc-set-switch-track{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}',
      '.dcc-set-kwsubs{position:relative;margin:0 0 0 6px;padding:4px 0 4px 20px;border-left:1px solid var(--dsw-alias-border-l2, var(--dsh-claude-divider))}',
      '.dcc-set-kwsubs::before{content:"";position:absolute;top:0;left:0;width:20px;height:1px;background:var(--dsw-alias-border-l2, var(--dsh-claude-divider))}',
      '.dcc-set-hint{max-width:62ch;font-size:12px;line-height:1.7;color:var(--dsw-alias-label-secondary);margin:4px 0 16px}',
      '.dcc-set-guide{display:inline-block;margin:0 0 12px;font-size:12px;font-weight:500;color:var(--dsw-alias-brand-primary, #5686fe);text-decoration:underline;text-underline-offset:2px;text-decoration-thickness:1px}',
      '.dcc-set-guide:hover{text-decoration-thickness:2px}',
      '.dcc-set-kwgroup{display:grid;grid-template-columns:12px 56px 44px 1fr 48px;gap:12px;align-items:start;padding:10px 0;border-top:1px solid var(--dsh-claude-divider, var(--dsw-alias-border-l2))}',
      '.dcc-set-kwgroup-dot{width:8px;height:8px;border-radius:50%;flex:0 0 auto;margin-top:6px}',
      '.dcc-set-kwgroup-name{font-size:12px;font-weight:600;line-height:32px;color:var(--dsw-alias-label-primary)}',
      '.dcc-set-kw-on{display:flex;align-items:center;gap:4px;height:32px;font-size:12px;color:var(--dsw-alias-label-secondary);cursor:pointer;user-select:none}',
      '.dcc-set-kw-on input{width:12px;height:12px;margin:0;accent-color:var(--dsw-alias-brand-primary, #5686fe);cursor:pointer;position:relative}',
      '.dcc-set-kwinput{width:100%;box-sizing:border-box;height:26px;padding:3px 8px;border:1px solid var(--dsw-alias-border-l2, var(--dsh-claude-divider));border-radius:4px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font-family:inherit;font-size:12px;line-height:1.5;resize:none;outline:none}',
      '.dcc-set-kwinput:focus{border-color:var(--dsw-alias-brand-primary)}',
      '.dcc-set-kwcount{text-align:right;font-size:12px;line-height:32px;color:var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));font-variant-numeric:tabular-nums}',
      '.dcc-set-plugins{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:20px}',
      '.dcc-set-plugin{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:52px;padding:9px 0;border-bottom:1px solid var(--dsh-claude-divider, var(--dsw-alias-border-l2))}',
      '.dcc-set-plugin-dot{width:6px;height:6px;border-radius:50%;flex:0 0 auto;background:var(--dsw-alias-state-success-primary, #009273)}',
      '.dcc-set-plugin[data-on="false"] .dcc-set-plugin-dot{background:var(--dsw-alias-state-warn-primary, #e08a00)}',
      '.dcc-set-plugin[data-on="unknown"] .dcc-set-plugin-dot{background:var(--dsw-alias-label-tertiary, #6b7280)}',
      '.dcc-set-plugin-main{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:2px}',
      '.dcc-set-plugin-name{display:block;font-size:12.5px;font-weight:600;color:var(--dsw-alias-label-primary);line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.dcc-set-plugin-id{display:block;font-size:11px;color:var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.dcc-set-plugin-state{flex:0 0 auto;display:inline-flex;align-items:center;gap:6px;white-space:nowrap;font-size:12px;color:var(--dsw-alias-label-secondary)}',
      '.dcc-set-plugin[data-on="false"] .dcc-set-plugin-state{color:var(--dsw-alias-state-warn-primary, #e08a00)}',
      '.dcc-set-footnote{margin-top:32px;border-top:1px solid var(--dsh-claude-divider, var(--dsw-alias-border-l2));padding-top:8px;font-size:12px;color:var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary))}',
      '.dcc-kwgroup{display:flex;flex-direction:column;gap:4px}',
      '.dcc-kwgroup-head{display:flex;align-items:center;gap:5px}',
      '.dcc-kwgroup-dot{width:7px;height:7px;border-radius:50%;flex:0 0 auto}',
      '.dcc-kwgroup-name{flex:1 1 auto;min-width:0;font-size:10.5px;font-weight:500;color:var(--dsw-alias-label-secondary)}',
      '.dcc-kwinput{width:100%;box-sizing:border-box;padding:4px 7px;border-radius:6px;border:1px solid var(--dsh-claude-divider, var(--dsw-alias-border-l2));background:var(--dsh-claude-chip, var(--dsw-alias-bg-layer-1));color:var(--dsw-alias-label-primary);font-family:inherit;font-size:11.5px;line-height:1.45;resize:none;outline:none}',
      '.dcc-kwinput:focus{border-color:var(--dsw-alias-brand-primary)}',
      '.dcc-kwinput::placeholder{color:var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary))}',
      '.dcc-kwgroup-tools{display:flex;align-items:center;gap:6px}',
      '.dcc-check{display:inline-flex;align-items:center;gap:4px;cursor:pointer;color:var(--dsw-alias-label-secondary);font-size:10.5px;flex:0 0 auto}',
      '.dcc-check input{margin:0;width:12px;height:12px;cursor:pointer;accent-color:var(--dsw-alias-brand-primary, #5686fe)}',
      '.dcc-btn{flex:0 0 auto;padding:0 10px;height:24px;border-radius:7px;border:1px solid var(--dsh-claude-divider, var(--dsw-alias-border-l2));background:var(--dsh-claude-chip, var(--dsw-alias-bg-layer-1));color:var(--dsw-alias-label-primary);font-family:inherit;font-size:11.5px;line-height:1;cursor:pointer;white-space:nowrap}',
      '.dcc-btn:hover{background:var(--dsh-claude-hover-bg, var(--dsw-alias-bg-layer-2))}',
      // 前景必须跟按钮底色成对取：暗色主题下 brand-primary 是近白色，写死 #fff 会变成白块。
      '.dcc-btn[data-primary="true"]{border-color:transparent;background:var(--dsw-alias-button-primary-fill, var(--dsw-alias-brand-primary, #5686fe));color:var(--dsw-alias-label-primary-foreground, #fff);font-weight:500}',
      '.dcc-btn[data-primary="true"]:hover{filter:brightness(1.06)}',
      '.dcc-settings-foot .dcc-spacer{flex:1 1 auto}',
      '.dcc-settings-foot .dcc-saved{flex:0 0 auto;color:var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));font-size:10px;opacity:0;transition:opacity .15s ease}',
      '.dcc-settings-foot .dcc-saved[data-on="true"]{opacity:1}',

      // 「当前会话产出的图」并排条：浮在 composer 卡片上沿之外、靠左横排。
      // 为什么浮在卡片外面：卡片上方那一条横带本来就被吉祥物占着——claude-style 的
      // 像素蟹是 position:absolute;bottom:100%;right:0、宽 104px，卡片左边一大片是空的。
      // 塞进卡片内部就只能另起一行挤在输入框上面，还和蟹不在同一水平带；改成同样浮在
      // bottom:100%、右侧让出蟹的宽度，就和它并排，把那片空白用起来。
      // 条子只往下探 1px（几乎贴着卡片上沿），内部留 4px：缩略图底边落在卡片上沿
      // 上方一点点，和输入框之间留一口气又不会离得远。
      // translateY 上的 --dcc-strip-lift 是「任务清单挡路时整体上抬多少」（见 stripLift）：
      // 用 transform 而不是改 bottom，抬起来不触发重排，也能跟着过渡。
      // 横向位置用两个实测偏移变量：--dcc-strip-left / --dcc-strip-right 由 ensureStrip
      // 按 card 与宿主的 rect 差写入（宿主比卡片宽一圈时把条子夹回卡片内沿），
      // 右侧再让出蟹的宽度（112px，手机 96px）。
      '.dcc-imgstrip{display:none;position:absolute;left:var(--dcc-strip-left,0px);right:calc(var(--dcc-strip-right,0px) + 112px);bottom:calc(100% - 1px);z-index:1;align-items:flex-end;justify-content:flex-start;gap:6px;padding:0 0 4px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;-ms-overflow-style:none;pointer-events:none;transform:translateY(calc(-1 * var(--dcc-strip-lift, 0px)));transition:transform .16s ease-out}',
      // 横向还能滚（手指/滚轮），但不画滚动条：那条细条占高度、在暗底上很抢眼。
      '.dcc-imgstrip::-webkit-scrollbar{display:none}',
      // data-ready 之前整张透明：src 赋值到解码完成之间浏览器会先画一帧破图，
      // 40px 的小方块上那一下特别显眼。
      // 缩略图按原图比例显示：高度统一 40px，宽度跟着走（不再裁成方块）。
      // 极窄给最小宽免得点不中，超宽封顶免得一张占满整条。
      '.dcc-imgstrip-thumb{flex:0 0 auto;height:40px;width:auto;min-width:22px;max-width:120px;object-fit:contain;border-radius:7px;border:1px solid var(--dsh-claude-divider, var(--dsw-alias-border-l2));background:var(--dsw-alias-bg-layer-1);display:block;opacity:0;transition:opacity .12s ease;pointer-events:auto}',
      '.dcc-imgstrip-thumb[data-ready="true"]{opacity:1;cursor:zoom-in}',
      '.dcc-imgstrip-thumb:hover{border-color:var(--dsw-alias-brand-primary, #d97757)}',
      '@media (max-width:767px){.dcc-imgstrip-thumb{height:34px;width:auto;min-width:20px;max-width:100px}.dcc-imgstrip{right:calc(var(--dcc-strip-right,0px) + 96px);gap:5px}}',
      // 无 dsh-claude-style 时图条挂进宿主的 conversation.input.dock slot
      // （[data-slot="conversation.input.dock"]，即目标条 / 进度条那一列），
      // 作为第一项排在目标条上方。之前挂在 timeline-dock 里、夹在进度条和输入工具条
      // 中间；现在与进度条同槽，位置由宿主统一排，不浮出、不顶卡片、不抬升。
      // 只写自有前缀的类，不依赖宿主哈希类名；claude-style 的浮层变体走上面的默认规则。
      '.dcc-imgstrip[data-dcc-strip-layout="dock"]{position:static;left:auto;right:auto;bottom:auto;transform:none;pointer-events:auto;overflow-x:auto;overflow-y:hidden;box-sizing:border-box;margin:0 var(--dcc-dock-right,0px) 0 var(--dcc-dock-left,0px)!important;padding:0;gap:6px;align-items:center;justify-content:flex-start;scrollbar-width:none;-ms-overflow-style:none;flex:0 1 auto;min-width:0;max-width:none}',
      '.dcc-imgstrip[data-dcc-strip-layout="dock"]::-webkit-scrollbar{display:none}',
      // 老宿主没有 [data-composer-dock] 时退回 timeline-dock，仍用原来的 card 变体：
      // 正常流撑满整行、按实测偏移夹回进度条内沿、底部留 --dcc-strip-gap 间距。
      '.dcc-imgstrip[data-dcc-strip-layout="card"]{position:static;left:auto;right:auto;bottom:auto;transform:none;pointer-events:auto;overflow-x:auto;box-sizing:border-box;margin-left:var(--dcc-strip-left,0px);margin-right:var(--dcc-strip-right,0px);margin-bottom:var(--dcc-strip-gap,6px);padding:4px 0 0;gap:6px}',

      // 点缩略图在页面内看大图。不用 window.open：Electron 里那个新窗口没有插件样式、
      // 还会把焦点从对话上抢走（用户反馈「点了没反应」多半是窗口开在别处/被拦了）。
      '.dcc-imgview{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(0,0,0,.72);cursor:zoom-out;touch-action:pan-y}',
      // 主图让出底部胶片条的高度，图再大也不会压到条子上。
      // data-ready 之前一律透明：宿主给的是 blob: 地址，赋值到解码完成之间会先画出
      // 一个破图占位（alt 文字/图标），闪一下很难看。
      // stage 必须有确定高度，否则图片的 max-height:100% 算成 0、整张图看不见。
      // 底部留出胶片条的高度，图再大也不会被条子压住。
      '.dcc-imgview-stage{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;width:100%;height:100%;min-height:0;padding-bottom:120px;box-sizing:border-box;cursor:zoom-out}',
      '.dcc-imgview-actions{display:flex;align-items:center;justify-content:center;gap:10px;flex:0 0 auto}',
      '.dcc-imgview-stage>img{flex:0 1 auto;min-height:0;max-width:100%;max-height:100%;object-fit:contain;border-radius:10px;box-shadow:0 24px 64px rgba(0,0,0,.45);cursor:default;-webkit-user-drag:none;user-select:none;opacity:0;transition:opacity .14s ease}',
      '.dcc-imgview>img[data-ready="true"], .dcc-imgview-stage>img[data-ready="true"]{opacity:1}',
      // 底部胶片条：整组图的小样，点哪张跳哪张，当前那张高亮。
      // 胶片条：整条贴底，小样横向滚动。右侧留出「插入输入框」按钮的落座位置，
      // 小样再多也不会滑到按钮底下被压住。
      '.dcc-imgview-strip{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;justify-content:center;gap:8px;padding:14px 136px 16px 18px;overflow-x:auto;overflow-y:hidden;scrollbar-width:thin}',
      '.dcc-imgview-strip::-webkit-scrollbar{height:4px}',
      '.dcc-imgview-strip::-webkit-scrollbar-thumb{background:rgba(255,255,255,.28);border-radius:2px}',
      // 小样不裁成方块：高度统一，宽度按原图比例走（用户要「按原图形状显示」）。
      // 极窄的图给个最小宽度，免得变成一条竖线点不中；超宽的图封顶，免得一张占满整条。
      '.dcc-imgview-strip img{flex:0 0 auto;height:72px;width:auto;min-width:34px;max-width:168px;max-height:none;object-fit:contain;border-radius:8px;border:1px solid rgba(255,255,255,.24);box-shadow:none;cursor:pointer;opacity:0;visibility:hidden;transition:opacity .12s ease, border-color .12s ease}',
      '.dcc-imgview-strip img[data-ready="true"]{opacity:.66;visibility:visible}',
      '.dcc-imgview-strip img[data-ready="true"]:hover{opacity:1}',
      '.dcc-imgview-strip img[data-active="true"][data-ready="true"]{opacity:1;border-color:rgba(255,255,255,.92)}',
      // 关闭不再压右上角（会和 App 自己的关闭键重叠），挪到「插入输入框」旁边，
      // 用低调的描边按钮，视觉重量低于主操作。
      '.dcc-imgview-close{position:static;display:inline-flex;align-items:center;justify-content:center;height:34px;padding:0 16px;border:1px solid rgba(255,255,255,.22);border-radius:17px;background:transparent;color:rgba(255,255,255,.72);font-family:inherit;font-size:13px;line-height:1;cursor:pointer;white-space:nowrap;transition:background .12s ease,color .12s ease}',
      '.dcc-imgview-close:hover{background:rgba(255,255,255,.10);color:rgba(255,255,255,.92)}',
      // 「插入输入框」：坐在胶片条右端、和缩略图同一条水平线上，拇指/鼠标都够得着，
      // 也不像贴左上角时那样压住大图。
      // 不用实色背景突出：遮罩是固定深色（rgba(0,0,0,.72)，不随主题翻色），改由文字色
      // （全亮白）+ 加粗来强调，和旁边降亮度的「关闭」形成层级。别用 --dsw-alias-brand-primary
      // 当文字色——它在浅色主题是深色，落在深色遮罩上会看不清。
      '.dcc-imgview-insert{position:static;display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 18px;border:0;border-radius:17px;background:transparent;color:#fff;font-family:inherit;font-size:13px;font-weight:700;line-height:1;cursor:pointer;white-space:nowrap;transition:opacity .12s ease}',
      '.dcc-imgview-insert:hover{opacity:.8}',
      '.dcc-imgview-insert[disabled]{opacity:.4;cursor:default}',
      // 左右翻页：贴图片两侧、垂直居中；手机上留出拇指够得着的宽度。
      '.dcc-imgview-nav{position:absolute;top:50%;transform:translateY(-50%);width:40px;height:64px;padding:0;border:0;border-radius:10px;background:rgba(255,255,255,.14);color:#fff;font-size:26px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center}',
      '.dcc-imgview-nav:hover{background:rgba(255,255,255,.26)}',
      '.dcc-imgview-nav[hidden]{display:none}',
      '.dcc-imgview-prev{left:10px}',
      '.dcc-imgview-next{right:10px}',
      // 张数：贴在胶片条正上方居中，暗底上只做提示，不抢图的视觉。
      '.dcc-imgview-count{position:absolute;bottom:112px;left:50%;transform:translateX(-50%);color:rgba(255,255,255,.82);font-size:12px;line-height:1;font-variant-numeric:tabular-nums;letter-spacing:.04em;pointer-events:none}',
      // 右键菜单：复制 / 下载。自己做，不用宿主菜单——Electron 默认右键菜单里
      // 「复制图片」对 blob: 地址经常是灰的，下载也走不通。
      '.dcc-imgmenu{position:fixed;z-index:2147483001;min-width:132px;padding:4px;border-radius:10px;border:1px solid rgba(255,255,255,.14);background:rgba(28,28,30,.96);box-shadow:0 12px 32px rgba(0,0,0,.45)}',
      '.dcc-imgmenu button{display:block;width:100%;padding:7px 10px;border:0;border-radius:7px;background:transparent;color:#fff;font-size:13px;line-height:1.3;text-align:left;cursor:pointer}',
      '.dcc-imgmenu button:hover{background:rgba(255,255,255,.14)}',
      '.dcc-imgmenu button:disabled{color:rgba(255,255,255,.4);cursor:default;background:transparent}',
      // 操作反馈：菜单收起后原地闪一行小字，不弹窗。
      '.dcc-imgtoast{position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:2147483002;padding:7px 14px;border-radius:8px;background:rgba(28,28,30,.96);color:#fff;font-size:12px;line-height:1.3;pointer-events:none;opacity:0;transition:opacity .18s ease}',
      '.dcc-imgtoast[data-on="true"]{opacity:1}',
      '@media (max-width:767px){.dcc-imgview{padding:12px}.dcc-imgview-nav{width:34px;height:56px;font-size:22px}.dcc-imgview img{max-height:calc(100% - 128px)}.dcc-imgview-strip{padding:12px 116px 14px 12px;gap:6px}.dcc-imgview-strip img{height:60px;min-width:28px;max-width:120px}.dcc-imgview-insert{right:10px;bottom:30px;height:30px;padding:0 12px;font-size:12px}.dcc-imgview-count{bottom:96px}}',
      // 关键词高亮。不拆 DOM（拆 span 会破坏连接器的标签结构、也会让
      // display:contents 链上的文字失去盒子），只给外层节点打属性、由 CSS 上色。
      // 颜色下发给容器，连接器自己的促销标签用 !important 保住原色。
      // 四种颜色与设置窗口的色点（GROUP_COLORS）逐一对齐，和 claude 主题同源。
      '[data-provider-id][data-dcc-kw="1"] [data-slot]{color:#5686fe!important}',
      '[data-provider-id][data-dcc-kw="2"] [data-slot]{color:#009273!important}',
      '[data-provider-id][data-dcc-kw="3"] [data-slot]{color:#e08a00!important}',
      '[data-provider-id][data-dcc-kw="4"] [data-slot]{color:#9e56fe!important}',
      // 连接器自己的促销标签/倍率徽标保住原色，不被上面那条继承覆盖。
      '[data-provider-id][data-dcc-kw] [class*="badge"],' +
      '[data-provider-id][data-dcc-kw] [class*="promo"],' +
      '[data-provider-id][data-dcc-kw] [class*="badge"] *,' +
      '[data-provider-id][data-dcc-kw] [class*="promo"] *{color:revert!important}',
      // 默认主题的分组头由 MenuGroup 原语渲染，heading 自带 display:block；
      // 必须盖过它，积分徽标才能右对齐。整行铺一层底色，让「供应商 + 积分」
      // 读成一条分隔带；底色用宿主自己的分组头令牌，跟随明暗主题。
      // 分组头用实色底（不用透明叠加）。bg-layer-* 在浅色主题下是纯白、看不出
      // 分隔，所以取宿主的实色交互底色：浅色是 #f1f3f5、深色是 #353638，两边
      // 都和菜单面拉开一层。
      '[data-menu-group-heading]{display:flex!important;align-items:center!important;background:var(--dsw-alias-interactive-bg-hover-solid,#f1f3f5)!important;border-radius:6px!important;padding:3px 7px!important;margin:2px 0!important}',
      '[data-menu-group-heading] .dcc-gcredits{margin-left:auto!important;order:1}'
    ].join('');

    // ── 依赖主题的样式 hack ────────────────────────────────────────────────
    // 下面这些规则全部在改 dsh-claude-style 自己的 DOM / 令牌。主题没启用时
    // 一并注入只会平白覆盖宿主样式，所以它们单独成一段，由 syncOptionalStyles()
    // 按 body[data-dsh-claude-style] 决定插不插。
    var CSS_CLAUDE = [
      // 手机上输入区那一行平时不该占整条：屏幕窄、键盘一弹就顶掉半屏，
      // 左半边（＋ / 标准 / 完全权限）始终杵在输入框下面。
      // 只收左半边，右半边（模型 / 发送）照常显示——窄屏折行后它就落在右边，
      // 那是「当前用什么在答、发不发得出去」，随时要看。
      // 认法用 [class$="_row"]：dsh-pocket 的 mobile.css 就是这么选 composer 那一行
      // （卡片里唯一的 *_row 直接子元素），它的第一个孩子就是左半边那组工具。
      '@media (max-width:767px){',
      '[data-composer-card="true"]:not(:focus-within) > [class$="_row"] > :first-child{display:none!important}',
      // 那一行下面原本还压着 6px 内边距 + 4px 外底边距，收起后右半边只有模型和
      // 发送两颗小控件，这点留白就显空。手机上一起收掉，输入框离屏底更近。
      '[data-composer-card="true"] > [class$="_row"]{padding-bottom:1px!important;row-gap:6px!important}',
      // 手机上把「↑ 输入词数 / ↓ 输出词数」两段收掉：窄屏这行会折行，中间最长的
      // 就是这两个六位到九位的 token 数，占了折行后的大半条。轮/步、tok/s、费用、
      // 缓存命中率和上下文环留着 —— 这些一眼能看完。
      // 主题 0.21 起给这两段起了稳定的段名（`...-input-segment` / `...-output-segment`），
      // 旧版只能按位置数（第 3、4 段）。两种都留着：老宿主靠位置，新宿主靠段名。
      '.dsh-claude-inline-stats > .dsh-claude-inline-input-segment,',
      '.dsh-claude-inline-stats > .dsh-claude-inline-output-segment,',
      '.dsh-claude-inline-stats > .dsh-claude-inline-seg:nth-child(3),',
      '.dsh-claude-inline-stats > .dsh-claude-inline-seg:nth-child(4){display:none!important}',
      // 那两行（模型/权限一行、tok/s·费用·缓存命中一行）之所以隔得远，不是行内
      // 间距，而是 **composerStack 的纵向 gap**：核心样式是
      // `.composerStack{--dsh-composer-stack-gap:6px;gap:var(...)}`，hero 变体
      // 自己又写了 `gap:8px`。两行各占一行高，中间再各吃 6~8px，窄屏上就是一条
      // 空白带。这里把 stack 的 gap 直接归零（覆盖 hero 变体）。
      '[data-dsh-claude-part~=composer-stack]{gap:0!important}',
      '[data-dsh-claude-part~=composer-stack][data-composer-variant=inline]{gap:0!important}',
      // gap 归零后还剩一层：这两行自己被做成了「控件高度」的盒子（footer 控件
      // 高 28~32px），内容只有 17px 行高，多出来的都算在行盒里——看起来就像
      // 中间还空着一截。把行盒压到内容高度，行内边距一起收掉。
      '[data-dsh-claude-part~=trailing]{height:auto!important;min-height:0!important;padding-block:0!important;gap:6px!important}',
      // 实测（500×889、移动框架开着）：两行之间还留着 8px，来源不是 stack，
      // 而是中间那层 composer-dock——它的 `gap:12px` + `padding-top:4px`，
      // 两侧各扣一点正好剩 8px。所以真正要收的是 dock。
      '[data-dsh-claude-part~=composer-dock]{gap:0!important;padding-block:0!important;min-height:0!important}',
      // 还有零星的 margin 会漏出来（两行各自带 1~2px 上下外边距），一并归零。
      '[data-dsh-claude-part~=composer-dock] > *{margin-block:0!important}',
      '[data-dsh-claude-part~=composer-dock] .dsh-claude-inline-stats{margin-block:0!important}',
      '[data-dsh-claude-part~=composer-dock] .dsh-claude-model-seat{margin-block:0!important}',
      // dock 里还套着两层包壳（host-root / 内部 root），各带 2~3px 上下内边距，
      // 使 dock 高 22px 而内容只有 17px。把这两层的内边距和行盒一起收掉。
      '[data-dsh-claude-part~=composer-dock] > [class$="_root"]{padding-block:0!important;margin-block:0!important;align-items:center!important;min-height:0!important}',
      '[data-dsh-claude-part~=composer-dock] [class$="_root"] > *{margin-block:0!important}',
      // 行盒被最右那颗上下文圆环撑高了：主题对 `[data-dsh-claude-context-meter] button`
      // 设了 `min-height:22px`，而文字只有 17px，于是上下各空 2~3px。圆环跟着文字行高走。
      '[data-dsh-claude-part~=composer-dock] [data-dsh-claude-context-meter] button{min-height:0!important;height:17px!important;padding-block:0!important;align-items:center!important}',
      '[data-dsh-claude-part~=composer-dock] [data-dsh-claude-context-meter] svg{height:14px!important;width:14px!important}',
      '[data-dsh-claude-part~=trailing] .dsh-claude-model-seat{height:20px!important;min-height:0!important;padding-block:0!important}',
      '[data-dsh-claude-part~=trailing] .dsh-claude-model-seat>*{height:20px!important;min-height:0!important;line-height:20px!important;padding-block:0!important}',
      // 行内每组的间距按手机尺度收一点（10→6），字号 13→12、行高 20→17；
      // 行盒本身也压到内容高度（不再按 footer 控件高度撑开）。
      '.dsh-claude-inline-stats{gap:6px!important;font-size:12px!important;line-height:17px!important;height:auto!important;min-height:0!important;padding-block:0!important}',
      // 收尾那颗上下文圆环（官方 context meter）。它前后各带一截内/外边距，
      // 左边把「98%」和图标隔开、右边让整行看着偏左——两侧都清掉。
      '[data-dsh-claude-context-meter]{margin-left:0!important;margin-right:0!important;padding-left:0!important;padding-right:0!important}',
      '[data-dsh-claude-context-meter] button{padding-left:0!important;padding-right:0!important;margin-left:0!important;margin-right:0!important}',
      '[data-dsh-claude-context-meter] svg{margin-left:0!important;margin-right:0!important}',
      '}',
      // ── 模型名里的关键词高亮 ──────────────────────────────────────────────
      // 命中后整条模型名上色：只给 .dsh-claude-model-name 打一个 data-dcc-kw，
      // 绝不拆它的子节点 —— 品牌图标是独立 <svg>，重排文本会把它吃掉。
      // 四种颜色写死，和设置窗口里的色点（GROUP_COLORS）逐一对齐：主题的
      // --dsw-alias-brand-primary 在 claude 配色里是橙色 #d97757，用它会出现
      // 「蓝底橙字」，和「第 1 组是蓝色」的预期对不上。
      // 只认本插件自己打的 data-dcc-kw，不依赖主题类名（0.22.6 把名字节点从
      // .dsh-claude-model-name 改成了 .dsh-claude-model-line）。
      // 名字、倍率、促销标签挤在同一段文字里，CSS 拆不开，所以给名字容器下发颜色，
      // 连接器自己的标签/徽标用 revert 保住原色。
      '.dsh-claude-model-option [data-dcc-kw]{font-weight:600}',
      '.dsh-claude-model-option [data-dcc-kw="1"] .dsh-claude-model-label{color:#5686fe!important}',
      '.dsh-claude-model-option [data-dcc-kw="2"] .dsh-claude-model-label{color:#009273!important}',
      '.dsh-claude-model-option [data-dcc-kw="3"] .dsh-claude-model-label{color:#e08a00!important}',
      '.dsh-claude-model-option [data-dcc-kw="4"] .dsh-claude-model-label{color:#9e56fe!important}',
      // 连接器自己的促销标签（dsm-* 徽标）带内联 color，必须用 !important + revert
      // 盖回它自己的值；否则会被上面的 !important 染色。
      '.dsh-claude-model-option [data-dcc-kw] [class*="badge"],' +
      '.dsh-claude-model-option [data-dcc-kw] [class*="promo"],' +
      '.dsh-claude-model-option [data-dcc-kw] [class*="dsm-"],' +
      '.dsh-claude-model-option [data-dcc-kw] [class*="badge"] *,' +
      '.dsh-claude-model-option [data-dcc-kw] [class*="promo"] *,' +
      '.dsh-claude-model-option [data-dcc-kw] [class*="dsm-"] *{color:revert!important}'
    ].join('');

    // dsh-armory 的快捷按钮：插件没装时没有任何 .dsh-mcp-* 节点，规则自然无事可做，
    // 但也不该把它塞进别人的页面，所以单独一段按 armory 是否出现注入。
    var CSS_ARMORY = [
      // dsh-armory 的「技能 / MCP / 专家」快捷按钮：去掉它自带的品牌色底，文字落到
      // 宿主的主文字色，和输入区其它纯文字控件一致。默认 / hover / .sel / 聚焦
      // 四种状态都要压，否则点开菜单或聚焦时底色又会回来。
      '.dsh-mcp-quick-trigger,',
      '.dsh-mcp-quick-trigger:hover,',
      '.dsh-mcp-quick-trigger.sel,',
      '.dsh-mcp-quick-trigger:focus-visible{background:transparent!important;background-color:transparent!important;color:var(--dsw-alias-label-primary)!important}'
    ].join('');

    // dsh-pocket 移动框架专属：框架不存在时这些选择器一个都命中不了，单独注入避免
    // 在别的客户端上留下无意义的 !important（也便于确认「只改手机外壳」）。
    var CSS_POCKET = [
      // ── 手机端（dsh-pocket 的移动框架）上收掉的宿主/邻居插件控件 ──────────
      // 会话里相邻两条消息之间的竖直间距有两层来源：
      //   1) 宿主用 `--dsh-chat-flow-gap` 控制同一列里相邻条目的间距，按类型分档
      //      ——没设时回退 4px、运行中 12px、跨消息 16px、用户插话前后 44px；
      //   2) 消息卡片内部（`.…_content` 里那一串 `.…_flowItem`）每行自带
      //      `margin-top:4px`，不吃上面那个变量。
      // 390 宽的屏上两层叠起来会把一屏切成碎片，所以两层一起压成 0；间距交给
      // 每条消息自身的内边距。作用域只在移动框架，桌面布局不受影响。
      '[data-mobile-nav="frame"] [data-slot="conversation.chat.flow"] > *{--dsh-chat-flow-gap:0px !important}',
      // 用 `data-chat-flow-kind` 而不是哈希类名选：它是宿主给每条流式条目的稳定
      // 标识，宿主改样式表时不会跟着变。
      '[data-mobile-nav="frame"] [data-slot="conversation.chat.flow"] [data-chat-flow-kind]{margin-top:0 !important}',
      // 「打开目录」浮钮（首屏 / 空白会话的兜底入口）：手机上有底栏菜单键，
      // 这颗圆钮悬在左上角压着状态栏和首屏文案。
      '[data-mobile-nav="fab"]{display:none !important}',
      // 会话头那排图标（侧栏/分支/刷新/…）在手机上贴顶：原生壳顶栏已在状态栏
      // 之下，header 自身再留 6px 上 padding 就是白送一条空隙；再上移 7px 让
      // 图标行更贴近顶栏。属性选择器避开主题哈希类名；前面加 body 提高特异性，
      // 盖过 dsh-mobile-nav 那条同等特异度的 `padding:6px 10px 0 !important`。
      'body [data-mobile-nav="frame"] [data-phase] header{padding:0 10px 0 !important;margin-top:-7px !important}'
    ].join('');

    // 可选依赖的当前状态。默认全是 false：没确认之前不碰别人的 DOM/样式。
    var claudeActive = false;
    var armoryActive = false;
    var pocketActive = false;
    var optionalStyleNodes = null;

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

    // 上次成功读到的数据存一份：开 App / 切页面时先用它渲染，避免每次都空等
    // 4~5 秒的网络往返（供应商 usage 接口就是这个量级）。
    function readCreditsCache() {
      try {
        var raw = window.localStorage.getItem(CREDITS_CACHE_KEY);
        if (!raw) return null;
        var saved = JSON.parse(raw);
        if (!saved || !Array.isArray(saved.groups) || saved.groups.length === 0) return null;
        // 超过一天的数据只当占位，不当作准确值（界面会照常显示，刷新后覆盖）。
        if (typeof saved.at !== 'number' || Date.now() - saved.at > 86400000) return null;
        return saved;
      } catch (error) { return null; }
    }

    function writeCreditsCache(state) {
      try {
        window.localStorage.setItem(CREDITS_CACHE_KEY, JSON.stringify({
          at: Date.now(),
          groups: state.groups || [],
          totals: state.totals || null,
          failures: state.failures || []
        }));
      } catch (error) { /* 配额满 / 隐私模式：忽略，只是少一次提速 */ }
    }

    var cached = readCreditsCache();
    var store = createStore({
      shown: true,
      anchor: { left: 8, bottom: 64, width: 268 },
      status: cached ? 'ready' : 'idle',
      groups: cached ? cached.groups : [],
      totals: cached ? (cached.totals || { credits: 0, expiringSoon: 0, hasCredits: false }) : { credits: 0, expiringSoon: 0, hasCredits: false },
      updatedAt: cached ? cached.at : null,
      failures: cached && Array.isArray(cached.failures) ? cached.failures.length : 0,
      // 没装的依赖插件（{entry,label}[]）：只提示安装，不计入 failures。
      missingPlugins: [],
      // dsh-opencode-go 三窗口额度：读不到就是 null，整卡不画；不进积分缓存。
      goQuota: null,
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

    // ── 功能开关 ────────────────────────────────────────────────────────────
    // 两个功能都默认开启：老用户没存过这份配置时行为不变。
    function defaultFeatures() {
      return { imageStrip: true, keywordHighlight: true };
    }

    function readFeatures() {
      var defaults = defaultFeatures();
      try {
        var raw = window.localStorage.getItem(FEATURE_KEY);
        if (!raw) return defaults;
        var parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object') return defaults;
        return {
          imageStrip: parsed.imageStrip !== false,
          keywordHighlight: parsed.keywordHighlight !== false
        };
      } catch (error) { return defaults; }
    }

    var features = readFeatures();

    function writeFeatures(next) {
      features = {
        imageStrip: next.imageStrip !== false,
        keywordHighlight: next.keywordHighlight !== false
      };
      try { window.localStorage.setItem(FEATURE_KEY, JSON.stringify(features)); } catch (error) { /* ignore */ }
    }

    function featureOn(name) {
      return features[name] !== false;
    }

    // 位置 = 面板左上角占视口的比例（0–1）。用比例而不是像素，是因为手机
    // 旋转、换机型、改字号都会让 pixel 偏移失效；比例在窄屏上也还能用。
    function readSavedPosition() {
      try {
        var raw = window.localStorage.getItem(POSITION_KEY);
        if (!raw) return null;
        var saved = JSON.parse(raw);
        if (!saved || typeof saved !== 'object') return null;
        var x = Number(saved.x);
        var y = Number(saved.y);
        if (!isFinite(x) || !isFinite(y)) return null;
        return { x: Math.min(1, Math.max(0, x)), y: Math.min(1, Math.max(0, y)) };
      } catch (error) { return null; }
    }

    function writeSavedPosition(x, y) {
      try { window.localStorage.setItem(POSITION_KEY, JSON.stringify({ x: x, y: y })); } catch (error) { /* storage may be unavailable */ }
    }

    function clearSavedPosition() {
      try { window.localStorage.removeItem(POSITION_KEY); } catch (error) { /* storage may be unavailable */ }
    }

    // ── 关键词高亮：配置 ──────────────────────────────────────────────────────
    // 四组关键词，每组一个颜色、一个开关。词表按换行 / 逗号 / 分号 / 顿号切分，
    // 空格留在词里（"限时 免费" 是一个词，不是一个词加一个词）。存在 localStorage，
    // 只影响渲染，不影响任何积分计算。
    var GROUP_COLORS = ['#5686fe', '#009273', '#e08a00', '#9e56fe'];
    var MAX_WORDS_PER_GROUP = 40;
    var MAX_WORD_LENGTH = 40;

    function defaultKeywordGroups() {
      var groups = [];
      for (var index = 0; index < GROUP_COLORS.length; index += 1) groups.push({ on: true, words: '' });
      return groups;
    }

    function defaultKeywordConfig() {
      return { groups: defaultKeywordGroups() };
    }

    /** 把任意来源（本机缓存 / Host）的配置收成固定四组的形状。 */
    function normalizeKeywordGroups(input) {
      var groups = defaultKeywordGroups();
      var list = input && input.groups;
      if (!list || !list.length) return { groups: groups };
      for (var index = 0; index < groups.length && index < list.length; index += 1) {
        var group = list[index];
        if (!group) continue;
        groups[index] = {
          on: group.on === false ? false : true,
          words: typeof group.words === 'string' ? group.words : ''
        };
      }
      return { groups: groups };
    }

    function readKeywordConfig() {
      try {
        var raw = window.localStorage.getItem(KEYWORD_KEY);
        if (!raw) return defaultKeywordConfig();
        return normalizeKeywordGroups(JSON.parse(raw));
      } catch (error) { /* 配置坏了就当没配过，不要让它挡住面板 */ }
      return defaultKeywordConfig();
    }

    // localStorage 按 origin 隔离：桌面 App 与手机（经 dsh-pocket 从局域网/公网地址
    // 进来）是两个 origin，手机那份永远是空的 —— 于是「电脑上配了关键词，手机上
    // 一条都不高亮」。权威副本因此放在 Host（$DSH_HOME/dsh-connect-credits/
    // keywords.json），所有客户端读同一份；localStorage 只当本机缓存与旧配置的
    // 迁移源，Host 路由不可用时退回纯本机模式。
    var keywordPushTimer = null;

    function writeKeywordConfig(config) {
      try { window.localStorage.setItem(KEYWORD_KEY, JSON.stringify(config)); } catch (error) { /* ignore */ }
      // 输入框每敲一下都会走到这里：防抖 400ms 再推，别把 Host 当打字机。
      if (keywordPushTimer !== null) clearTimeout(keywordPushTimer);
      keywordPushTimer = setTimeout(function () {
        keywordPushTimer = null;
        try {
          fetch(KEYWORDS_URL, {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ groups: keywordConfig.groups })
          }).catch(function () { /* 写失败不影响本机高亮，下次改动会重推 */ });
        } catch (error) { /* ignore */ }
      }, 400);
    }

    function adoptKeywordConfig(groups) {
      keywordConfig = normalizeKeywordGroups({ groups: groups });
      try { window.localStorage.setItem(KEYWORD_KEY, JSON.stringify(keywordConfig)); } catch (error) { /* ignore */ }
      applyKeywordHighlight();
    }

    /** 启动时问一次 Host：有配置就以它为准，没有就把本机旧配置推上去。 */
    function loadKeywordConfig() {
      var hadLocal = hasKeywords();
      var request;
      try {
        request = fetch(KEYWORDS_URL, { cache: 'no-store' });
      } catch (error) { return; }
      request
        .then(function (response) {
          if (response.status === 404) return null;
          if (!response.ok) throw new Error('HTTP ' + response.status);
          return response.json();
        })
        .then(function (payload) {
          var serverGroups = payload && payload.groups;
          if (serverGroups && serverGroups.length) {
            var next = normalizeKeywordGroups(payload);
            if (JSON.stringify(next) !== JSON.stringify(keywordConfig)) adoptKeywordConfig(serverGroups);
            return;
          }
          if (hadLocal) writeKeywordConfig(keywordConfig);
        })
        .catch(function () { /* 老版本宿主没有这个路由：继续用本机配置 */ });
    }

    function splitWords(text) {
      var parts = String(text === undefined || text === null ? '' : text).split(/[\n,，;；、]+/);
      var words = [];
      var seen = {};
      for (var index = 0; index < parts.length; index += 1) {
        var word = parts[index].trim();
        if (word === '' || word.length > MAX_WORD_LENGTH) continue;
        var key = word.toLowerCase();
        if (seen[key]) continue;
        seen[key] = true;
        words.push(word);
        if (words.length >= MAX_WORDS_PER_GROUP) break;
      }
      return words;
    }

    var keywordConfig = readKeywordConfig();

    function keywordRules() {
      var rules = [];
      for (var index = 0; index < keywordConfig.groups.length; index += 1) {
        var group = keywordConfig.groups[index];
        if (!group || !group.on) continue;
        var words = splitWords(group.words);
        for (var cursor = 0; cursor < words.length; cursor += 1) {
          rules.push({ word: words[cursor], group: index + 1 });
        }
      }
      return rules;
    }

    function hasKeywords() {
      for (var index = 0; index < keywordConfig.groups.length; index += 1) {
        var group = keywordConfig.groups[index];
        if (group && group.on && splitWords(group.words).length > 0) return true;
      }
      return false;
    }

    // 命中任意关键词就把整条模型名整体上色：只在名字节点上打 data-dcc-kw
    // 属性，由 CSS 负责着色。不拆文本节点，所以不会吃掉品牌图标，也不
    // 需要在每次刷新后把碎片 normalize 回去。
    function groupOfName(text, rules) {
      if (!text) return 0;
      var lower = text.toLowerCase();
      var best = 0;
      for (var index = 0; index < rules.length; index += 1) {
        var needle = rules[index].word.toLowerCase();
        if (!needle || lower.indexOf(needle) < 0) continue;
        // 同一条名字命中多组时组号小的优先（用户按组排过优先级）：
        // "deepseek V4.1-Flash" 同时命中 V4.1 和 flash，应算第 1 组，
        // 不能被更长的 flash 抢到第 3 组去。
        if (best === 0 || rules[index].group < best) best = rules[index].group;
      }
      return best;
    }

    // ── 两套主题的统一行遍历 ──────────────────────────────────────────────
    // claude-style：标识写在行元素上，行/名字/分组头都是它的专属类。
    // 默认主题：标识写在行内名字节点 data-provider-id/data-model-id 上，
    //   DOM 是 button[role=menuitemradio] > span.optionCopy > span[data-*]。
    // 这里统一成 {root, line, name, provider, model, insert}，让下面三处 hack
    //   共用同一套逻辑；两套 DOM 都不在就什么都不做。
    function modelRows() {
      var out = [];
      var claude = document.querySelectorAll('[data-dsh-claude-provider][data-dsh-claude-model]');
      var index;
      for (index = 0; index < claude.length; index += 1) {
        var node = claude[index];
        var line = node.querySelector('.dsh-claude-model-line');
        if (!line) continue;
        out.push({
          root: node, line: line,
          name: line.querySelector('.dsh-claude-model-name') || line,
          provider: node.getAttribute('data-dsh-claude-provider'),
          model: node.getAttribute('data-dsh-claude-model'),
          insert: function (chip) { line.appendChild(chip); }
        });
      }
      var native = document.querySelectorAll('[data-provider-id][data-model-id]');
      for (index = 0; index < native.length; index += 1) {
        var name = native[index];
        var row = name.closest('[role="menuitemradio"]');
        if (!row || !name.closest('[data-model-menu]')) continue;
        out.push({
          root: row, line: row, name: name,
          provider: name.getAttribute('data-provider-id'),
          model: name.getAttribute('data-model-id'),
          insert: function (chip) {
            var host = name.parentNode || row;
            if (name.nextSibling) host.insertBefore(chip, name.nextSibling);
            else host.appendChild(chip);
          }
        });
      }
      return out;
    }

    function modelHacksActive() {
      return modelRows().length > 0;
    }

    function applyKeywordHighlight() {
      // 高亮的是模型名节点；两套主题都不在时不碰宿主 DOM。
      if (!modelHacksActive()) return;
      var rows = modelRows();
      // 没配关键词时 rules 为空，循环里会顺手把上一次的着色摘掉。
      var rules = featureOn('keywordHighlight') && hasKeywords() ? keywordRules() : [];
      for (var index = 0; index < rows.length; index += 1) {
        var nameNode = rows[index].name;
        var group = rules.length > 0 ? groupOfName(nameNode.textContent || '', rules) : 0;
        // 不拆 DOM：拆 span 会破坏连接器的标签结构，也会让 display:contents
        // 链上的文字失去盒子。只在外层节点打属性，颜色由 CSS 下发。
        if (group > 0) {
          if (nameNode.getAttribute('data-dcc-kw') !== String(group)) nameNode.setAttribute('data-dcc-kw', String(group));
        } else if (nameNode.hasAttribute('data-dcc-kw')) {
          nameNode.removeAttribute('data-dcc-kw');
        }
      }
    }

    function numberOrNull(value) {
      return typeof value === 'number' && isFinite(value) ? value : null;
    }

    function fmt(value) {
      if (typeof value !== 'number' || !isFinite(value)) return '—';
      var rounded = Math.round(value * 100) / 100;
      // 数字分组随界面语言走（俄语/法语的分隔符不同）；Intl 不认识的语言退回默认。
      try {
        return rounded.toLocaleString(activeLocaleTag(), { maximumFractionDigits: 2 });
      } catch (error) {
        return rounded.toLocaleString(undefined, { maximumFractionDigits: 2 });
      }
    }

    // ── 限流 / 排队 ───────────────────────────────────────────────────────────
    // 三个连接器都把「最近一次可用性探测」放在 pool.accounts[].probe：
    //   { outcome, atMs, retryAtMs?, retrySource?, modelId?, queue?, message? }
    // outcome 由各自的 exclusionOf() 判定，只有这几种代表「现在用不了」；
    // 其余（ok / unavailable / failed / 证书类）不是限流，这里不画。
    var LIMIT_KINDS = {
      'rate-limited': { labelKey: 'limit.rateLimited', tone: 'warn' },
      'model-busy': { labelKey: 'limit.modelBusy', tone: 'warn' },
      queued: { labelKey: 'limit.queued', tone: 'info' },
      'out-of-credit': { labelKey: 'limit.outOfCredit', tone: 'info' }
    };

    // 结论对象在取数时就固化了文案：换语言后由 locale 订阅触发一次 refresh 重算。
    function limitKindLabel(kind) {
      return kind && kind.labelKey ? t(kind.labelKey) : t('limit.rateLimited');
    }

    // 剩余时间压成一个能塞进 11px 行的短标签：25m / 2h13 / 3d。
    // 收起态一行只有 228px，还挤着两枚徽标和两个数：倒计时只给到「大约多久」，
    // 16h20 → 16h。精确到分钟的意义在 title 里（完整时间）。
    function roughCountdown(ms) {
      if (!(ms > 0)) return '';
      var minutes = Math.ceil(ms / 60000);
      if (minutes < 60) return minutes + 'm';
      var hours = Math.round(minutes / 60);
      if (hours < 24) return hours + 'h';
      return Math.round(hours / 24) + 'd';
    }

    function countdown(ms) {
      if (!(ms > 0)) return '';
      var minutes = Math.ceil(ms / 60000);
      if (minutes < 60) return minutes + 'm';
      var hours = Math.floor(minutes / 60);
      var rest = minutes % 60;
      if (hours < 24) return rest === 0 ? hours + 'h' : hours + 'h' + rest;
      return Math.ceil(hours / 24) + 'd';
    }

    // 重置时刻写成本地时钟；跨天的补上日期，免得「20:41」被读成今天。
    function untilText(untilMs, nowMs) {
      var at = new Date(untilMs);
      var now = new Date(nowMs);
      var clock = String(at.getHours()).padStart(2, '0') + ':' + String(at.getMinutes()).padStart(2, '0');
      if (at.getFullYear() === now.getFullYear() && at.getMonth() === now.getMonth() && at.getDate() === now.getDate()) return clock;
      return (at.getMonth() + 1) + '-' + at.getDate() + ' ' + clock;
    }

    // ── dsh-opencode-go 三窗口额度 ──────────────────────────────────────────
    // 官方远程 opencodeGoUsage.read() 给 rolling / weekly / monthly 的已用百分比。
    // 它和积分是两套口径：不进 totals，也不写进积分缓存；读不到就整卡不画。
    var GO_QUOTA_WINDOWS = [
      { key: 'rolling', labelKey: 'window.rolling' },
      { key: 'weekly', labelKey: 'window.weekly' },
      { key: 'monthly', labelKey: 'window.monthly' }
    ];

    function goResetText(resetMs, nowMs) {
      var left = resetMs - nowMs;
      if (!(left > 0)) return t('goReset.now');
      var minutes = Math.ceil(left / 60000);
      if (minutes < 60) return t('goReset.in', { countdown: minutes + 'm' });
      var hours = Math.floor(minutes / 60);
      var rest = minutes % 60;
      if (hours < 24) return t('goReset.in', { countdown: rest === 0 ? hours + 'h' : hours + 'h' + rest });
      return t('goReset.in', { countdown: Math.ceil(hours / 24) + 'd' });
    }

    function normalizeGoQuota(input, nowMs) {
      if (!input || typeof input !== 'object') return null;
      var windows = [];
      for (var index = 0; index < GO_QUOTA_WINDOWS.length; index += 1) {
        var def = GO_QUOTA_WINDOWS[index];
        var row = input[def.key];
        if (!row || typeof row !== 'object') return null;
        if (typeof row.percent !== 'number' || !isFinite(row.percent)) return null;
        if (typeof row.resetsAt !== 'string') return null;
        var resetMs = Date.parse(row.resetsAt);
        if (!isFinite(resetMs)) return null;
        var percent = Math.min(100, Math.max(0, row.percent));
        var level = row.status === 'rate-limited' || percent >= 100 ? 'limited'
          : percent >= 80 ? 'high' : 'ok';
        windows.push({
          key: def.key,
          label: t(def.labelKey),
          percent: percent,
          level: level,
          resetText: goResetText(resetMs, nowMs)
        });
      }
      return { windows: windows, monthlyHigh: windows[2].level !== 'ok', at: nowMs };
    }

    function goQuotaFromResult(result, nowMs) {
      if (!result || result.ok === false || !result.value) return null;
      return normalizeGoQuota(result.value, nowMs);
    }

    async function readGoQuota() {
      // remote.opencodeGoUsage.read() 经代理层发出的 method 与网关 descriptor 不匹配，
      // 宿主网关恒回 bad-request，面板一直没有三圆环。这里按已验证的 wire 格式直调：
      // POST /api/opencodeGoUsage/read，method 必须是 opencodeGoUsage/read（斜杠），
      // payload 只放一个 args 字段。同源 fetch 自带会话 cookie。
      var controller = typeof AbortController === 'function' ? new AbortController() : null;
      var timer = controller ? setTimeout(function () { controller.abort(); }, FETCH_TIMEOUT_MS) : null;
      try {
        var resp = await fetch('/api/opencodeGoUsage/read', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            type: 'client-request',
            rpcId: 'dcc-goquota-' + Date.now(),
            method: 'opencodeGoUsage/read',
            payload: { args: {} }
          }),
          signal: controller ? controller.signal : undefined
        });
        if (!resp.ok) return null;
        var env = await resp.json();
        if (!env || !env.result || env.result.ok !== true) return null;
        return goQuotaFromResult({ value: env.result.value }, Date.now());
      } catch (error) {
        return null;
      } finally {
        if (timer) clearTimeout(timer);
      }
    }

    // 一个账号当前的限流结论；冷却已过或压根没限流就返回 null。
    // 限流（rate-limited / model-busy / queued）是免费额度用得太多才有的结论：
    // Trae 国内版全是按次计费的付费模型，压根不会因为「用太频繁」被限流，
    // 拿它的账号去算「未限流 / 限流」只是空会诊。所以只有**有免费模型**的渠道
    // 才参与限流统计；账号级的硬结论（配额耗尽、凭据被拒）不受这条限制，
    // 那种情况连付费模型也调不动。
    var ACCOUNT_LEVEL_LIMITS = { 'out-of-credit': true, 'credential-rejected': true, 'account-restricted': true };

    function sourceHasFreeModel(block) {
      var models = block && block.models ? block.models : [];
      for (var index = 0; index < models.length; index += 1) {
        // readModels 把 upstream 的 creditMultiplier 归一成 rate：0 就是免费模型。
        var rate = models[index] ? models[index].rate : null;
        if (typeof rate === 'number' && rate === 0) return true;
      }
      return false;
    }

    function countLimitFor(account, capable) {
      if (!account || !account.limit) return false;
      if (capable) return true;
      return ACCOUNT_LEVEL_LIMITS[account.limit.kind] === true;
    }

    function limitOfAccount(account, nowMs) {
      var probe = account && account.probe && typeof account.probe === 'object' ? account.probe : null;
      var outcome = probe && typeof probe.outcome === 'string' ? probe.outcome : null;
      var kind = outcome && LIMIT_KINDS[outcome] ? LIMIT_KINDS[outcome] : null;
      var exclusive = typeof account.excludedBy === 'string' ? account.excludedBy : null;
      // excludedBy 是池子自己的结论：probe 字段被裁剪时它仍说明「这个账号现在不能用」。
      if (!kind && exclusive && LIMIT_KINDS[exclusive]) kind = LIMIT_KINDS[exclusive];
      if (!kind) return null;
      var until = probe ? numberOrNull(probe.retryAtMs) : null;
      // 冷却过了就不再画：连接器下一次探测会自己把 outcome 翻成 ok。
      if (until !== null && until <= nowMs) return null;
      var queue = probe && probe.queue && typeof probe.queue === 'object' ? probe.queue : null;
      var queueCount = queue ? numberOrNull(queue.queueCount) : null;
      var modelId = probe && typeof probe.modelId === 'string' ? probe.modelId : null;
      var message = probe && typeof probe.message === 'string' ? probe.message : '';
      // 上游的 message 是一整段 JSON 信封，标题里只要那句人话。
      var human = '';
      var msgMatch = /"msg"\s*:\s*"([^"]+)"/.exec(message);
      if (msgMatch) human = msgMatch[1];
      else if (message !== '' && message.indexOf('{') !== 0) human = message;
      var limitLabel = limitKindLabel(kind);
      var lines = [limitLabel + (modelId ? ' · ' + t('limit.model', { model: modelId }) : '')];
      if (until !== null) lines.push(t('limit.resetAt', { time: untilText(until, nowMs), countdown: countdown(until - nowMs) }));
      if (queueCount !== null && queueCount > 0) lines.push(t('limit.queue', { n: queueCount }));
      if (human) lines.push(human);
      return {
        kind: outcome || exclusive,
        label: limitLabel,
        tone: kind.tone,
        atMs: probe ? numberOrNull(probe.atMs) : null,
        untilMs: until,
        short: limitLabel + (until !== null ? ' ' + countdown(until - nowMs) : ''),
        title: lines.join('\n')
      };
    }

    function readAccounts(source, data) {
      var accounts = [];
      var pool = data && data.pool && Array.isArray(data.pool.accounts) ? data.pool.accounts : [];
      for (var index = 0; index < pool.length; index += 1) {
        var account = pool[index];
        if (!account || typeof account !== 'object') continue;
        var name = typeof account.accountName === 'string' && account.accountName !== ''
          ? account.accountName
          : (typeof account.accountId === 'string' && account.accountId !== '' ? account.accountId : t('panel.unnamedAccount'));
        accounts.push({
          name: name,
          // 账号 id 只用于和 /account-credits 的行配对：账号名可能为空、
          // 也可能两个账号重名，id 才是稳的。不参与任何展示。
          id: typeof account.accountId === 'string' && account.accountId !== ''
            ? account.accountId
            : (typeof account.id === 'string' && account.id !== '' ? account.id : null),
          credits: numberOrNull(account.credits),
          expiringSoon: numberOrNull(account.expiringSoon),
          current: account.current === true,
          regionCode: source.regionCode,
          // 限流结论来自 probe；member===false 的账号不参与服务，模型级
          // 判定（见 buildModelLimits）会跳过它们。
          member: account.member !== false,
          limit: limitOfAccount(account, Date.now()),
          probeModelId: account.probe && typeof account.probe.modelId === 'string' ? account.probe.modelId : null
        });
      }
      // 少数区域只投影当前账号（没有 pool）：退回到顶层 credits。
      if (accounts.length === 0) {
        var credits = data && data.credits && typeof data.credits === 'object' ? data.credits : null;
        var total = credits ? numberOrNull(credits.total) : null;
        if (total !== null) {
          accounts.push({
            name: typeof data.accountName === 'string' && data.accountName !== '' ? data.accountName : t('panel.currentAccount'),
            id: typeof data.accountId === 'string' && data.accountId !== '' ? data.accountId : null,
            credits: total,
            expiringSoon: numberOrNull(credits.expiringSoon),
            current: true,
            regionCode: source.regionCode,
            member: true,
            limit: null,
            probeModelId: null
          });
        }
      }
      return accounts;
    }

    // ── 模型列表里的促销标签 ──────────────────────────────────────────────────
    // 三个连接器都在自己的 `/usage` 里发布了模型目录，倍率已经由它们拼进
    // `name`（` · x0.00`），促销则以结构化字段给出：
    //   workbuddy → models[].promos[]（badge / hover / schedule / discount / priority）
    //   qoder     → models[].promotion（badge.zh|en / description / window / timeZone）
    //   trae      → 两者都没有，只有 id/name/contextWindow
    // 这里只负责把它们换算成一颗胶囊，不改写主题自己的任何节点。

    function readModels(data) {
      var models = data && Array.isArray(data.models) ? data.models : [];
      var out = [];
      for (var index = 0; index < models.length; index += 1) {
        var raw = models[index];
        if (!raw || typeof raw !== 'object') continue;
        // qoder 的模型主键是 `key`，workbuddy / trae 是 `id`。
        var id = typeof raw.id === 'string' ? raw.id : (typeof raw.key === 'string' ? raw.key : '');
        if (id === '') continue;
        out.push({
          id: id,
          rate: numberOrNull(raw.creditMultiplier),
          promos: Array.isArray(raw.promos) ? raw.promos : null,
          promotion: raw.promotion && typeof raw.promotion === 'object' ? raw.promotion : null,
          activityDiscount: raw.activityDiscount && typeof raw.activityDiscount === 'object' ? raw.activityDiscount : null
        });
      }
      return out;
    }

    function minutesOfClock(value) {
      if (typeof value !== 'string') return null;
      var match = /^(\d{1,2}):(\d{2})$/.exec(value.trim());
      if (!match) return null;
      var hour = Number(match[1]);
      var minute = Number(match[2]);
      if (!isFinite(hour) || !isFinite(minute) || hour > 23 || minute > 59) return null;
      return hour * 60 + minute;
    }

    // 按时区取「当天第几分钟」。读不懂的时区返回 null（判不了就不画），
    // 绝不退回浏览器时区——那会让一个跨零点窗口在别的时区错位几小时。
    function zonedMinutes(nowMs, timeZone) {
      try {
        var parts = new Intl.DateTimeFormat('en-US', {
          timeZone: timeZone || 'Asia/Shanghai',
          hour: '2-digit',
          minute: '2-digit',
          hourCycle: 'h23'
        }).formatToParts(new Date(nowMs));
        var hour = 0;
        var minute = 0;
        for (var index = 0; index < parts.length; index += 1) {
          if (parts[index].type === 'hour') hour = Number(parts[index].value);
          else if (parts[index].type === 'minute') minute = Number(parts[index].value);
        }
        if (!isFinite(hour) || !isFinite(minute)) return null;
        return hour * 60 + minute;
      } catch (error) { return null; }
    }

    function withinDailyWindows(windows, nowMinutes) {
      for (var index = 0; index < windows.length; index += 1) {
        var start = minutesOfClock(windows[index] && windows[index].start);
        var end = minutesOfClock(windows[index] && windows[index].end);
        if (start === null || end === null) continue;
        if (start === end) return true;
        if (end > start) {
          if (nowMinutes >= start && nowMinutes < end) return true;
        } else if (nowMinutes >= start || nowMinutes < end) return true;
      }
      return false;
    }

    // 促销自身的有效期（validFrom / validUntil），validUntil 是开区间。
    function promoWithinAbsoluteWindow(promo, nowMs) {
      var schedule = promo.schedule;
      if (!schedule) return true;
      if (typeof schedule.validFrom === 'number' && nowMs < schedule.validFrom) return false;
      if (typeof schedule.validUntil === 'number' && nowMs >= schedule.validUntil) return false;
      return true;
    }

    // 促销的每日时段；没有时段就是全时段，「时段发过但读不懂」一律视为未生效。
    function promoWithinDailyWindow(promo, nowMs) {
      var schedule = promo.schedule;
      if (!schedule) return true;
      if (schedule.dailyUnusable === true) return false;
      if (!Array.isArray(schedule.daily) || schedule.daily.length === 0) return true;
      var nowMinutes = zonedMinutes(nowMs, schedule.timezone);
      if (nowMinutes === null) return false;
      return withinDailyWindows(schedule.daily, nowMinutes);
    }

    function promoActiveAt(promo, nowMs) {
      return promoWithinAbsoluteWindow(promo, nowMs) && promoWithinDailyWindow(promo, nowMs);
    }

    function promoPriorityOrder(a, b) {
      var diff = (b.priority || 0) - (a.priority || 0);
      if (diff !== 0) return diff;
      if (a.source === b.source) return 0;
      return a.source === 'promotion' ? -1 : 1;
    }

    // 取当前应当挂出来的那条促销：先找「确实在跑」的，再回落到不声张
    // activeOnly 的常驻类（Pro Only / 订阅优先这种没有时段的规则）。
    function selectPromoBadge(promos, nowMs) {
      if (!Array.isArray(promos) || promos.length === 0) return null;
      var sorted = promos.slice().sort(promoPriorityOrder);
      var index;
      for (index = 0; index < sorted.length; index += 1) {
        var promo = sorted[index];
        if (!promo || typeof promo !== 'object') continue;
        if (promo.schedule !== undefined && promoActiveAt(promo, nowMs)) return promo;
      }
      for (index = 0; index < sorted.length; index += 1) {
        var fallback = sorted[index];
        if (!fallback || typeof fallback !== 'object') continue;
        var badge = fallback.badge;
        if (badge && badge.display === 'activeOnly') continue;
        if (fallback.schedule && fallback.schedule.dailyUnusable === true) continue;
        if (promoWithinAbsoluteWindow(fallback, nowMs)) return fallback;
      }
      return null;
    }

    function promoBadgeColor(promo) {
      var color = promo && promo.badge && typeof promo.badge.color === 'string' ? promo.badge.color : null;
      return color && /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(color) ? color : null;
    }

    // 上游给的是品牌色，这里换算成我们能用的两个色调档：暖色偏提醒、冷色偏信息。
    function promoBadgeTone(promo) {
      var color = promoBadgeColor(promo);
      if (!color) return null;
      var hex = color.replace('#', '');
      if (hex.length === 3) hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
      if (hex.length !== 6) return null;
      var r = parseInt(hex.slice(0, 2), 16);
      var g = parseInt(hex.slice(2, 4), 16);
      var b = parseInt(hex.slice(4, 6), 16);
      if (!isFinite(r) || !isFinite(g) || !isFinite(b)) return null;
      if (g > r + 24 && g > b + 24) return null;
      if (b > r + 24 && b > g + 8) return 'info';
      if (r > b + 24) return 'warm';
      return null;
    }

    function badgeText(badge, language) {
      if (!badge || typeof badge !== 'object') return null;
      var primary = language === 'en' ? badge.labelEn || badge.en : badge.label || badge.zh;
      var secondary = language === 'en' ? badge.zh || badge.label : badge.en || badge.labelEn;
      var text = primary || secondary;
      return typeof text === 'string' && text !== '' ? text : null;
    }

    function promoHoverText(promo, language) {
      var hover = promo.hover;
      if (!hover || typeof hover !== 'object') return '';
      var text = language === 'en' ? hover.textEn || hover.textZh : hover.textZh || hover.textEn;
      return typeof text === 'string' ? text : '';
    }

    function qoderPromoTag(promo, nowMs) {
      if (promo.windowUnreadable === true) return null;
      var text = badgeText(promo.badge, dataLanguage());
      if (!text) return null;
      var window = promo.window && typeof promo.window === 'object' ? promo.window : null;
      if (!window) return promo.active === true ? { text: text, tone: null, color: null, title: qoderPromoHover(promo) } : null;
      var start = numberOrNull(window.startMinute);
      var end = numberOrNull(window.endMinute);
      if (start === null) start = minutesOfClock(window.start);
      if (end === null) end = minutesOfClock(window.end);
      if (start === null || end === null) return null;
      if (start !== end) {
        var nowMinutes = zonedMinutes(nowMs, promo.timeZone || 'Asia/Shanghai');
        if (nowMinutes === null) return null;
        var inside = start < end
          ? nowMinutes >= start && nowMinutes < end
          : nowMinutes >= start || nowMinutes < end;
        if (!inside) return null;
      }
      return { text: text, tone: null, color: null, title: qoderPromoHover(promo) };
    }

    function qoderPromoHover(promo) {
      var parts = [];
      // 连接器只给中/英两版文案：中文界面用中文，其余语言统一退到英文。
      var description = promo.description && typeof promo.description === 'object'
        ? (dataLanguage() === 'en' ? promo.description.en || promo.description.zh : promo.description.zh || promo.description.en)
        : promo.description;
      if (typeof description === 'string' && description !== '') parts.push(description);
      var window = promo.window;
      if (window && window.start && window.end) {
        parts.push(window.start + '–' + window.end + (promo.timeZone ? ' (' + promo.timeZone + ')' : ''));
      }
      return parts.join(' · ');
    }

    // ── Trae 的活动折扣 ───────────────────────────────────────────────────────
    // trae 的促销既不在 promos 也不在 promotion，而是 `activityDiscount`：
    //   current = 当前生效的档（discountType 非 none 才算在跑）
    //   offPeak = 闲时档（windows 里按周几 + 分钟判窗）
    //   member  = 会员价，只有比当前档更便宜才值得说
    // 复刻它自己 `selectTraePromoBadge` 的判定顺序：先看 current，再看闲时窗口。
    var WEEKDAY_INDEX = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 };

    function zonedClock(nowMs, timeZone) {
      try {
        var parts = new Intl.DateTimeFormat('en-US', {
          timeZone: timeZone || 'Asia/Shanghai',
          weekday: 'short',
          hour: '2-digit',
          minute: '2-digit',
          hourCycle: 'h23'
        }).formatToParts(new Date(nowMs));
        var weekday = 0;
        var hour = -1;
        var minute = -1;
        for (var index = 0; index < parts.length; index += 1) {
          if (parts[index].type === 'weekday') weekday = WEEKDAY_INDEX[parts[index].value] || 0;
          else if (parts[index].type === 'hour') hour = Number(parts[index].value);
          else if (parts[index].type === 'minute') minute = Number(parts[index].value);
        }
        if (weekday === 0 || hour < 0 || minute < 0) return null;
        if (!isFinite(hour) || !isFinite(minute)) return null;
        return { weekday: weekday, minutes: (hour % 24) * 60 + minute };
      } catch (error) { return null; }
    }

    function traeDiscountOf(price) {
      if (!price || typeof price !== 'object') return null;
      if (typeof price.discountPercent === 'number' && isFinite(price.discountPercent)) return price.discountPercent;
      var before = numberOrNull(price.beforeRate);
      var rate = numberOrNull(price.rate);
      if (before === null || rate === null) return null;
      if (before <= 0 || rate >= before) return null;
      return Math.round((rate / before) * 100);
    }

    function traeKindOf(discount) {
      var key = typeof discount.subKey === 'string' ? discount.subKey : '';
      if (key.indexOf('off_peak') >= 0) return 'offPeak';
      if (key.indexOf('subsidy') >= 0) return 'subsidy';
      if (key.indexOf('limited') >= 0) return 'limited';
      var type = discount.current && typeof discount.current.discountType === 'string' ? discount.current.discountType : '';
      if (type.indexOf('off') >= 0) return 'offPeak';
      if (type.indexOf('limited') >= 0) return 'limited';
      return 'subsidy';
    }

    function traeRunningWindow(discount, nowMs) {
      var offPeak = discount.offPeak;
      if (!offPeak || !Array.isArray(offPeak.windows) || offPeak.windows.length === 0) return null;
      var zone = offPeak.timeZone || 'Asia/Shanghai';
      var clock = zonedClock(nowMs, zone);
      if (!clock && zone !== 'Asia/Shanghai') clock = zonedClock(nowMs, 'Asia/Shanghai');
      if (!clock) return null;
      for (var index = 0; index < offPeak.windows.length; index += 1) {
        var window = offPeak.windows[index];
        if (!window) continue;
        var days = Array.isArray(window.weekdays) ? window.weekdays : [];
        if (days.indexOf(clock.weekday) < 0) continue;
        var start = numberOrNull(window.startMinute);
        var end = numberOrNull(window.endMinute);
        if (start === null || end === null) continue;
        if (clock.minutes >= start && clock.minutes < end) return window;
      }
      return null;
    }

    // 折扣百分比 → 中文「折」：50 → 5，25 → 2.5。
    function traeZhe(percent) {
      var zhe = Math.round(percent * 10) / 100;
      return Number.isInteger(zhe) ? String(zhe) : zhe.toFixed(1);
    }

    function traePromoTag(discount, nowMs) {
      if (!discount) return null;
      var current = discount.current;
      if (current) {
        var type = typeof current.discountType === 'string' ? current.discountType : 'none';
        var before = numberOrNull(current.beforeRate);
        var rate = numberOrNull(current.rate);
        var running = type !== 'none' && (before === null || rate === null || rate < before);
        if (running) {
          var percent = traeDiscountOf(current);
          if (percent !== null) return traeTagOf(traeKindOf(discount), percent);
        }
      }
      var window = traeRunningWindow(discount, nowMs);
      if (window) {
        var offPeak = discount.offPeak;
        var offPercent = offPeak ? traeDiscountOf(offPeak) : null;
        if (offPercent !== null) return traeTagOf('offPeak', offPercent, window);
      }
      return null;
    }

    function traeTagOf(kind, percent, window) {
      // 中文按「折」表达，其它语言按百分比；模板里的折/% 由词典自己带。
      var value = activeLocale() === 'zh' ? traeZhe(percent) : String(percent);
      var text = kind === 'limited' ? t('tag.limitedDiscount', { value: value })
        : (kind === 'offPeak' ? t('tag.offPeakDiscount', { value: value }) : t('tag.discount', { value: value }));
      var parts = [text];
      if (window && typeof window.startMinute === 'number' && typeof window.endMinute === 'number') {
        parts.push(clockText(window.startMinute) + '–' + clockText(window.endMinute));
      }
      return {
        text: text,
        tone: kind === 'offPeak' ? 'info' : 'warm',
        color: null,
        title: parts.length > 1
          ? t('tag.discountTitleWindow', { value: value, window: parts[1] })
          : t('tag.discountTitle', { value: value })
      };
    }

    function clockText(minutes) {
      var hour = Math.floor(minutes / 60);
      var minute = minutes % 60;
      return (hour < 10 ? '0' : '') + hour + ':' + (minute < 10 ? '0' : '') + minute;
    }

    // 一颗模型行胶囊：文案 + 色调 + 悬停说明。
    function modelTagOf(model, nowMs) {
      var promo = selectPromoBadge(model.promos, nowMs);
      if (promo) {
        var text = badgeText(promo.badge, dataLanguage());
        if (text) {
          return {
            text: text,
            tone: promoBadgeColor(promo) ? null : promoBadgeTone(promo),
            color: promoBadgeColor(promo),
            title: promoHoverText(promo, dataLanguage())
          };
        }
      }
      if (model.promotion) {
        var qoderTag = qoderPromoTag(model.promotion, nowMs);
        if (qoderTag) return qoderTag;
      }
      if (model.activityDiscount) {
        var traeTag = traePromoTag(model.activityDiscount, nowMs);
        if (traeTag) return traeTag;
      }
      // 倍率就是 0、又没有任何促销说明的模型，直接标成免费。
      if (model.rate === 0) return { text: t('tag.free'), tone: 'info', color: null, title: t('tag.freeTitle') };
      return null;
    }

    // `/usage` 只回「已启用」的少数模型，而模型选择器里列的是完整目录。
    // 完整目录走连接器自己的 `models/refresh`（POST，loopback 校验；只列模型，
    // 不消耗额度 —— 消耗额度的是 `models/test`）。拿它补全 trae 组的标签。
    var TRAE_CATALOG_URL = '/plugins/dsh-connect-trae/models/refresh?region=cn';
    // 这个接口会去上游拉目录，别跟着 2 分钟的积分轮询跑：缓存半小时，
    // 手动点刷新时才真正重取。
    var TRAE_CATALOG_TTL_MS = 30 * 60000;
    var traeCatalogCache = null;

    async function readTraeCatalog(force) {
      var nowMs = Date.now();
      if (!force && traeCatalogCache && nowMs - traeCatalogCache.at < TRAE_CATALOG_TTL_MS) {
        return traeCatalogCache.models;
      }
      var controller = typeof AbortController === 'function' ? new AbortController() : null;
      var timer = controller ? setTimeout(function () { controller.abort(); }, FETCH_TIMEOUT_MS) : null;
      try {
        var response = await fetch(TRAE_CATALOG_URL, {
          method: 'POST',
          credentials: 'same-origin',
          signal: controller ? controller.signal : undefined
        });
        if (!response || !response.ok) return traeCatalogCache ? traeCatalogCache.models : [];
        var data = await response.json();
        var models = readModels(data);
        if (models.length > 0) traeCatalogCache = { at: Date.now(), models: models };
        return models;
      } catch (error) {
        return traeCatalogCache ? traeCatalogCache.models : [];
      } finally {
        if (timer) clearTimeout(timer);
      }
    }

    // 模型级别的限流，只有「这台模型现在真的用不了」才画标记 —— 每一行都挂
    // 一颗橙胶囊会把真正的问题淹掉。两条来源：
    //   1. probe.modelId：所有探测过这台模型的账号都在限流 → 整体不可用；
    //   2. workbuddy 的 busyLevels[modelId]：上游按模型报的拥堵档位。
    // 渠道级兜底结论的有效期：超过这个时长的 probe 不再用来给整组模型盖戳。
    var SOURCE_WIDE_TTL_MS = 30 * 60 * 1000;
    var BUSY_LEVELS = {
      congested: { labelKey: 'limit.busyCongested', weight: 3 },
      unavailable: { labelKey: 'limit.busyUnavailable', weight: 3 },
      busy: { labelKey: 'limit.busyBusy', weight: 2 }
    };

    function buildModelLimits(results, nowMs) {
      var out = {};
      for (var index = 0; index < results.length; index += 1) {
        var source = SOURCES[index];
        var result = results[index];
        if (!source || !source.provider || !result || !result.ok) continue;
        var models = result.models || [];
        var busy = result.busyLevels && typeof result.busyLevels === 'object' ? result.busyLevels : {};
        // 渠道级兜底：探测结论没带 modelId（例如 trae 国际版整账号 SOLO 配额耗尽），
        // 但会员账号已经一个不剩 —— 那就不是某台模型的事，这个渠道的模型全都起不来。
        // 反过来只要有一个账号报了具体 modelId，就说明是模型级的，别一竿子打翻。
        var members = [];
        var unattributed = 0;
        for (var memberIndex = 0; memberIndex < result.accounts.length; memberIndex += 1) {
          var memberAccount = result.accounts[memberIndex];
          if (memberAccount.member === false) continue;
          members.push(memberAccount);
          if (memberAccount.limit && !memberAccount.probeModelId) unattributed += 1;
        }
        var sourceWide = null;
        // 这条兜底只认「刚刚测过」的结论：probe 可能停在几个小时前的失败上，
        // 拿它给整组模型盖戳会把已经恢复的渠道一直画成不可用。
        var freshAt = nowMs - SOURCE_WIDE_TTL_MS;
        if (members.length > 0 && unattributed === members.length) {
          var wideLabel = members[0].limit ? members[0].limit.label : null;
          var wideSoonest = null;
          for (var wideIndex = 0; wideIndex < members.length; wideIndex += 1) {
            var wideLimit = members[wideIndex].limit;
            if (!wideLimit) { wideLabel = null; break; }
            if (wideLimit.atMs === null || wideLimit.atMs < freshAt) { wideLabel = null; break; }
            if (wideLimit.untilMs !== null && (wideSoonest === null || wideLimit.untilMs < wideSoonest)) wideSoonest = wideLimit.untilMs;
          }
          if (wideLabel) {
            sourceWide = {
              label: wideLabel,
              short: wideLabel + (wideSoonest !== null ? ' ' + countdown(wideSoonest - nowMs) : ''),
              tone: members[0].limit.tone || 'warn',
              title: wideSoonest !== null
                ? t('limit.sourceWideUntil', { n: members.length, time: untilText(wideSoonest, nowMs) })
                : t('limit.sourceWide', { n: members.length })
            };
          }
        }
        for (var modelIndex = 0; modelIndex < models.length; modelIndex += 1) {
          var model = models[modelIndex];
          var key = source.provider + '\u0000' + model.id;
          // 按模型聚合探测结论：这台模型下「被试过」与「被试出来不能用」的账号数。
          var tested = 0;
          var limited = 0;
          var soonest = null;
          var label = null;
          for (var accountIndex = 0; accountIndex < result.accounts.length; accountIndex += 1) {
            var account = result.accounts[accountIndex];
            if (account.probeModelId !== model.id) continue;
            if (account.member === false) continue;
            tested += 1;
            if (!account.limit) continue;
            limited += 1;
            if (label === null) label = account.limit.label;
            if (account.limit.untilMs !== null && (soonest === null || account.limit.untilMs < soonest)) soonest = account.limit.untilMs;
          }
          if (tested > 0 && limited === tested) {
            out[key] = {
              label: label || t('limit.rateLimited'),
              short: (label || t('limit.rateLimited')) + (soonest !== null ? ' ' + countdown(soonest - nowMs) : ''),
              tone: 'warn',
              title: tested === 1
                ? (soonest !== null ? t('limit.modelOneUntil', { time: untilText(soonest, nowMs) }) : t('limit.modelOne'))
                : (soonest !== null
                  ? t('limit.modelManyUntil', { n: tested, time: untilText(soonest, nowMs) })
                  : t('limit.modelMany', { n: tested }))
            };
            continue;
          }
          if (sourceWide) {
            out[key] = sourceWide;
            continue;
          }
          var level = typeof busy[model.id] === 'string' ? busy[model.id] : null;
          var levelInfo = level && BUSY_LEVELS[level] ? BUSY_LEVELS[level] : null;
          if (levelInfo) {
            out[key] = {
              label: t(levelInfo.labelKey),
              short: t(levelInfo.labelKey),
              tone: levelInfo.weight >= 3 ? 'warn' : 'info',
              title: t('limit.busyTitle', { level: t(levelInfo.labelKey) })
            };
          }
        }
      }
      return out;
    }

    function buildModelTags(results, extras) {
      var tags = {};
      var nowMs = Date.now();
      var lists = [];
      for (var index = 0; index < results.length; index += 1) {
        var source = SOURCES[index];
        var result = results[index];
        if (!source || !source.provider || !result || !result.ok || !result.models) continue;
        lists.push({ provider: source.provider, models: result.models });
      }
      for (var extraIndex = 0; extras && extraIndex < extras.length; extraIndex += 1) {
        var extra = extras[extraIndex];
        if (!extra || !extra.provider || !Array.isArray(extra.models) || extra.models.length === 0) continue;
        lists.push({ provider: extra.provider, models: extra.models });
      }
      for (var listIndex = 0; listIndex < lists.length; listIndex += 1) {
        var provider = lists[listIndex].provider;
        var models = lists[listIndex].models;
        for (var modelIndex = 0; modelIndex < models.length; modelIndex += 1) {
          var model = models[modelIndex];
          var tag = modelTagOf(model, nowMs);
          if (tag) tags[provider + '\u0000' + model.id] = tag;
        }
      }
      return tags;
    }

    // 连接器会把倍率拼进模型名（` · x0.00`）。`更多模型` 子面板里绝大多数
    // 分组来自我们没读 usage 的 provider（SiliconFlow / zai-org / moonshotai…），
    // 那些行在 modelTags 里查不到；倍率是 0 的一律按免费标出来。
    function freeTagFromName(line, explicitName) {
      var nameNode = explicitName || line.querySelector('.dsh-claude-model-name');
      var text = nameNode ? nameNode.textContent || '' : '';
      var match = /·\s*x\s*(\d+(?:\.\d+)?)/.exec(text);
      if (!match) return null;
      var rate = Number(match[1]);
      if (!isFinite(rate) || rate !== 0) return null;
      return { text: t('tag.free'), tone: 'info', color: null, title: t('tag.freeTitle') };
    }

    // 主题的行元素带 data-dsh-claude-provider / data-dsh-claude-model（由主题补丁
    // 写入）。往 `.dsh-claude-model-line` 末尾追一颗胶囊；胶囊用 dcc-* 类名，
    // 主题的 sweep() 只清理它自己认识的选择器，因此不会把我们这棵节点删掉。
    var modelTags = null;
    // 模型级限流徽标（provider + model → {label, short, tone, title}）。
    // 和促销胶囊分开两份数据：促销是「便宜」，限流是「现在用不了」，两者的
    // 更新节奏和取舍都不同，混在一个 map 里会互相覆盖。
    var modelLimits = null;
    var applyingTags = false;

    // 同一行里可能有两颗胶囊（促销 + 限流），按类名各自维护，互不干扰。
    function syncChip(line, cls, tag, place) {
      var existing = line.querySelector('.' + cls);
      if (!tag) {
        if (existing && existing.parentNode) existing.parentNode.removeChild(existing);
        return;
      }
      if (existing) {
        if (existing.getAttribute('data-tag') === tag.text) {
          existing.title = tag.title || '';
          return;
        }
        if (existing.parentNode) existing.parentNode.removeChild(existing);
      }
      var chip = document.createElement('span');
      chip.className = cls;
      chip.setAttribute('data-tag', tag.text);
      if (tag.tone) chip.setAttribute('data-tone', tag.tone);
      if (tag.color) chip.style.setProperty('--dcc-mtag-color', tag.color);
      if (tag.title) chip.title = tag.title;
      chip.textContent = tag.text;
      if (place) place(chip);
      else line.appendChild(chip);
    }

    function applyModelTags() {
      // 促销/限流胶囊挂在模型行上；两套主题都没有时不生效。
      if (!modelHacksActive()) return;
      if (applyingTags) return;
      if (!modelTags && !modelLimits) return;
      applyingTags = true;
      try {
        var rows = modelRows();
        for (var index = 0; index < rows.length; index += 1) {
          var row = rows[index];
          var key = row.provider + '\u0000' + row.model;
          var tag = (modelTags && modelTags[key]) || freeTagFromName(row.line, row.name);
          syncChip(row.line, 'dcc-mtag', tag, row.insert);
          var limit = modelLimits ? modelLimits[key] : null;
          // 限流胶囊只有「真的用不了」才有，数量远少于促销，排在它后面。
          syncChip(row.line, 'dcc-ltag', limit ? {
            text: limit.short || limit.label,
            tone: limit.tone || 'warn',
            title: limit.title
          } : null, row.insert);
        }
      } finally {
        applyingTags = false;
      }
    }

    // ── 模型列表服务商分组头的积分 ────────────────────────────────────────────
    // 主题的模型选择器按 provider 分组，分组头是「名称 + 分割线」。这里把该
    // provider 下的积分余额贴到分割线右侧，切模型时不用再去开积分面板。
    //
    // provider id 与积分的对应关系：
    //   workbuddy / workbuddy-global / trae / trae-global / qoder / qoder-global
    //     → SOURCES 里同 provider 的账号池（国内/国际是两个独立池）
    //   其它 id（lobsterai / loomy / raccoon / minimax / zcode …）
    //     → our-free-model 的 `ofm:<渠道>` 分组，provider id 就是渠道 id
    // 没有积分来源的（deepseek-account / siliconflow / our-free-model /
    // dsh-opencode-go / dsh-opencode-free）不进 map，弹层自然不画。
    function poolTotal(block) {
      var accounts = block && block.accounts ? block.accounts : [];
      var credits = 0;
      var expiringSoon = 0;
      var known = 0;
      for (var index = 0; index < accounts.length; index += 1) {
        var account = accounts[index];
        var value = numberOrNull(account.credits);
        if (value !== null) {
          credits += value;
          known += 1;
        }
        var expiring = numberOrNull(account.expiringSoon);
        if (expiring !== null) expiringSoon += expiring;
      }
      return { credits: credits, expiringSoon: expiringSoon, accounts: accounts, known: known };
    }

    // 连接器只在对账路径上带账号级余额，池子的读数隔一段时间就被拿掉（留 null）。
    // 这时合计会变成 0 —— 那是「没读到」，不是「用完了」，宁可不画。
    function creditsKnown(total) {
      return total.accounts.length > 0 && total.known === total.accounts.length;
    }

    // 多账号时数字是合计数，title 里把每个账号摊开：面板收起态只给一个数，
    // 这里再给一次明细，免得「合计 5,558」和状态栏「当前账号 2,007」对不上。
    function providerCreditTitle(label, total) {
      var list = total.accounts || [];
      var title = label + (list.length > 0 ? ' · ' + t('tooltip.providerAccounts', { n: list.length }) : '');
      title += '\n' + t('tooltip.credits', { value: fmt(total.credits) });
      if (list.length > 1) {
        var parts = [];
        for (var index = 0; index < list.length && index < 4; index += 1) {
          var account = list[index] || {};
          parts.push((account.current ? '✓ ' : '') + (account.name || t('panel.unnamedAccount')) + ' ' + fmt(account.credits));
        }
        if (list.length > 4) parts.push('…');
        title += '\n' + parts.join(' · ');
      }
      if (total.expiringSoon > 0) title += '\n' + t('tooltip.expiringAmong', { value: fmt(total.expiringSoon) });
      return title;
    }

    function providerCredits(state) {
      var out = {};
      var groups = state && state.groups ? state.groups : [];
      var byKey = {};
      var index;
      for (index = 0; index < groups.length; index += 1) {
        var group = groups[index];
        if (!group || !group.key) continue;
        byKey[group.key] = group;
      }
      // 直连渠道：一个 provider 对应一个区域的账号池。
      for (index = 0; index < SOURCES.length; index += 1) {
        var source = SOURCES[index];
        var pool = byKey[source.channel];
        if (!pool || !pool.blocks) continue;
        for (var blockIndex = 0; blockIndex < pool.blocks.length; blockIndex += 1) {
          var block = pool.blocks[blockIndex];
          if (!block || !block.ok || block.regionCode !== source.regionCode) continue;
          var total = poolTotal(block);
          if (!creditsKnown(total)) continue;
          out[source.provider] = {
            credits: total.credits,
            expiringSoon: total.expiringSoon,
            accounts: total.accounts.length,
            title: providerCreditTitle(source.channelLabel + ' ' + regionText(source.regionCode), total)
          };
        }
      }
      // 豆包：单账号 /quota 看板，可用额度就是积分数。和直连渠道同口径。
      for (index = 0; index < groups.length; index += 1) {
        var doubaoGroup = groups[index];
        if (!doubaoGroup || doubaoGroup.key !== 'doubao' || !doubaoGroup.doubao) continue;
        var doubaoTotal = { credits: 0, expiringSoon: 0, accounts: [], known: 0 };
        var doubaoOk = false;
        for (var doubaoBlockIndex = 0; doubaoBlockIndex < (doubaoGroup.blocks || []).length; doubaoBlockIndex += 1) {
          var doubaoBlock = doubaoGroup.blocks[doubaoBlockIndex];
          if (!doubaoBlock || !doubaoBlock.ok) continue;
          doubaoOk = true;
          var doubaoPart = poolTotal(doubaoBlock);
          doubaoTotal.credits += doubaoPart.credits;
          doubaoTotal.expiringSoon += doubaoPart.expiringSoon;
          doubaoTotal.known += doubaoPart.known;
          doubaoTotal.accounts = doubaoTotal.accounts.concat(doubaoPart.accounts);
        }
        if (!doubaoOk || !creditsKnown(doubaoTotal)) continue;
        out.doubao = {
          credits: doubaoTotal.credits,
          expiringSoon: doubaoTotal.expiringSoon,
          accounts: doubaoTotal.accounts.length,
          title: providerCreditTitle(doubaoGroup.label || t('channel.doubao'), doubaoTotal)
        };
      }
      // 单账号连接器（千问办公每个站点一个分组、MiniMax Code 一个分组）：
      // provider id 直接来自插件自己的状态响应，模型分组头按它挂徽标。
      // 读不到积分就整组不画，绝不画假 0。
      for (index = 0; index < groups.length; index += 1) {
        var qw = groups[index];
        if (!qw || !(qw.qwenwork || qw.minimaxCode) || !qw.provider) continue;
        var qwTotal = { credits: 0, expiringSoon: 0, accounts: [], known: 0 };
        var qwOk = false;
        for (var qwBlockIndex = 0; qwBlockIndex < (qw.blocks || []).length; qwBlockIndex += 1) {
          var qwBlock = qw.blocks[qwBlockIndex];
          if (!qwBlock || !qwBlock.ok) continue;
          qwOk = true;
          var qwPart = poolTotal(qwBlock);
          qwTotal.credits += qwPart.credits;
          qwTotal.expiringSoon += qwPart.expiringSoon;
          qwTotal.known += qwPart.known;
          qwTotal.accounts = qwTotal.accounts.concat(qwPart.accounts);
        }
        if (!qwOk || !creditsKnown(qwTotal)) continue;
        out[qw.provider] = {
          credits: qwTotal.credits,
          expiringSoon: qwTotal.expiringSoon,
          accounts: qwTotal.accounts.length,
          title: providerCreditTitle(qw.label || qw.provider, qwTotal)
        };
      }
      // our-free-model 的渠道：分组 key 是 `ofm:<渠道>`，渠道 id 就是 provider id。
      // 直连渠道已经给过数的 id 不覆盖（同一个 id 时以直连账号池为准）。
      for (index = 0; index < groups.length; index += 1) {
        var ofm = groups[index];
        if (!ofm || !ofm.key || ofm.key.indexOf('ofm:') !== 0) continue;
        var id = ofm.key.slice(4);
        if (!id || out[id]) continue;
        var ofmTotal = { credits: 0, expiringSoon: 0, accounts: [], known: 0 };
        var ok = false;
        for (var ofmBlockIndex = 0; ofmBlockIndex < (ofm.blocks || []).length; ofmBlockIndex += 1) {
          var ofmBlock = ofm.blocks[ofmBlockIndex];
          if (!ofmBlock || !ofmBlock.ok) continue;
          ok = true;
          var part = poolTotal(ofmBlock);
          ofmTotal.credits += part.credits;
          ofmTotal.expiringSoon += part.expiringSoon;
          ofmTotal.known += part.known;
          ofmTotal.accounts = ofmTotal.accounts.concat(part.accounts);
        }
        if (!ok || !creditsKnown(ofmTotal)) continue;
        out[id] = {
          credits: ofmTotal.credits,
          expiringSoon: ofmTotal.expiringSoon,
          accounts: ofmTotal.accounts.length,
          title: providerCreditTitle(ofm.label || id, ofmTotal)
        };
      }
      return out;
    }

    var applyingProviderCredits = false;

    // 弹层每次打开/搜索都整块重建，不能只画一次；按 provider + 数值做幂等更新，
    // 这样每帧重扫也只是改文本，不会来回插删节点。
    function applyProviderCredits(state) {
      // 分组头的积分徽标挂在模型选择器里；两套主题都没有就不画。
      if (!modelHacksActive()) return;
      if (applyingProviderCredits) return;
      var credits = providerCredits(state || store.get());
      applyingProviderCredits = true;
      try {
        // claude 主题：分组头是 section.rule，provider 从组内首行反查。
        var sections = document.querySelectorAll('.dsh-claude-model-group-section');
        var index;
        for (index = 0; index < sections.length; index += 1) {
          paintGroupCredits(sections[index], sections[index].querySelector('.dsh-claude-model-rule'),
            function (section) { return section.querySelector('.dsh-claude-model-rule-name') },
            function (section) {
              var row = section.querySelector('[data-dsh-claude-provider]');
              return row ? row.getAttribute('data-dsh-claude-provider') : '';
            }, credits);
        }
        // 默认主题：分组头是 section[data-menu-group] > [data-menu-group-heading]，
        // heading 只有显示名，provider 同样从组内首个 [data-provider-id] 反查。
        var nativeGroups = document.querySelectorAll('[data-model-menu] section[data-menu-group]');
        for (index = 0; index < nativeGroups.length; index += 1) {
          paintGroupCredits(nativeGroups[index], nativeGroups[index].querySelector('[data-menu-group-heading]'),
            function () { return true },
            function (section) {
              var row = section.querySelector('[data-provider-id]');
              return row ? row.getAttribute('data-provider-id') : '';
            }, credits);
        }
      } finally {
        applyingProviderCredits = false;
      }
    }

    function paintGroupCredits(section, rule, hasTitle, providerOf, credits) {
      if (!rule) return;
      // 没有标题的分组不画：只剩一条分割线配个数字，读者不知道是哪家。
      if (!hasTitle(section)) {
        var orphan = rule.querySelector('.dcc-gcredits');
        if (orphan && orphan.parentNode) orphan.parentNode.removeChild(orphan);
        return;
      }
      var provider = providerOf(section);
      var info = provider ? credits[provider] : null;
      var chip = rule.querySelector('.dcc-gcredits');
      if (!info) {
        if (chip && chip.parentNode) chip.parentNode.removeChild(chip);
        return;
      }
      var text = fmt(info.credits);
      if (chip && chip.getAttribute('data-provider') === provider && chip.getAttribute('data-value') === text) {
        chip.title = info.title;
        return;
      }
      if (chip && chip.parentNode) chip.parentNode.removeChild(chip);
      chip = document.createElement('span');
      chip.className = 'dcc-gcredits';
      chip.setAttribute('data-provider', provider);
      chip.setAttribute('data-value', text);
      if (!(info.credits > 0)) chip.setAttribute('data-zero', 'true');
      chip.title = info.title;
      var unit = document.createElement('span');
      unit.textContent = t('panel.credits');
      var value = document.createElement('b');
      value.textContent = text;
      chip.appendChild(unit);
      chip.appendChild(value);
      rule.appendChild(chip);
    }

    // `/usage` 只在快照新鲜时带账号级余额：workbuddy 把这个读数挪到了
    // `/account-credits`（那个路由会真的去上游逐个账号读一次），快照过期后
    // `/usage` 里的 credits 就是 null —— 面板会显示「——」，分组合计会变成 0。
    // 这里只在「读到 null」时补一次，并把结果压 10 分钟（与快照的有效期同长），
    // 不因为一次轮询把上游账号读满。手动刷新（面板右上角按钮）传 force=true，
    // 连这一层也一起绕过：插件里换了账号后，旧账号的余额不能再顶 10 分钟。
    var ACCOUNT_CREDITS_TTL_MS = 10 * 60 * 1000;
    var accountCreditsReads = {};

    // 这一路是**唯一**同时给出「积分」和「临期积分」的地方：
    // workbuddy 的 `/usage` 里 `pool.accounts[]` 连 `expiringSoon` 都不带
    // （上游只在池子对账的那次实测里算这一项，池子没启用时整块都没有），
    // 所以以前只补 credits、面板的「临期」列永远是「—」。
    // 索引同时按 id 和账号名建：id 是稳的（账号名可能为空、也可能两个账号
    // 重名），但老版本连接器的行里可能没有 id，只能靠名字配。
    function accountCreditsOf(payload) {
      var rows = Array.isArray(payload)
        ? payload
        : (payload && Array.isArray(payload.accounts) ? payload.accounts : []);
      var byId = {};
      var byName = {};
      for (var index = 0; index < rows.length; index += 1) {
        var row = rows[index] || {};
        var name = typeof row.accountName === 'string' && row.accountName !== ''
          ? row.accountName
          : (typeof row.id === 'string' ? row.id : '');
        // workbuddy / qoder 叫 credits，trae 叫 generalAvailable。
        var credits = numberOrNull(row.credits);
        if (credits === null) credits = numberOrNull(row.generalAvailable);
        // 临期字段各渠道叫法不同，和 expiringOf() 保持同一套候选。
        var expiringSoon = numberOrNull(row.expiringSoon);
        if (expiringSoon === null) expiringSoon = numberOrNull(row.expiring);
        if (expiringSoon === null) expiringSoon = numberOrNull(row.expiringBalance);
        if (credits === null && expiringSoon === null) continue;
        var entry = { credits: credits, expiringSoon: expiringSoon };
        if (name !== '') byName[name] = entry;
        if (typeof row.id === 'string' && row.id !== '') byId[row.id] = entry;
      }
      return { byId: byId, byName: byName };
    }

    async function readAccountCredits(source, force) {
      var key = source.entry + '|' + source.region;
      var cached = accountCreditsReads[key];
      if (!force && cached && Date.now() - cached.at < ACCOUNT_CREDITS_TTL_MS) return cached.index;
      var controller = typeof AbortController === 'function' ? new AbortController() : null;
      var timer = controller ? setTimeout(function () { controller.abort(); }, FETCH_TIMEOUT_MS) : null;
      try {
        var response = await fetch(
          '/plugins/' + source.entry + '/account-credits?region=' + encodeURIComponent(source.region),
          { headers: { accept: 'application/json' }, signal: controller ? controller.signal : undefined }
        );
        // 404 = 老版本连接器没有这条路由。这不是错误，只是「这一路没有」，
        // 上层会退到顶层 credits 兜底；别把它当成读失败反复重试。
        if (!response.ok) return cached ? cached.index : null;
        var payload = await response.json();
        var index = accountCreditsOf(payload);
        accountCreditsReads[key] = { at: Date.now(), index: index };
        return index;
      } catch (error) {
        return cached ? cached.index : null;
      } finally {
        if (timer) clearTimeout(timer);
      }
    }

    async function fillKnownCredits(source, accounts, force, data, fastOnly) {
      var missing = false;
      var index;
      for (index = 0; index < accounts.length; index += 1) {
        // 缺哪个补哪个：`/usage` 有时只丢 credits，有时两者一起丢
        // （workbuddy 池子未启用时两个字段都不在），只判 credits 会漏掉临期。
        if (accounts[index].credits === null || accounts[index].expiringSoon === null) { missing = true; break; }
      }
      if (!missing) return accounts;
      var index2 = fastOnly ? null : await readAccountCredits(source, force);
      var byId = index2 ? index2.byId : {};
      var byName = index2 ? index2.byName : {};
      for (index = 0; index < accounts.length; index += 1) {
        var account = accounts[index];
        var row = (account.id && byId[account.id]) || byName[account.name];
        if (!row) continue;
        if (account.credits === null && typeof row.credits === 'number') account.credits = row.credits;
        if (account.expiringSoon === null && typeof row.expiringSoon === 'number') account.expiringSoon = row.expiringSoon;
      }
      // 兜底：/account-credits 读不到（老连接器没有这条路由，或这一路失败）时，
      // 顶层的 `credits` 是**当前选用账号**的账单答案，只有它一个账号能对上。
      // 老版本连接器的池子行只给当前账号带余额，走的就是这条。
      var topCredits = data && data.credits && typeof data.credits === 'object' ? data.credits : null;
      if (topCredits) {
        var topExpiring = numberOrNull(topCredits.expiringSoon);
        var topTotal = numberOrNull(topCredits.total);
        var currentId = typeof data.accountId === 'string' && data.accountId !== '' ? data.accountId : null;
        for (index = 0; index < accounts.length; index += 1) {
          var target = accounts[index];
          // 认「当前账号」只认 id：没有 id 时不能按顺序猜，猜错就是把 A 的
          // 临期挂到 B 头上，比不显示更糟。
          if (!currentId || target.id !== currentId) continue;
          if (target.expiringSoon === null && topExpiring !== null) target.expiringSoon = topExpiring;
          if (target.credits === null && topTotal !== null) target.credits = topTotal;
        }
      }
      return accounts;
    }

    async function readSource(source, force, fastOnly) {
      // 走连接器的 detail=fast 首屏文档：只读本机已缓存的账号/积分，实测 4–17ms。
      // 完整 /usage 冷读上游要 10–20s，会撞上 FETCH_TIMEOUT_MS=10s，把这一路画成
      // 「读取超时」；同一路由缓存热了又快得起来，就是面板一会儿失败一会儿成功。
      // 缺的 credits/expiringSoon 仍由 fillKnownCredits() 走 /account-credits 补齐。
      var url = '/plugins/' + source.entry + '/usage?region=' + encodeURIComponent(source.region) + '&detail=fast';
      var controller = typeof AbortController === 'function' ? new AbortController() : null;
      var timer = controller ? setTimeout(function () { controller.abort(); }, FETCH_TIMEOUT_MS) : null;
      try {
        var response = await fetch(url, {
          headers: { accept: 'application/json' },
          signal: controller ? controller.signal : undefined
        });
        if (!response.ok) {
          // 404 = 插件没装：外层据此跳过这一路数据，面板只提示安装；
          // 400 = 这一区域无效（例如 trae global），照旧静默隐藏。
          return {
            ok: false,
            missing: response.status === 404 || response.status === 400,
            missingPlugin: response.status === 404,
            reason: t('reason.http', { status: response.status })
          };
        }
        var data = await response.json();
        if (data && typeof data === 'object' && typeof data.error === 'string') {
          return { ok: false, missing: true, reason: data.error };
        }
        var accounts = readAccounts(source, data);
        await fillKnownCredits(source, accounts, force, data, fastOnly);
        return {
          ok: true,
          accounts: accounts,
          models: readModels(data),
          // workbuddy 独有：上游按模型报的拥堵档位（idle/normal/busy/congested/unavailable）。
          busyLevels: data && data.busyLevels && typeof data.busyLevels === 'object' ? data.busyLevels : null
        };
      } catch (error) {
        var timeout = error && error.name === 'AbortError';
        return { ok: false, missing: false, reason: timeout ? t('reason.timeout') : t('reason.unreadable') };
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
        // code 用于内部判断「渠道包没装」，不拿译文做字符串匹配。
        return { ok: false, code: 'no-connection', reason: t('reason.noConnection') };
      }
      var controller = typeof AbortController === 'function' ? new AbortController() : null;
      // 部分宿主不响应 abort，仍须在本地结束等待并释放刷新锁。
      var timer;
      var deadline = new Promise(function (resolve) {
        timer = setTimeout(function () {
          resolve({ ok: false, error: { message: t('reason.timeout') } });
          if (controller) controller.abort();
        }, timeoutMs || 25000);
      });
      try {
        var result = await Promise.race([deadline, connection.rpc.call(
          '/api',
          'channel-pack',
          { method: method, payload: payload || {} },
          controller ? controller.signal : undefined
        )]);
        if (result && result.ok === false) {
          var code = result.error && (result.error.code || result.error.message);
          return { ok: false, reason: code ? String(code) : t('reason.rejected') };
        }
        return { ok: true, value: result && result.value !== undefined ? result.value : null };
      } catch (error) {
        var aborted = error && error.name === 'AbortError';
        return { ok: false, reason: aborted ? t('reason.timeout') : t('reason.readFailed') };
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

    // 「即将过期」的判定窗口：7 天。渠道各自的口径可能更短，但这里只做兜底汇总，
    // 用一个宽松窗口避免把 5 天后就作废的积分漏掉。
    var EXPIRING_WINDOW_MS = 7 * 24 * 60 * 60 * 1000;

    // ofm 的 balance 是 {total, packages[], expiredTotal}，不是数字：直接
    // numberOrNull() 会得到 null，面板上就全成了 0。老版本可能返回纯数字，一并兼容。
    function ofmBalanceTotal(balance) {
      if (balance === null || balance === undefined) return null;
      var direct = numberOrNull(balance);
      if (direct !== null) return direct;
      if (typeof balance === 'object') {
        var total = numberOrNull(balance.total);
        if (total !== null) return total;
        var packages = Array.isArray(balance.packages) ? balance.packages : [];
        var sum = 0;
        var seen = false;
        for (var index = 0; index < packages.length; index += 1) {
          var remaining = numberOrNull(packages[index] && packages[index].remaining);
          if (remaining === null) continue;
          sum += remaining;
          seen = true;
        }
        return seen ? sum : null;
      }
      return null;
    }

    // 即将过期：优先用逐账号字段；ofm 只给 packages，就按「带过期时间且仍有效」的
    // 剩余量求和。没有过期时间的永久积分不计入。
    function ofmExpiring(balance) {
      if (balance === null || typeof balance !== 'object') return null;
      var direct = expiringOf(balance);
      if (direct !== null) return direct;
      var packages = Array.isArray(balance.packages) ? balance.packages : [];
      var sum = 0;
      var seen = false;
      for (var index = 0; index < packages.length; index += 1) {
        var pack = packages[index] || {};
        if (pack.active === false) continue;
        var when = pack.expiredTime || pack.expiresAt || pack.expireTime;
        if (!when) continue;
        var ms = Date.parse(String(when).replace(' ', 'T'));
        if (isNaN(ms)) continue;
        var left = ms - Date.now();
        if (left <= 0 || left > EXPIRING_WINDOW_MS) continue;
        var remaining = numberOrNull(pack.remaining);
        if (remaining === null || remaining <= 0) continue;
        sum += remaining;
        seen = true;
      }
      return seen ? sum : null;
    }

    async function readFreeModel() {
      var ids = [];
      for (var index = 0; index < OFM_CHANNELS.length; index += 1) ids.push(OFM_CHANNELS[index].id);
      var statuses = await channelRpc('provider.status', { providers: ids }, 8000);
      if (!statuses.ok) {
        // 没有连接服务 / 没有 channel-pack RPC = 渠道包没装，给安装提示而不是报错。
        var missing = statuses.code === 'no-connection'
          || /not a function|unknown method|not found|no such method/i.test(statuses.reason || '');
        return { ok: false, reason: statuses.reason, groups: [], missingPlugin: missing };
      }
      var table = statuses.value && statuses.value.statuses ? statuses.value.statuses : null;
      if (!table) return { ok: false, reason: t('reason.channelStatus'), groups: [] };
      var groups = [];
      // 并发读各渠道余额：串行会让总时长 = 各渠道之和（实测 trae AI 一条就 5.7s，
      // 6 条串行足够让面板在首屏后干等十几秒）。这里一次性发出去，总时长≈最慢那条。
      var pendingChannels = [];
      for (var scanIndex = 0; scanIndex < OFM_CHANNELS.length; scanIndex += 1) {
        var scanChannel = OFM_CHANNELS[scanIndex];
        var scanState = table[scanChannel.id];
        var scanTotal = scanState && scanState.accounts && typeof scanState.accounts.total === 'number' ? scanState.accounts.total : 0;
        if (scanTotal === 0) continue;
        pendingChannels.push(scanChannel);
      }
      var balanceList = await Promise.all(pendingChannels.map(function (each) {
        return channelRpc('credits.balances', { provider: each.id }, 10000);
      }));
      for (var channelIndex = 0; channelIndex < pendingChannels.length; channelIndex += 1) {
        var channel = pendingChannels[channelIndex];
        var balances = balanceList[channelIndex] || { ok: false, reason: t('reason.balanceTimeout') };
        var block;
        if (!balances.ok) {
          block = { ok: false, reason: balances.reason || t('reason.balanceFailed'), accounts: [] };
        } else {
          var list = balances.value && Array.isArray(balances.value.accounts) ? balances.value.accounts : [];
          var accounts = [];
          for (var rowIndex = 0; rowIndex < list.length; rowIndex += 1) {
            var row = list[rowIndex] || {};
            accounts.push({
              name: String(row.nickname || row.accountId || t('panel.unnamedAccount')),
              credits: ofmBalanceTotal(row.balance),
              expiringSoon: ofmExpiring(row.balance),
              current: false,
              regionCode: ''
            });
          }
          block = accounts.length > 0
            ? { ok: true, regionCode: '', accounts: accounts }
            : { ok: false, reason: t('reason.noAccount'), accounts: [] };
        }
        groups.push({ key: 'ofm:' + channel.id, label: ofmChannelName(channel), tag: ofmOrgName(channel), blocks: [block], freeModel: true });
      }
      var counts = {};
      for (var countIndex = 0; countIndex < OFM_CHANNELS.length; countIndex += 1) {
        var countChannel = OFM_CHANNELS[countIndex];
        var countState = table[countChannel.id];
        counts[countChannel.id] = countState && countState.accounts ? countState.accounts.total : 'missing';
      }
      return { ok: true, groups: groups, counts: counts };
    }

    // ── 千问办公连接器 ────────────────────────────────────────────────────────
    // dsh-qwenwork-connect 的两个站点各有自己的账号与积分，宿主把官方网关的
    // 余额算好后放在 GET /plugins/dsh-qwenwork-connect/status?site=cn|intl 里。
    // 这里只读这个状态路由，把每个站点归一化成一个 group（provider id 取插件
    // 暴露的值，模型分组头才能挂上积分徽标），缺插件时静默隐藏。
    function qwenWorkAccountName(data) {
      var name = data && (data.nickname || data.account);
      if (typeof name === 'string' && name.trim() !== '') return name.trim();
      return t('panel.currentAccount');
    }

    async function readQwenWorkSite(site) {
      var failure = function (reason, missing) {
        return {
          key: 'qwenwork:' + site.site,
          label: t(site.labelKey),
          qwenwork: true,
          missingPlugin: missing === true,
          blocks: [{ ok: false, reason: reason, accounts: [] }]
        };
      };
      var controller = typeof AbortController === 'function' ? new AbortController() : null;
      var timer = controller ? setTimeout(function () { controller.abort(); }, FETCH_TIMEOUT_MS) : null;
      try {
        var response = await fetch(QWENWORK_STATUS_URL + '?site=' + encodeURIComponent(site.site), {
          headers: { accept: 'application/json' },
          signal: controller ? controller.signal : undefined
        });
        // 404 = 插件没装或该站点被禁用：只提示安装，不当成积分读取失败。
        if (response.status === 404) {
          return failure(t('reason.qwenworkMissing'), true);
        }
        if (!response.ok) return failure(t('reason.http', { status: response.status }));
        var data = await response.json();
        if (!data || typeof data !== 'object') return failure(t('reason.statusUnavailable'));
        if (data.error || data.status === 'signed-out') {
          return failure((data.error && data.error.message) || t('reason.signedOut'));
        }
        // remaining 是剩余积分；degraded 时读数可能过期，但仍然是插件给出的值，
        // 不在这里猜 0 —— 读不到（非数字）才整组不画。
        var credits = numberOrNull(data.remaining);
        if (credits === null) return failure(t('reason.creditsUnavailable'));
        var tip = '';
        if (data.degraded === true) tip = t('reason.stale');
        if (typeof data.tierName === 'string' && data.tierName !== '') {
          tip += (tip ? ' · ' : '') + data.tierName;
        }
        return {
          key: 'qwenwork:' + site.site,
          label: t(site.labelKey),
          tag: typeof data.tierName === 'string' ? data.tierName : '',
          qwenwork: true,
          provider: site.provider,
          blocks: [{
            ok: true,
            regionCode: '',
            accounts: [{
              name: qwenWorkAccountName(data),
              credits: credits,
              expiringSoon: 0,
              current: true,
              regionCode: '',
              member: true,
              limit: null,
              tipExtra: tip,
              probeModelId: null
            }]
          }]
        };
      } catch (error) {
        var timeout = error && error.name === 'AbortError';
        return failure(timeout ? t('reason.timeout') : t('reason.unreadable'));
      } finally {
        if (timer) clearTimeout(timer);
      }
    }

    async function readQwenWork() {
      return Promise.all(QWENWORK_SITES.map(function (site) { return readQwenWorkSite(site); }));
    }

    // ── 豆包连接器 ───────────────────────────────────────────────────────────
    // dsh-connect-doubao 走的是和三个 usage 连接器完全不同的数据面：单账号、
    // 没有区域、额度是「可用额度 + 滚动重置」，由 /quota 直接给出。
    // 这里把它归一化成和 readSource 一样的 group/block/account 结构，让面板、
    // 合计、发布到 window 的数据都复用同一套渲染，不另起炉灶。
    var DOUBAO_QUOTA_URL = '/plugins/dsh-connect-doubao/quota';

    function doubaoProfileName(profile) {
      if (typeof profile !== 'string' || profile === '') return t('panel.currentAccount');
      var parts = profile.split(/[\\/]/);
      var last = parts[parts.length - 1] || '';
      return last.replace(/\s*\(via[^)]*\)/i, '').trim() || t('panel.currentAccount');
    }

    async function readDoubao() {
      var failure = function (reason, missing) {
        return {
          key: 'doubao',
          label: t('channel.doubao'),
          // 插件没装只提示安装，不当成「额度读取失败」。
          missingPlugin: missing === true,
          blocks: [{ ok: false, reason: reason, accounts: [] }]
        };
      };
      var controller = typeof AbortController === 'function' ? new AbortController() : null;
      var timer = controller ? setTimeout(function () { controller.abort(); }, FETCH_TIMEOUT_MS) : null;
      try {
        var response = await fetch(DOUBAO_QUOTA_URL, {
          headers: { accept: 'application/json' },
          signal: controller ? controller.signal : undefined
        });
        if (response.status === 404) {
          return failure(t('reason.doubaoMissing'), true);
        }
        if (!response.ok) return failure(t('reason.http', { status: response.status }));
        var data = await response.json();
        if (!data || data.ok === false || typeof data.available !== 'number') {
          return failure((data && data.error) || t('reason.quotaUnavailable'));
        }
        // 额度窗口的重置时刻（绝对毫秒）：取最近的一个，作为「什么时候又能用」。
        var windows = data.windows || {};
        var resets = [];
        if (windows.package && numberOrNull(windows.package.resetsAt) !== null) resets.push(windows.package.resetsAt);
        var incentive = Array.isArray(windows.incentive) ? windows.incentive : [];
        for (var index = 0; index < incentive.length; index += 1) {
          var resetAt = numberOrNull(incentive[index] && incentive[index].resetsAt);
          if (resetAt !== null) resets.push(resetAt);
        }
        var soonestReset = null;
        for (var resetIndex = 0; resetIndex < resets.length; resetIndex += 1) {
          if (soonestReset === null || resets[resetIndex] < soonestReset) soonestReset = resets[resetIndex];
        }
        var nowMs = Date.now();
        // 重置信息只写进账号行的 tooltip（tipExtra），不挂到 account.limit：
        // limit 会被 buildGroups() 的限流统计累计，豆包不是按次限流的免费模型渠道，
        // 挂上去会让顶部合计凭空多出「1 限流」。
        var tipExtra = '';
        if (data.exhausted === true) {
          tipExtra = t('reason.exhausted');
        }
        if (soonestReset && soonestReset > nowMs) {
          tipExtra += (tipExtra ? ' · ' : '') + t('reason.quotaReset', { time: untilText(soonestReset, nowMs) });
        }
        return {
          key: 'doubao',
          label: t('channel.doubao'),
          tag: typeof data.plan === 'string' ? data.plan : '',
          doubao: true,
          blocks: [{
            ok: true,
            regionCode: '',
            accounts: [{
              name: doubaoProfileName(data.profile),
              credits: data.available,
              expiringSoon: 0,
              current: true,
              regionCode: '',
              member: true,
              limit: null,
              tipExtra: tipExtra,
              probeModelId: null
            }]
          }]
        };
      } catch (error) {
        var timeout = error && error.name === 'AbortError';
        return failure(timeout ? t('reason.timeout') : t('reason.unreadable'));
      } finally {
        if (timer) clearTimeout(timer);
      }
    }

    // ── MiniMax Code 连接器 ───────────────────────────────────────────────────
    // dsh-connect-minimaxcode 自己维护账号余额：/status 里的 credits 就是桌面 App
    // 上那张余额卡片，直接归一化即可：
    //   total          剩余积分（免费 + 购买），作积分列
    //   expiring       3 天内到期积分，作临期列 —— 桌面卡片把它标成「即将过期」
    //   expiringSoon   30 天内到期积分，只进 tooltip
    //   nextExpiryAtMs 最近一批到期时刻，只进 tooltip
    //
    // 临期列不能用 expiringSoon：MiniMax 的积分是每日发放、30 天后到期，账号余额
    // 几乎全部落在 30 天窗口内（实测 15,400 全部命中），拿它当临期会让这一列永远
    // 等于积分列，看着像「全部积分马上作废」。桌面卡片自己也是用 3 天的 expiring
    // 表达「即将过期」，这里跟它保持一致，30 天的口径放 tooltip 里说清楚。
    // 只读这条已暴露的路由：不碰凭据、不记日志、不新增端点。404 = 插件没装；
    // state 不是 ok（未登录 / 凭据过期 / 上游读不到）时整组不画，绝不画假 0。
    var MINIMAX_CODE_STATUS_URL = '/plugins/dsh-connect-minimaxcode/status';

    async function readMiniMaxCode() {
      var failure = function (reason, missing) {
        return {
          key: 'minimaxcode',
          label: t('channel.minimaxCode'),
          // 插件没装只提示安装，不当成「积分读取失败」。
          missingPlugin: missing === true,
          blocks: [{ ok: false, reason: reason, accounts: [] }]
        };
      };
      var controller = typeof AbortController === 'function' ? new AbortController() : null;
      var timer = controller ? setTimeout(function () { controller.abort(); }, FETCH_TIMEOUT_MS) : null;
      try {
        var response = await fetch(MINIMAX_CODE_STATUS_URL, {
          headers: { accept: 'application/json' },
          signal: controller ? controller.signal : undefined
        });
        if (response.status === 404) return failure(t('reason.minimaxCodeMissing'), true);
        // 401 / 403：这条路由只认 loopback（手机经 dsh-pocket 从局域网地址进来时
        // Host 不是 127.0.0.1，插件会拒绝）。那是连接器自己的策略，不是读数坏了，
        // 也不是「插件没装」：静默隐藏这一组，别在面板上挂一条永远修不好的错误。
        if (response.status === 401 || response.status === 403) {
          return { key: 'minimaxcode', label: t('channel.minimaxCode'), blocks: [] };
        }
        if (!response.ok) return failure(t('reason.http', { status: response.status }));
        var data = await response.json();
        if (!data || typeof data !== 'object') return failure(t('reason.statusUnavailable'));
        var credits = data.credits && typeof data.credits === 'object' ? data.credits : null;
        // 没有 credits 文档 = 插件还没读到过余额（未登录 / 上游失败）。
        if (!credits) {
          var authState = typeof data.state === 'string' ? data.state : '';
          return failure(authState === 'expired' ? t('reason.minimaxCodeExpired') : t('reason.signedOut'));
        }
        if (credits.state !== 'ok') {
          var creditState = typeof credits.state === 'string' ? credits.state : '';
          if (creditState === 'signed-out' || creditState === 'expired') return failure(t('reason.signedOut'));
          return failure(t('reason.creditsUnavailable'));
        }
        var total = numberOrNull(credits.total);
        if (total === null) return failure(t('reason.creditsUnavailable'));
        // 临期列用连接器算好的 3 天值（见上面注释）。两个数都没给（账本读不到）
        // 就留 null，让面板画「—」，别拿 0 冒充「没有要到期的积分」。
        var expiringSoon = numberOrNull(credits.expiring);
        if (expiringSoon === null) expiringSoon = numberOrNull(credits.expiringSoon);
        var nowMs = Date.now();
        var tips = [];
        var monthExpiring = numberOrNull(credits.expiringSoon);
        // 30 天口径和临期列不是同一个窗口：只有两者真的不同才补一句，免得同一
        // 个数字在 tooltip 里重复一遍。
        if (monthExpiring !== null && monthExpiring > 0 && monthExpiring !== expiringSoon) {
          tips.push(t('reason.expiryMonth', { value: fmt(monthExpiring) }));
        }
        var nextExpiry = numberOrNull(credits.nextExpiryAtMs);
        if (nextExpiry !== null && nextExpiry > nowMs) {
          tips.push(t('reason.expiryAt', { time: untilText(nextExpiry, nowMs) }));
        }
        var tipExtra = tips.join(' · ');
        var plan = data.plan && typeof data.plan === 'object' ? data.plan : null;
        var tier = plan && plan.active === true && typeof plan.tier === 'string' ? plan.tier : '';
        return {
          key: 'minimaxcode',
          label: t('channel.minimaxCode'),
          tag: tier,
          minimaxCode: true,
          provider: 'minimaxcode',
          blocks: [{
            ok: true,
            regionCode: '',
            accounts: [{
              name: t('panel.currentAccount'),
              credits: total,
              expiringSoon: expiringSoon,
              current: true,
              regionCode: '',
              member: true,
              limit: null,
              tipExtra: tipExtra,
              probeModelId: null
            }]
          }]
        };
      } catch (error) {
        var timeout = error && error.name === 'AbortError';
        return failure(timeout ? t('reason.timeout') : t('reason.unreadable'));
      } finally {
        if (timer) clearTimeout(timer);
      }
    }

    // ── dsh-qoder-connect（masknull 版 Qoder 连接器） ───────────────────────
    // 与上面的 dsh-connect-qoder 并存、互不替代：这是本机实际安装的那一版，
    // 读它自己的只读状态路由 cn=/status、global=/global/status。
    // 返回文档（signed-in 时）：
    //   credits.accounts[] = [{ packageName, remain, size, packageEndTime, ... }]
    //     —— 每个资源包一行，remain 是剩余积分，packageEndTime 是到期时刻；
    //   credits.total —— 占用百分比（0~100），不是积分，绝不当余额画；
    //   credits.unlimited === true —— 个人额度不限量（total=0），remain 可能缺失；
    // signed-out / creditsError = 没登录或上游读不到，整组不画，不画假 0。
    // 临期列按 EXPIRING_WINDOW_MS（7 天）从 packageEndTime 算，与 ofmExpiring 同口径。
    function qoderConnectAccountName(pack) {
      if (!pack || typeof pack !== 'object') return t('panel.currentAccount');
      var titles = pack.packageNameI18n;
      var name = (titles && (titles[activeLocale()] || titles.zh || titles.en)) || pack.packageName;
      return typeof name === 'string' && name.trim() !== '' ? name.trim() : (pack.packageCode || t('panel.currentAccount'));
    }

    function qoderConnectPackExpiring(pack, remain, nowMs) {
      if (remain === null || remain <= 0) return null;
      var when = pack.packageEndTime || pack.expiresAt || pack.expireTime;
      if (!when) return null;
      var left = Date.parse(String(when).replace(' ', 'T')) - nowMs;
      // 上游用 9999 年占位表示「永不到期」，别把它当临期。
      return left > 0 && left <= EXPIRING_WINDOW_MS ? remain : null;
    }

    async function readQoderConnectVariant(variant) {
      var failure = function (reason, missing) {
        return {
          key: 'qoderconnect:' + variant.site,
          label: t(variant.labelKey),
          missingPlugin: missing === true,
          blocks: [{ ok: false, reason: reason, accounts: [] }]
        };
      };
      var controller = typeof AbortController === 'function' ? new AbortController() : null;
      var timer = controller ? setTimeout(function () { controller.abort(); }, FETCH_TIMEOUT_MS) : null;
      try {
        var response = await fetch(variant.path, {
          headers: { accept: 'application/json' },
          signal: controller ? controller.signal : undefined
        });
        // 404 = 插件没装或该变体没启用：只提示安装，不当成积分读取失败。
        if (response.status === 404) return failure(t('reason.qoderConnectMissing'), true);
        // 401 / 403 = 这条状态路由只认 loopback（手机经 dsh-pocket 从局域网进来时
        // Host 不是 127.0.0.1，插件拒绝）。那是连接器自己的策略，静默隐藏这一组。
        if (response.status === 401 || response.status === 403) {
          return { key: 'qoderconnect:' + variant.site, label: t(variant.labelKey), blocks: [] };
        }
        if (!response.ok) return failure(t('reason.http', { status: response.status }));
        var data = await response.json();
        if (!data || typeof data !== 'object') return failure(t('reason.statusUnavailable'));
        if (data.status === 'signed-out' || data.creditsError) {
          return failure(t('reason.signedOut'));
        }
        var credits = data.credits && typeof data.credits === 'object' ? data.credits : null;
        var rows = credits && Array.isArray(credits.accounts) ? credits.accounts : [];
        // 不限量：个人额度无上限，remain 可能缺失，画一行「不限量」而不是 0。
        var unlimited = credits && credits.unlimited === true;
        if (!unlimited && rows.length === 0) return failure(t('reason.creditsUnavailable'));
        var accounts = [];
        var nowMs = Date.now();
        for (var index = 0; index < rows.length; index += 1) {
          var pack = rows[index] || {};
          var remain = numberOrNull(pack.remain);
          if (!unlimited && remain === null) continue;
          accounts.push({
            name: qoderConnectAccountName(pack),
            credits: remain,
            expiringSoon: qoderConnectPackExpiring(pack, remain, nowMs),
            current: accounts.length === 0,
            regionCode: '',
            member: true,
            limit: null,
            tipExtra: unlimited ? t('reason.qoderUnlimited') : '',
            probeModelId: null
          });
        }
        // 不限量但上游没给资源包行：补一行「不限量」，别让整组空着或画 0。
        if (accounts.length === 0 && unlimited) {
          accounts.push({
            name: t('panel.currentAccount'),
            credits: null,
            expiringSoon: null,
            current: true,
            regionCode: '',
            member: true,
            limit: null,
            tipExtra: t('reason.qoderUnlimited'),
            probeModelId: null
          });
        }
        if (accounts.length === 0) return failure(t('reason.creditsUnavailable'));
        return {
          key: 'qoderconnect:' + variant.site,
          label: t(variant.labelKey),
          provider: variant.provider,
          blocks: [{ ok: true, regionCode: '', accounts: accounts }]
        };
      } catch (error) {
        var timeout = error && error.name === 'AbortError';
        return failure(timeout ? t('reason.timeout') : t('reason.unreadable'));
      } finally {
        if (timer) clearTimeout(timer);
      }
    }

    async function readQoderConnect() {
      return Promise.all(QODER_CONNECT_VARIANTS.map(function (variant) { return readQoderConnectVariant(variant); }));
    }

    function buildGroups(results, extraGroups) {
      var groups = [];
      for (var index = 0; index < SOURCES.length; index += 1) {
        var source = SOURCES[index];
        var result = results[index] || { ok: false, missing: false, reason: t('reason.notRead') };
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
            // models 一起带上：收起态要判断这个渠道有没有免费模型（限流只对免费额度成立）。
            group.blocks.push({ regionCode: source.regionCode, ok: true, accounts: result.accounts, models: result.models });
          }
        } else if (!result.missing) {
          group.blocks.push({ regionCode: source.regionCode, ok: false, reason: result.reason || t('reason.readFailed'), accounts: [] });
        }
      }

      if (extraGroups) {
        for (var extraIndex = 0; extraIndex < extraGroups.length; extraIndex += 1) groups.push(extraGroups[extraIndex]);
      }

      var visible = [];
      // limited = 被限流的账号数（展开态按账号逐个说）。
      // limitedAll = 只在「整条渠道都没得用」时累加的账号数（收起态用）：
      // 一个服务下只要还剩一个能用的账号，这条渠道就还能干活，收起态不该报限流。
      var totals = { credits: 0, expiringSoon: 0, hasCredits: false, hasExpiring: false, limited: 0, limitedAll: 0 };
      var failures = 0;
      for (var groupIndex = 0; groupIndex < groups.length; groupIndex += 1) {
        var current = groups[groupIndex];
        if (current.blocks.length === 0) continue;
        current.credits = 0;
        current.expiringSoon = 0;
        current.hasCredits = false;
        // 「临期读到 0」和「临期没读到」是两件事：前者该画 0，后者只能画「—」。
        current.hasExpiring = false;
        current.accountCount = 0;
        current.limited = 0;
        // 会员账号才算「这条渠道还能不能干活」：非会员账号本来就不参与服务，
        // 它没被限流不代表渠道可用。
        current.members = 0;
        current.limitedMembers = 0;
        // 这组里最早解除限流的时间：收起态只显示一个倒计时，取最快的那个账号
        // ——「还要等多久才能用上」比「有几个人在限流」更能指导下一步动作。
        current.limitSoonestMs = null;
        // 这个渠道到底参不参与「能不能用」的结论：没有免费模型又没有被判死的账号
        // 就整条跳过，收起态也不给它挂徽标。
        current.limitTracked = false;
        current.multiRegion = false;
        var okBlocks = 0;
        for (var blockIndex = 0; blockIndex < current.blocks.length; blockIndex += 1) {
          var block = current.blocks[blockIndex];
          if (!block.ok) { failures += 1; continue; }
          okBlocks += 1;
          var capable = sourceHasFreeModel(block);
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
              current.hasExpiring = true;
              totals.hasExpiring = true;
            }
            // 限流是「现在用不了」的状态，和积分多少独立：只数个数。
            // 这个渠道没有免费模型、账号也没被判死时，它整个不参与限流口径
            // —— 否则 Trae 国内版会凭空长出一颗「未限流」。
            current.limitTracked = current.limitTracked === true || capable || countLimitFor(account, capable);
            if (account.member !== false && (capable || countLimitFor(account, capable))) {
              current.members += 1;
              if (account.limit) current.limitedMembers += 1;
            }
            if (account.limit) {
              current.limited += 1;
              totals.limited += 1;
              var untilMs = account.limit.untilMs;
              if (typeof untilMs === 'number' && (current.limitSoonestMs === null || untilMs < current.limitSoonestMs)) {
                current.limitSoonestMs = untilMs;
              }
            }
          }
        }
        current.multiRegion = okBlocks > 1;
        current.fullyLimited = current.members > 0 && current.limitedMembers >= current.members;
        if (current.fullyLimited) totals.limitedAll += current.members;
        visible.push(current);
      }
      return { groups: visible, totals: totals, failures: failures };
    }

    var alive = true;
    var refreshing = false;

    var pendingForce = false;
    var activeSources = [];
    var extraOrder = ['ofm', 'doubao', 'qwenwork', 'minimaxcode', 'qoderconnect'];

    function extraRank(group) {
      return extraOrder.indexOf(group.key.split(':')[0]);
    }

    // 快照过期时空值不抹掉上轮补读的数字。只对同一账号沿用，0 是有效新值。
    function keepKnownBalances(result, previous) {
      if (!previous.ok) return;
      var known = new Map();
      previous.accounts.forEach(function (row) {
        known.set(row.id ? 'id:' + row.id : 'name:' + row.name, row);
      });
      result.accounts.forEach(function (row) {
        var old = known.get(row.id ? 'id:' + row.id : 'name:' + row.name);
        if (!old) return;
        if (row.credits === null) row.credits = old.credits;
        if (row.expiringSoon === null) row.expiringSoon = old.expiringSoon;
      });
    }

    // 首次载入也保留磁盘快照中尚未返回的区域。buildGroups 会重算分组字段，
    // 因此附加渠道只传浅拷贝，不能修改正在显示的 state。
    function previousSource(groups, source) {
      var group = groups.find(function (item) { return item.key === source.channel; });
      var block = group && group.blocks.find(function (item) { return item.regionCode === source.regionCode; });
      return block || { ok: false, missing: true };
    }

    async function refresh(force, fastOnly) {
      if (!alive) return;
      if (refreshing) {
        if (force === true) pendingForce = true;
        return;
      }
      refreshing = true;
      var closed = false;
      var previewTimer = null;
      try {
        var previous = store.get().groups;
        var results = SOURCES.map(function (source) { return previousSource(previous, source); });
        var previewExtras = previous.filter(function (group) {
          return !SOURCES.some(function (source) { return source.channel === group.key; });
        });
        function showPreview() {
          previewTimer = null;
          if (!alive) return;
          previewExtras.sort(function (a, b) { return extraRank(a) - extraRank(b); });
          var partial = buildGroups(results, previewExtras.map(function (group) { return Object.assign({}, group); }));
          if (!partial.groups.length && !previous.length) return;
          patch({ status: 'refreshing', groups: partial.groups, totals: partial.totals, failures: partial.failures });
        }
        function schedulePreview() {
          if (!closed && !fastOnly && previewTimer === null) previewTimer = setTimeout(showPreview, 100);
        }
        function replaceExtras(prefix, groups) {
          previewExtras = previewExtras.filter(function (group) { return !group.key.startsWith(prefix); })
            .concat(groups.filter(function (group) { return group && !group.missingPlugin; }));
          schedulePreview();
        }
        if (!fastOnly) patch({ status: previous.length ? 'refreshing' : 'loading' });
        var changed = false;
        var sourceReads = Promise.all(SOURCES.map(async function (source, index) {
          // 快轮只查已发现的区域，不探测缺失插件，不触发上游逐账号补读。
          if (fastOnly && !activeSources[index]) return;
          var result = await readSource(source, force === true, fastOnly);
          if (fastOnly) {
            if (!result.ok) return;
            keepKnownBalances(result, results[index]);
            if (results[index].ok && JSON.stringify(result.accounts) === JSON.stringify(results[index].accounts)) return;
          }
          results[index] = result;
          changed = true;
          schedulePreview();
        }));
        if (fastOnly) {
          await sourceReads;
          if (!alive || !changed) return;
          var quick = buildGroups(results, previewExtras.map(function (group) { return Object.assign({}, group); }));
          // 仅更新积分，额度卡和页脚仍显示上次完整刷新时间。
          patch(quick);
          return;
        }
        // 各读取器内部保留必要的前后依赖，独立渠道同时启动。
        var batch = await Promise.all([
          sourceReads, readGoQuota(), readTraeCatalog(force === true),
          readFreeModel().then(function (value) { replaceExtras('ofm:', value.groups); return value; }),
          readDoubao().then(function (value) { replaceExtras('doubao', [value]); return value; }),
          readQwenWork().then(function (value) { replaceExtras('qwenwork:', value); return value; }),
          readMiniMaxCode().then(function (value) { replaceExtras('minimaxcode', [value]); return value; }),
          readQoderConnect().then(function (value) { replaceExtras('qoderconnect:', value); return value; })
        ]);
        if (!alive) return;
        activeSources = results.map(function (result) { return result.ok; });
        var goQuota = batch[1];
        var traeCatalog = batch[2];
        var freeModel = batch[3];
        var doubao = batch[4];
        var qwenWork = batch[5];
        var miniMaxCode = batch[6];
        var qoderConnect = batch[7];
        // 依赖插件没装：外层就把这一路摘掉，只记一条安装提示；不要把它当成
        // 「读取失败」，也不要让缺失的渠道在面板上显示成 0 或报错。
        var missing = [];
        for (var resultIndex = 0; resultIndex < results.length; resultIndex += 1) {
          if (results[resultIndex] && results[resultIndex].missingPlugin) {
            addMissingPlugin(missing, SOURCES[resultIndex].entry);
          }
        }
        if (freeModel.missingPlugin) addMissingPlugin(missing, 'our-free-model');
        if (doubao.missingPlugin) addMissingPlugin(missing, 'dsh-connect-doubao');
        if (miniMaxCode.missingPlugin) addMissingPlugin(missing, 'dsh-connect-minimaxcode');
        for (var qcIndex = 0; qcIndex < qoderConnect.length; qcIndex += 1) {
          if (qoderConnect[qcIndex] && qoderConnect[qcIndex].missingPlugin) {
            addMissingPlugin(missing, 'dsh-qoder-connect');
          }
        }
        for (var qwIndex = 0; qwIndex < qwenWork.length; qwIndex += 1) {
          if (qwenWork[qwIndex] && qwenWork[qwIndex].missingPlugin) {
            addMissingPlugin(missing, 'dsh-qwenwork-connect');
          }
        }
        var extras = [];
        var extraGroups = freeModel.groups.concat([doubao], qwenWork, [miniMaxCode], qoderConnect);
        for (var extraIndex = 0; extraIndex < extraGroups.length; extraIndex += 1) {
          var extra = extraGroups[extraIndex];
          if (extra && !extra.missingPlugin) extras.push(extra);
        }
        var built = buildGroups(results, extras);
        // 额度偶尔读失败就沿用上次读数，不能把三圆环清掉；只有真正没安装才隐藏。
        if (!goQuota && store.get().goQuota) goQuota = store.get().goQuota;
        modelTags = buildModelTags(results, [{ provider: 'trae', models: traeCatalog }]);
        modelLimits = buildModelLimits(results, Date.now());
        applyModelTags();
        applyKeywordHighlight();
        patch({
          status: 'ready',
          groups: built.groups,
          totals: built.totals,
          failures: built.failures,
          missingPlugins: missing,
          goQuota: goQuota,
          freeModel: freeModel.ok ? 'ready' : 'unavailable',
          freeModelReason: freeModel.ok ? null : freeModel.reason,
          updatedAt: Date.now(),
          cached: false
        });
        writeCreditsCache(store.get());
      } catch (error) {
        // 没有 catch 时任何一步超时都会让状态永远停在 loading：「正在读取」不消失，
        // 刷新按钮又被 refreshing 守卫吃掉。这里退化成 error/ready，并保留上次的
        // 分组数据，至少让用户看见旧数字 + 一条失败原因。
        if (!alive) return;
        var message = String((error && error.message) || error || t('reason.readFailed'));
        patch({
          status: store.get().groups && store.get().groups.length > 0 ? 'ready' : 'error',
          failures: [{ source: 'credits', reason: message }]
        });
      } finally {
        closed = true;
        if (previewTimer !== null) clearTimeout(previewTimer);
        refreshing = false;
        if (pendingForce && alive) {
          pendingForce = false;
          refresh(true);
        }
      }
    }

    // ── 侧边栏底部的常驻面板 ──────────────────────────────────────────────────
    // 宿主的 sidebar.footer.action 是一行「共享」按钮区：它自己的盒子是 0 宽 0 高，
    // 位置又正好被底部账号行压住，往里塞内容只会被别的按钮盖掉。所以这里只借它
    // 当一个挂载点 —— 从它往上找到侧边栏底部那一层（position:relative 的 footArea），
    // 把面板作为它的绝对定位子节点插进去：面板永远贴在账号行上方，宽度自动跟随
    // 侧边栏（折叠成窄轨时也跟着变窄），且不受共享按钮区的挤压。
    var panelNode = null;
    var panelHost = null;

    // 同一个页面里可能同时活着一份旧插件实例：宿主热更新时老的 apply 不会立刻
    // 拆掉，它那条每 3 秒跑一次的 positionPanel 会把自己的节点重新 append 回
    // body（positionPanel 里有「不在 body 就挂回去」），于是屏幕上留下的是旧
    // 版本的面板（页脚版本号、按钮个数都能看出来），新面板反而被顶掉。这里把
    // 「谁有权画面板」记在 window 上：版本号大的接管（同版本后挂载的接管），
    // 非持有者的实例主动把自己的节点藏起来，不再挂回去。
    var INSTANCE_ID = BUILD + ':' + Math.random().toString(36).slice(2, 8);
    var OWNER_KEY = '__dshConnectCreditsPanelOwner';

    function versionParts(version) {
      return String(version || '').split('.').map(function (part) {
        var value = parseInt(part, 10);
        return isNaN(value) ? 0 : value;
      });
    }

    function compareVersion(left, right) {
      var a = versionParts(left);
      var b = versionParts(right);
      var length = Math.max(a.length, b.length);
      for (var index = 0; index < length; index += 1) {
        var delta = (a[index] || 0) - (b[index] || 0);
        if (delta !== 0) return delta > 0 ? 1 : -1;
      }
      return 0;
    }

    function claimOwnership() {
      try {
        var owner = window[OWNER_KEY];
        if (!owner || owner === INSTANCE_ID) {
          window[OWNER_KEY] = INSTANCE_ID;
          return;
        }
        var ownerVersion = String(owner).split(':')[0];
        if (compareVersion(BUILD, ownerVersion) >= 0) window[OWNER_KEY] = INSTANCE_ID;
      } catch (error) { /* 只读页面上退化成不争抢 */ }
    }

    function ownsPanel() {
      try {
        var owner = window[OWNER_KEY];
        return owner === undefined || owner === INSTANCE_ID;
      } catch (error) {
        return true;
      }
    }

    // 归属标记可能是已经销毁的实例留下的：主题启用/关闭、热重载都会让同一份
    // client 再 apply 一次，旧实例的 cleanup 清掉节点却不一定清掉 window 上的
    // 标记。页面上已经没有别人的面板节点时，这个标记就没有可让的对象，必须
    // 无条件接管；否则唯一的面板会把自己当成「非持有者」永久藏掉。
    function takeOwnership() {
      try { window[OWNER_KEY] = INSTANCE_ID; } catch (error) { /* ignore */ }
      if (panelNode) {
        try { panelNode.style.removeProperty('display'); } catch (error) { /* ignore */ }
      }
    }

    // 卸载时把自己的归属还回去，下一次 apply 不用和幽灵实例争。
    function releaseOwnership() {
      try {
        if (window[OWNER_KEY] === INSTANCE_ID) delete window[OWNER_KEY];
      } catch (error) { /* ignore */ }
    }

    // 旧实例摘不掉（它的定时器不在我们手里），但它每 3 秒只会重设
    // width/left/bottom/maxHeight，不会碰 display。所以非持有者直接把自己的
    // 节点隐藏掉 —— 用 !important 免得被主题或宿主的样式反盖回去。
    function hideForeignPanels() {
      if (!ownsPanel()) {
        // 先确认「别人」真的还有一个活着的面板节点。只有归属字符串、没有节点
        // 的，是已销毁实例留下的幽灵标记 —— 这时接管，不隐藏自己。
        var others = document.querySelectorAll('.dcc-panel');
        var foreign = null;
        for (var otherIndex = 0; otherIndex < others.length; otherIndex += 1) {
          if (others[otherIndex] !== panelNode) { foreign = others[otherIndex]; break; }
        }
        if (!foreign) {
          takeOwnership();
        } else {
          if (panelNode && panelNode.parentNode) {
            panelNode.style.setProperty('display', 'none', 'important');
          }
          return;
        }
      }
      // 清掉上一轮归属让位留下的内联 display。槽位独占由属性和 CSS 控制，
      // 不会被这里的清理意外显示出来。
      if (panelNode) {
        try { panelNode.style.removeProperty('display'); } catch (error) { /* ignore */ }
      }
      var panels = document.querySelectorAll('.dcc-panel');
      for (var index = 0; index < panels.length; index += 1) {
        var node = panels[index];
        if (node === panelNode) continue;
        node.style.setProperty('display', 'none', 'important');
      }
    }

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
      up: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4.2 9.6 8 5.8l3.8 3.8"/></svg>',
      gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>',
      phone: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="4.6" y="1.8" width="6.8" height="12.4" rx="1.6"/><path d="M7 12.4h2"/></svg>',
      close: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4.6 4.6l6.8 6.8M11.4 4.6l-6.8 6.8"/></svg>'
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
      dot.title = account.current ? t('panel.currentInUse') : t('panel.notSelected');
      row.appendChild(dot);
      var nameNode = make('span', 'dcc-name', account.name || t('panel.unnamedAccount'));
      nameNode.title = account.name || t('panel.unnamedAccount');
      row.appendChild(nameNode);
      if (block.regionCode && group.multiRegion) {
        // 徽标用短写（CN / INT / 海外…），完整地域名放 title：译文再长也不撑列。
        var regionTag = make('span', 'dcc-tag', regionText(block.regionCode, true));
        regionTag.title = regionText(block.regionCode);
        row.appendChild(regionTag);
      }
      // 限流徽标贴着数字那一侧：左边是账号名，右边是积分，眼睛扫过一列就看得到。
      row.appendChild(make('span', 'dcc-credits', fmt(account.credits)));
      var expiring = make('span', 'dcc-expiring', fmt(account.expiringSoon));
      if (!(typeof account.expiringSoon === 'number' && account.expiringSoon > 0)) expiring.setAttribute('data-zero', 'true');
      expiring.title = typeof account.expiringSoon === 'number'
        ? t('panel.expiringFull')
        : t('panel.expiringUnknown');
      row.appendChild(expiring);
      row.title = (group.label || '') + ' · ' + (account.name || '') +
        '\n' + t('tooltip.credits', { value: fmt(account.credits) }) + ' · ' +
        t('tooltip.expiring', { value: typeof account.expiringSoon === 'number' ? fmt(account.expiringSoon) : t('panel.notRead') }) +
        (account.member ? '\n' + t('panel.member') : '') +
        (account.tipExtra ? '\n' + account.tipExtra : '') +
        (account.limit ? '\n' + account.limit.title : '');
      if (!account.limit) return row;
      var chip = make('span', 'dcc-limit', account.limit.short || account.limit.label);
      chip.setAttribute('data-tone', account.limit.tone || 'warn');
      chip.title = account.limit.title || '';
      var line = make('div', 'dcc-limit-line');
      line.appendChild(chip);
      var entry = make('div', 'dcc-entry');
      entry.title = row.title;
      entry.appendChild(row);
      entry.appendChild(line);
      return entry;
    }

    function groupNode(group) {
      var section = make('div', 'dcc-group');
      var head = make('div', 'dcc-group-head');
      var nameNode = make('span', 'dcc-group-name', group.label);
      nameNode.title = t('panel.groupAccounts', { label: group.label, n: group.accountCount });
      head.appendChild(nameNode);
      if (group.tag) head.appendChild(make('span', 'dcc-tag', group.tag));
      if (group.limited > 0) {
        var groupLimit = make('span', 'dcc-limit', t('panel.limitedCount', { n: group.limited }));
        groupLimit.title = t('panel.limitedGroup', { n: group.limited });
        head.appendChild(groupLimit);
      }
      var sumNode = make('span', 'dcc-credits', fmt(group.credits));
      sumNode.title = t('panel.groupTotal', { n: group.accountCount, value: fmt(group.credits) });
      head.appendChild(sumNode);
      // 没读到就留空（不画 0）：连接器不给 expiringSoon 时合计会是 0，
      // 那是「不知道」，写成 0 就是假消息。真 0 才画 0。
      var sumExpiring = make('span', 'dcc-expiring', group.hasExpiring ? fmt(group.expiringSoon) : '');
      if (!(group.hasExpiring && group.expiringSoon > 0)) sumExpiring.setAttribute('data-zero', 'true');
      sumExpiring.title = t('panel.groupExpiring', {
        n: group.accountCount,
        value: group.hasExpiring ? fmt(group.expiringSoon) : t('panel.notRead')
      });
      head.appendChild(sumExpiring);
      section.appendChild(head);
      for (var index = 0; index < group.blocks.length; index += 1) {
        var block = group.blocks[index];
        if (!block.ok) {
          section.appendChild(make('div', 'dcc-error', (block.regionCode ? regionText(block.regionCode) + ' · ' : '') + (block.reason || t('reason.readFailed'))));
          continue;
        }
        for (var cursor = 0; cursor < block.accounts.length; cursor += 1) {
          section.appendChild(accountRow(block.accounts[cursor], group, block));
        }
      }
      return section;
    }

    // 把结构化数据发布到 window，供 dsh-pocket App 的底栏读取（DOM 读取时机不稳、手机上还常被隐藏）。
    // 只放展示用的数值，不含任何凭据；每次渲染刷新一次。
    function publishCredits(state) {
      try {
        var groups = (state.groups || []).map(function (g) {
          var accounts = [];
          (g.blocks || []).forEach(function (block) {
            if (!block.ok) return;
            (block.accounts || []).forEach(function (a) {
              // blocks[].accounts[] 已是 readAccounts() 归一化后的结果：
              // a.limit 就是 limitOfAccount() 的返回对象（限流时才有），a.member 用 !== false 判。
              accounts.push({
                name: a.name || a.id || '',
                credits: a.credits == null ? null : a.credits,
                // 没读到就给 null，不要塞 0：手机上「临期 0」和「临期没读到」
                // 长得一样，而前者会让人以为真的没有积分要过期。
                expiringSoon: a.expiringSoon == null ? null : a.expiringSoon,
                current: a.current === true,
                limit: a.limit && a.limit.title ? a.limit.title : (a.limit && a.limit.short ? a.limit.short : null),
                member: a.member !== false
              });
            });
          });
          return {
            // buildGroups() 里渠道显示名是 label（key 是内部标识），页面上看到的就是 label。
            name: g.label || g.key || '',
            expiringSoon: g.expiringSoon == null ? null : g.expiringSoon,
            limitedAll: g.limitedAll === true,
            accounts: accounts
          };
        });
        // totals 原样给出去，但「临期」没读到时不带 expiringSoon 这个键：
        // 手机端读到 0 会画成「临期 0」，那是假消息。
        var publishedTotals = {};
        var rawTotals = state.totals || {};
        for (var totalKey in rawTotals) {
          if (!Object.prototype.hasOwnProperty.call(rawTotals, totalKey)) continue;
          if (totalKey === 'expiringSoon' && rawTotals.hasExpiring !== true) continue;
          publishedTotals[totalKey] = rawTotals[totalKey];
        }
        var published = {
          status: state.status || '',
          totals: publishedTotals,
          groups: groups,
          at: Date.now()
        };
        // 三窗口额度给 dsh-pocket 右侧栏读；读不到就不放这个字段，
        // 别让它看到 {} 或 0。面板渲染逻辑不在这里。
        var quota = state && state.goQuota;
        if (quota && Array.isArray(quota.windows) && quota.windows.length === 3
          && typeof quota.monthlyHigh === 'boolean') {
          published.goQuota = quota;
        }
        window.__DCC_CREDITS__ = published;
        // 写 Host 文件：dsh-pocket 的 Node 侧直读，不再逐个读 HTTP 路由。
        // 每次 render 都推，失败静默；文件里只有展示数据，没有凭据。
        try {
          fetch('/plugins/dsh-connect-credits/snapshot', {
            method: 'POST', headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ credits: published })
          }).catch(function () {});
        } catch (error) {}
      } catch (e) {}
    }

    // 三圆环只画在展开态；读不到额度就返回 null，整块不出现。
    function goQuotaNode(quota, stamp, loading) {
      if (!quota && !loading) return null;
      var card = make('div', 'dcc-goquota');
      var head = make('div', 'dcc-go-head');
      head.appendChild(make('span', 'dcc-go-name', 'OpenCode Go'));
      if (stamp) head.appendChild(make('span', 'dcc-go-stamp', t('panel.goUpdated', { time: stamp })));
      card.appendChild(head);
      if (loading) {
        card.appendChild(make('div', 'dcc-go-wait', t('panel.loadingGoQuota')));
        var skeleton = make('div', 'dcc-go-skeleton');
        for (var index = 0; index < GO_QUOTA_WINDOWS.length; index += 1) skeleton.appendChild(make('i'));
        card.appendChild(skeleton);
        return card;
      }
      var rings = make('div', 'dcc-go-rings');
      for (var rowIndex = 0; rowIndex < quota.windows.length; rowIndex += 1) {
        var row = quota.windows[rowIndex];
        var item = make('div', 'dcc-go-ring-item');
        var ring = make('div', 'dcc-go-ring');
        ring.setAttribute('role', 'img');
        ring.setAttribute('aria-label', t('panel.goUsed', { label: row.label, percent: Math.round(row.percent) }));
        if (row.level !== 'ok') ring.setAttribute('data-level', row.level);
        ring.style.setProperty('--p', String(row.percent));
        var num = make('span', 'dcc-go-num');
        num.appendChild(make('b', null, String(Math.round(row.percent))));
        num.appendChild(make('small', null, '%'));
        ring.appendChild(num);
        item.appendChild(ring);
        item.appendChild(make('span', 'dcc-go-label', row.label));
        item.appendChild(make('span', 'dcc-go-reset', row.resetText));
        rings.appendChild(item);
      }
      card.appendChild(rings);
      if (quota.monthlyHigh) card.appendChild(make('div', 'dcc-go-alert', t('panel.monthlyHigh', { percent: Math.round(quota.windows[2].percent) })));
      return card;
    }
    // 收起态迷你卡：与展开面板里的小卡片同款（原渲染代码原样复用）。
    function buildMiniCard(state) {
      var box = make('div', 'dcc-mini-card');
      // 桌面收起态只列有临期积分的渠道，压到最矮；不显示表头，
      // 免得多一行字把真正要处理的挤下去。
      if (state.groups.length === 0) {
        box.appendChild(make('div', 'dcc-mini-empty', state.status === 'loading' ? t('panel.loading') : t('panel.noAccounts')));
        return box;
      }
      // 收起态是「一眼看待办」用的：只留有临期积分的渠道，外加有限流账号的渠道
      // ——「这台渠道现在用不了」比「即将过期」更急。其余渠道堆在这里只会把
      // 真正要处理的挤下去。
      var miniGroups = [];
      for (var pickIndex = 0; pickIndex < state.groups.length; pickIndex += 1) {
        var pickGroup = state.groups[pickIndex];
        // 没读到临期（hasExpiring 为 false）时不进这一列：收起态是「待办」清单，
        // 拿「不知道」当待办会天天占着一行。
        if ((pickGroup.hasExpiring && pickGroup.expiringSoon > 0) || pickGroup.limited > 0) miniGroups.push(pickGroup);
      }
      if (miniGroups.length === 0) {
        box.appendChild(make('div', 'dcc-mini-empty', t('panel.noExpiring')));
        return box;
      }
      for (var miniIndex = 0; miniIndex < miniGroups.length; miniIndex += 1) {
        var miniGroup = miniGroups[miniIndex];
        var miniRow = make('div', 'dcc-mini');
        var miniName = make('span', 'dcc-name', miniGroup.label);
        miniName.title = t('panel.groupAccounts', { label: miniGroup.label, n: miniGroup.accountCount });
        miniRow.appendChild(miniName);
        // 收起态一行给两个数：绿色 `可用N`（还能用的账号数）、橙色 `限4m`
        // （这组里最快解限时间；没有恢复时间就只写 `限`）。两个都画出来，
        // 因为「还有没有得用」和「什么时候恢复」是两个独立的问题。
        // `可用0` 不画：一个都没有可用的还在那儿写个 0，只是占位噪声，
        // 橙色 `限` 已经把「这条渠道没人接活」说完了。
        // 整条渠道压根没有免费模型、也没被判死（例如 Trae 国内版）→ 不挂徽标。
        if (miniGroup.limitTracked && miniGroup.members > 0) {
          var usable = miniGroup.members - miniGroup.limitedMembers;
          if (usable > 0) {
            var miniOk = make('em', 'dcc-mini-lim', t('panel.usable', { n: usable }));
            miniOk.setAttribute('data-tone', 'ok');
            miniOk.title = t('panel.usableTitle', { label: miniGroup.label, n: usable });
            miniRow.appendChild(miniOk);
          }
          if (miniGroup.limitedMembers > 0) {
            var miniSoonest = miniGroup.limitSoonestMs;
            var hasUntil = typeof miniSoonest === 'number' && miniSoonest > Date.now();
            var miniLim = make('em', 'dcc-mini-lim', hasUntil
              ? t('panel.limitedFor', { countdown: roughCountdown(miniSoonest - Date.now()) })
              : t('panel.limited'));
            miniLim.title = hasUntil
              ? t('panel.limitedTitleUntil', { label: miniGroup.label, n: miniGroup.limitedMembers, time: untilText(miniSoonest, Date.now()) })
              : t('panel.limitedTitle', { label: miniGroup.label, n: miniGroup.limitedMembers });
            miniRow.appendChild(miniLim);
          }
        }
        var miniSum = make('span', 'dcc-credits', fmt(miniGroup.credits));
        miniSum.title = t('panel.groupTotal', { n: miniGroup.accountCount, value: fmt(miniGroup.credits) });
        miniRow.appendChild(miniSum);
        var miniExp = make('span', 'dcc-expiring',
          miniGroup.hasExpiring && miniGroup.expiringSoon > 0 ? fmt(miniGroup.expiringSoon) : '');
        if (!(miniGroup.hasExpiring && miniGroup.expiringSoon > 0)) miniExp.setAttribute('data-zero', 'true');
        miniExp.title = t('panel.groupExpiring', {
          n: miniGroup.accountCount,
          value: miniGroup.hasExpiring ? fmt(miniGroup.expiringSoon) : t('panel.notRead')
        });
        miniRow.appendChild(miniExp);
        box.appendChild(miniRow);
      }
      return box;
    }

    // 打开 DSH 设置窗口的「积分总览」：优先用宿主下发的 openSettings，
    // 拿不到就依次尝试「点设置按钮」「账号菜单 → 设置」「派发平台快捷键」。
    function openCreditsSettings() {
      if (typeof openDshSettings === 'function') {
        try { openDshSettings('credits-overview'); return; } catch (error) { /* 继续兜底 */ }
      }
      function clickIt(el) {
        try { if (el && typeof el.click === 'function') { el.click(); return true; } } catch (e) { /* ignore */ }
        return false;
      }
      // 会话行的「操作」按钮也能点，但点开的是会话右键菜单。它的 aria-label
      // 形如「会话“xxx”的操作」，绝不能当账号入口或设置入口。
      function isSessionAction(el) {
        if (!el) return true;
        try {
          if (typeof el.hasAttribute === 'function' && el.hasAttribute('data-context-menu-trigger')) return true;
          var aria = (el.getAttribute('aria-label') || '').trim();
          var title = (el.getAttribute('title') || '').trim();
          if (/^会话|^session|^conversation/i.test(aria) || /的操作$/.test(aria)) return true;
          if (/^会话|^session|^conversation/i.test(title)) return true;
        } catch (error) { /* ignore */ }
        return false;
      }
      // 宿主按钮文字会随 DSH 语言变：当前语言之外再兜住英文与中文，
      // 这样插件文案回退中文时也不会因为宿主是英文界面而找不到入口。
      function labelsFor(extra) {
        var list = [t('host.settings')];
        for (var index = 0; index < extra.length; index += 1) list.push(extra[index]);
        return list;
      }
      function matchesText(el, list) {
        var aria = (el.getAttribute('aria-label') || '').trim();
        var text = (el.textContent || '').trim();
        for (var index = 0; index < list.length; index += 1) {
          if (list[index] && (aria === list[index] || text === list[index])) return true;
        }
        return false;
      }
      function pickSection() {
        var btns = document.querySelectorAll('[role="dialog"] button');
        for (var i = 0; i < btns.length; i += 1) {
          var label = (btns[i].textContent || '').trim();
          if (label === t('panel.title') || label === '积分总览') { btns[i].click(); return; }
        }
      }
      var all = document.querySelectorAll('button, [role="button"], [role="menuitem"]');
      for (var index = 0; index < all.length; index += 1) {
        if (isSessionAction(all[index])) continue;
        var aria = (all[index].getAttribute('aria-label') || '').trim();
        if (aria.indexOf(t('panel.title')) >= 0 || aria.indexOf('积分总览') >= 0) continue;
        if (matchesText(all[index], labelsFor(['Settings', '设置']))) {
          if (clickIt(all[index])) { setTimeout(pickSection, 220); return; }
        }
      }
      // 账号入口词表必须与「设置」词表分开。早期这里复用 labelsFor()，把
      // t('host.settings')="设置" 也塞进账号词表，标题含「设置」的会话行
      // 操作按钮因此被当成账号菜单，点开的是会话菜单（用户实测的 bug）。
      function accountLabels() {
        return [t('host.accountAlt'), '账号', '账户', 'Account', 'account', 'Profile', 'profile'];
      }
      for (var index2 = 0; index2 < all.length; index2 += 1) {
        var menuBtn = all[index2];
        if (isSessionAction(menuBtn)) continue;
        var label = (menuBtn.getAttribute('aria-label') || '') + (menuBtn.getAttribute('title') || '');
        var lowered = label.toLowerCase();
        var accountWords = accountLabels();
        var isAccount = false;
        for (var accountIndex = 0; accountIndex < accountWords.length; accountIndex += 1) {
          if (accountWords[accountIndex] && lowered.indexOf(String(accountWords[accountIndex]).toLowerCase()) >= 0) { isAccount = true; break; }
        }
        if (!isAccount) continue;
        if (!clickIt(menuBtn)) continue;
        setTimeout(function () {
          var items = document.querySelectorAll('[role="menuitem"]');
          for (var k = 0; k < items.length; k += 1) {
            var itemText = (items[k].textContent || '').trim();
            var settingsList = labelsFor(['Settings', '设置']);
            for (var s = 0; s < settingsList.length; s += 1) {
              if (settingsList[s] && itemText.indexOf(settingsList[s]) === 0) { items[k].click(); setTimeout(pickSection, 220); return; }
            }
          }
        }, 160);
        return;
      }
      // 宿主快捷键因端而异：桌面是 ⌘,，Web 是 ⌥⌘,。用 UA 区分，桌面别带
      // altKey（原来一律带 alt，桌面按下去没有任何反应）。
      var desktop = /dsh-desktop/i.test(navigator.userAgent || '');
      try {
        var init = { key: ',', code: 'Comma', keyCode: 188, which: 188, bubbles: true, cancelable: true, metaKey: true, altKey: !desktop };
        document.body.dispatchEvent(new KeyboardEvent('keydown', init));
        document.body.dispatchEvent(new KeyboardEvent('keyup', init));
        setTimeout(pickSection, 240);
      } catch (error) { /* ignore */ }
    }

    function renderPanel(node, state) {
      // 放在最开头：collapsed + 手机布局会提前 return，放末尾就永远轮不到。
      publishCredits(state);
      while (node.firstChild) node.removeChild(node.firstChild);
      var collapsed = !state.shown;
      // 宽侧栏只在页脚槽位实际占位时交给槽位，否则浮动层（或主题嵌入层）兜底。
      var slotOnly = collapsed && !isMobileLayout() && !isRailLayout() && slotCardVisible();
      if (slotOnly) node.setAttribute('data-dcc-slot-only', 'true');
      else node.removeAttribute('data-dcc-slot-only');
      if (!collapsed) node.style.removeProperty('display');
      node.setAttribute('data-collapsed', collapsed ? 'true' : 'false');
      node.removeAttribute('data-dcc-fallback');
      // 阿拉伯语/乌尔都语从右往左排；其它语言保持 LTR（宿主本身没有 RTL 模式）。
      if (isRtlLocale()) node.setAttribute('dir', 'rtl');
      else node.removeAttribute('dir');

      var head = make('div', 'dcc-head');
      head.appendChild(make('span', 'dcc-title', t('panel.title')));
      head.appendChild(makeButton('dcc-iconbtn', ICONS.gear, t('panel.gear'), function () {
        openCreditsSettings();
      }));
      head.appendChild(makeButton('dcc-iconbtn', ICONS.phone, t('panel.phone'), function () {
        try { window.open(POCKET_APP_URL, '_blank', 'noopener'); } catch (error) { /* ignore */ }
      }));
      head.appendChild(makeButton('dcc-iconbtn', ICONS.refresh, t('panel.refresh'), function () {
        // 手动刷新连模型目录一起重取（目录有半小时缓存，只有这里会强制绕过）。
        refresh(true);
      }));
      head.appendChild(makeButton('dcc-iconbtn', collapsed ? ICONS.up : ICONS.down, collapsed ? t('panel.expand') : t('panel.collapse'), function () {
        patch({ shown: !store.get().shown });
        writeShownFlag(store.get().shown);
      }));
      node.appendChild(head);

      if (collapsed) {
        if (slotOnly) return;
        node.style.removeProperty('display');
        if (!isMobileLayout() && !isRailLayout()) {
          node.setAttribute('data-dcc-fallback', 'slot');
          node.appendChild(buildMiniCard(state));
          return;
        }
        if (isMobileLayout()) {
          // 手机上只留一行：总共还有多少积分快过期。
          if (state.status === 'loading' || state.status === 'idle') {
            node.appendChild(make('div', 'dcc-mobile-line', t('panel.loadingExpiring')));
            return;
          }
          var mobileLine = make('div', 'dcc-mobile-line');
          mobileLine.title = t('panel.mobileExpand');
          mobileLine.appendChild(make('span', 'dcc-mobile-label', t('panel.expiringShort')));
          var mobileValue = make('span', 'dcc-mobile-value',
            state.totals.hasExpiring ? fmt(state.totals.expiringSoon) : '—');
          if (!(state.totals.hasExpiring && state.totals.expiringSoon > 0)) mobileValue.setAttribute('data-zero', 'true');
          mobileValue.title = t('panel.totalExpiringAll', {
            value: state.totals.hasExpiring ? fmt(state.totals.expiringSoon) : t('panel.notRead')
          });
          mobileLine.appendChild(mobileValue);
          if (state.totals.limitedAll > 0) {
            var mobileLim = make('em', 'dcc-mini-lim', t('panel.limitedCount', { n: state.totals.limitedAll }));
            mobileLim.title = t('panel.limitedAllHint', { n: state.totals.limitedAll });
            mobileLine.appendChild(mobileLim);
          }
          node.appendChild(mobileLine);
          return;
        }
        node.appendChild(buildMiniCard(state));
        return;

      }

      if (!collapsed) {
        var total = make('div', 'dcc-total');
        if (state.status === 'loading' || state.status === 'idle') {
          total.appendChild(make('b', null, '…'));
          total.appendChild(make('span', null, t('panel.loading')));
        } else if (!state.totals.hasCredits) {
          total.appendChild(make('b', null, '—'));
          total.appendChild(make('span', null, t('panel.noCredits')));
        } else {
          total.appendChild(make('b', null, fmt(state.totals.credits)));
          if (state.totals.limited > 0) {
            var limitSum = make('em', 'dcc-total-lim', t('panel.limitedCount', { n: state.totals.limited }));
            limitSum.title = t('panel.limitedHint', { n: state.totals.limited });
            total.appendChild(limitSum);
          }
          // 同上：整份数据都没带临期时画「—」，不画 0。
          var expiringWrap = make('em', 'dcc-total-exp');
          expiringWrap.appendChild(make('span', 'dcc-total-exp-label', t('panel.expiringShort')));
          expiringWrap.appendChild(make('span', 'dcc-total-exp-value',
            state.totals.hasExpiring ? fmt(state.totals.expiringSoon) : '—'));
          total.appendChild(expiringWrap);
        }
        node.appendChild(total);

        var quotaStamp = state.updatedAt ? new Date(state.updatedAt).toLocaleTimeString(activeLocaleTag(), { hour: '2-digit', minute: '2-digit' }) : null;
        var quotaCard = goQuotaNode(state.goQuota, quotaStamp, state.status === 'loading' || state.status === 'idle');
        if (quotaCard) node.appendChild(quotaCard);

        if (state.groups.length > 0) {
          var colhead = make('div', 'dcc-colhead');
          colhead.appendChild(make('span', 'dcc-name', t('panel.colChannel')));
          colhead.appendChild(make('span', 'dcc-credits', t('panel.colCredits')));
          colhead.appendChild(make('span', 'dcc-expiring', t('panel.colExpiring')));
          node.appendChild(colhead);
          for (var index = 0; index < state.groups.length; index += 1) {
            node.appendChild(groupNode(state.groups[index]));
          }
        } else if (state.status !== 'loading' && state.status !== 'idle') {
          node.appendChild(make('div', 'dcc-empty', t('panel.noAccounts')));
        }


        var foot = make('div', 'dcc-foot');
        if (state.freeModel === 'unavailable') {
          foot.appendChild(make('span', null, t('panel.freeModel', { reason: state.freeModelReason || t('panel.freeModelUnavailable') })));
        }
        var stamp = state.updatedAt
          ? new Date(state.updatedAt).toLocaleTimeString(activeLocaleTag(), { hour: '2-digit', minute: '2-digit' })
          : '—';
        var phoneLink = make('a', 'dcc-foot-link', t('panel.footPhone'));
        phoneLink.href = POCKET_APP_URL;
        phoneLink.target = '_blank';
        phoneLink.rel = 'noopener noreferrer';
        foot.appendChild(phoneLink);
        foot.appendChild(make('span', null, state.status === 'refreshing'
          ? t('panel.loading') : t('panel.footUpdated', { time: stamp, version: BUILD })));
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
      if (!ownsPanel()) {
        hideForeignPanels();
        if (!ownsPanel()) return;
      }
      hideForeignPanels();
      // 手指按着的时候别来抢位置。
      if (dragging) return;
      var rail = isRailLayout();
      var mobileOnly = isMobileLayout();
      var mobile = mobileOnly || rail;
      // 槽位从「有」变「没有」（或反过来）时立刻重画收起态：主题切换页脚接管
      // 不一定伴随 resize，只挂轮询会让面板多消失一会儿。
      var slotShown = slotCardVisible();
      if (slotShown !== lastSlotVisible) {
        lastSlotVisible = slotShown;
        try { renderPanel(node, store.get()); } catch (error) { /* ignore */ }
      }
      // 主题页脚接管：把面板插进页脚流里，会话列表让出高度。做完就返回，
      // 不再走下面那套 fixed 定位。
      var embedSeat = footerEmbedSeat();
      if (embedSeat) {
        node.setAttribute('data-rail', 'false');
        node.setAttribute('data-mobile', 'false');
        lastRailMode = false;
        embedPanelInFooter(node, embedSeat);
        return;
      }
      if (node.getAttribute('data-dcc-embed')) releaseFooterEmbed(node);
      // 侧栏收起/展开不伴随 store 更新：状态翻转时立刻重绘，避免停在旧形态。
      if (rail !== lastRailMode) {
        lastRailMode = rail;
        try {
          var dbgCard = document.querySelector('[data-composer-card="true"]');
          var dbgRect = dbgCard ? dbgCard.getBoundingClientRect() : null;
          var dbgButtons = [];
          var dbgAll = document.querySelectorAll('button');
          for (var bi = 0; bi < dbgAll.length && dbgButtons.length < 8; bi += 1) {
            var bl = (dbgAll[bi].getAttribute('aria-label') || '') + '|' + (dbgAll[bi].getAttribute('title') || '');
            if (bl.indexOf('侧栏') >= 0 || bl.indexOf('侧边栏') >= 0 || bl.indexOf('sidebar') >= 0) {
              dbgButtons.push(bl);
            }
          }
          var dbgAttrs = [];
          var dbgNodes = document.querySelectorAll('[data-sidebar-collapsed], [data-sidebar], [data-collapsed]');
          for (var di = 0; di < dbgNodes.length && dbgAttrs.length < 5; di += 1) {
            dbgAttrs.push(dbgNodes[di].tagName + ':' + dbgNodes[di].getAttribute('data-sidebar-collapsed') + ':' + dbgNodes[di].getAttribute('data-sidebar') + ':' + dbgNodes[di].getAttribute('data-collapsed'));
          }
          console.log('[dcc2] rail=', rail, 'buttons=', dbgButtons, 'attrs=', dbgAttrs,
            'card=', dbgRect ? { left: Math.round(dbgRect.left), width: Math.round(dbgRect.width) } : null);
          console.log('[dcc] rail=', rail, 'mobileOnly=', mobileOnly, 'footerCardActive=', footerCardActive,
            'card=', dbgRect ? { left: Math.round(dbgRect.left), width: Math.round(dbgRect.width) } : null,
            'panelDisplay=', node.style.display, 'panelParent=', node.parentNode === document.body ? 'body' : 'other');
        } catch (e) { /* ignore */ }
        try { renderPanel(node, store.get()); } catch (error) { /* ignore */ }
      }
      node.setAttribute('data-rail', rail ? 'true' : 'false');
      node.setAttribute('data-mobile', mobile ? 'true' : 'false');
      if (node.parentNode !== document.body) document.body.appendChild(node);
      node.style.removeProperty('right');
      node.style.removeProperty('--dcc-w');
      // 侧栏收起：胶囊固定在输入框上方、与输入框左沿对齐（不跟拖动位置）。
      if (rail && !mobileOnly) {
        // 收起侧栏：默认贴左下角，可拖动、位置会记住（placeMobile 负责这两件事）。
        node.style.removeProperty('display');
        try { renderPanel(node, store.get()); } catch (error) { /* ignore */ }
        node.style.removeProperty('display');
        node.style.width = 'auto';
        node.style.minWidth = '0';
        node.style.maxWidth = '320px';
        node.style.maxHeight = Math.max(160, Math.round(window.innerHeight * 0.8)) + 'px';
        placeMobile(node);
        return;
      }
      if (mobile) {
        node.style.removeProperty('display');
        node.style.width = 'auto';
        node.style.minWidth = '160px';
        node.style.maxWidth = (rail ? 280 : Math.max(160, Math.round(window.innerWidth - 16))) + 'px';
        node.style.maxHeight = Math.max(160, Math.round(window.innerHeight * 0.8)) + 'px';
        placeMobile(node);
        return;
      }
      node.style.removeProperty('max-width');
      // 从胶囊模式回到桌面时，placeMobile 写入的 top 会和 bottom 一起生效，
      // 把面板夹成一小条；必须先清掉。
      node.style.removeProperty('top');
      node.style.removeProperty('transform');
      var row = avatarRowRect();
      var viewWidth = window.innerWidth;
      // 宽度跟侧边栏一致：取头像行所在那一列的量级（宿主侧边栏 240–340 之间）。
      var width = row ? Math.round(row.column) - 16 : 248;
      width = Math.max(200, Math.min(360, Math.min(width, viewWidth - 16)));
      var left = row ? Math.round(row.colLeft) + 8 : 8;
      left = Math.max(8, Math.min(left, viewWidth - 8 - width));
      // 头像行实测 bottom 才是面板该贴的那条线；row.top 是上层容器，用它会把面板压矮。
      var avatarLine = null;
      try {
        var avatars = document.querySelectorAll('[class*="avatar"], [class*="Avatar"]');
        for (var ai = 0; ai < avatars.length; ai += 1) {
          var ar = avatars[ai].getBoundingClientRect();
          if (ar.width >= 12 && ar.height >= 12 && ar.bottom > window.innerHeight - 160 && ar.width < 260) {
            avatarLine = ar.top;
          }
        }
      } catch (error) { /* ignore */ }
      var anchorTop = avatarLine !== null ? avatarLine : (row ? row.top : window.innerHeight - 72);
      // claude-style 的页脚接管会在账号按钮上方再塞一行 seat copy，头像本身
      // 不是那一块的顶沿：直接贴头像会压住这行字。主题用 data-dsh-claude-part
      // 标出整块页脚，认它更稳（默认主题没有这个属性，自然走头像）。
      try {
        var footArea = document.querySelector('[data-dsh-claude-part~="foot-area"]');
        if (footArea) {
          var footRect = footArea.getBoundingClientRect();
          if (footRect.width > 100 && footRect.height > 0 && footRect.top > window.innerHeight * 0.5) {
            anchorTop = Math.min(anchorTop, footRect.top);
          }
        }
      } catch (error) { /* ignore */ }
      var bottom = Math.round(window.innerHeight - anchorTop + 8);
      // room 也必须用头像行实测位置：展开/收起侧栏后 row.top 会滞后，把面板压矮。
      var room = Math.round(anchorTop - 12);
      // 头像行量偏时（row.top 很小）不要把面板压成一条：至少给 60% 视口。
      var maxByViewport = Math.round(window.innerHeight * 0.8);
      if (room < Math.round(window.innerHeight * 0.6)) room = maxByViewport;
      node.style.width = width + 'px';
      node.style.left = left + 'px';
      node.style.bottom = bottom + 'px';
      node.style.maxHeight = Math.max(200, Math.min(room, maxByViewport)) + 'px';
    }

    // 拖拽后记住的位置（视口比例）。存在内存里，positionPanel 每 3 秒跑一次
    // 也不会把它抢回默认的角落。
    var dragPosition = null;
    var dragging = false;
    // 上一次是否处于窄轨：用来判断要不要立刻重绘面板。
    var lastRailMode = null;
    // 上一次页脚槽位是否真的占位：主题页脚接管切换时用来重画收起态。
    var lastSlotVisible = null;

    // 把比例换算成能落进视口的左上角像素。宽高在首次渲染前可能是 0，
    // 这时退回一个保守估计，下一次 positionPanel 会自己纠正。
    function placeMobile(node) {
      var saved = dragPosition || readSavedPosition();
      if (!saved) {
        node.style.removeProperty('top');
        node.style.left = '8px';
        node.style.bottom = '8px';
        return;
      }
      dragPosition = saved;
      node.style.removeProperty('bottom');
      var rect = node.getBoundingClientRect();
      var width = rect.width || Math.min(window.innerWidth - 16, 260);
      var height = rect.height || 180;
      // 夹取边界必须和拖拽时的算法完全一致（贴边不留白），否则存下的
      // 位置换算回来会被再夹一次，面板自己往左跳几像素。
      var maxLeft = Math.max(0, window.innerWidth - width);
      var maxTop = Math.max(0, window.innerHeight - height);
      var left = Math.round(saved.x * (window.innerWidth - width));
      var top = Math.round(saved.y * (window.innerHeight - height));
      node.style.left = Math.max(0, Math.min(left, maxLeft)) + 'px';
      node.style.top = Math.max(0, Math.min(top, maxTop)) + 'px';
    }

    // 松手时把像素位置折回 0–1 的比例存起来。
    function saveDragPosition(node) {
      var rect = node.getBoundingClientRect();
      var spanX = window.innerWidth - rect.width;
      var spanY = window.innerHeight - rect.height;
      var x = spanX > 0 ? rect.left / spanX : 0;
      var y = spanY > 0 ? rect.top / spanY : 0;
      dragPosition = { x: Math.min(1, Math.max(0, x)), y: Math.min(1, Math.max(0, y)) };
      writeSavedPosition(dragPosition.x, dragPosition.y);
    }

    // 手机上把面板标题栏当把手：按住拖走，松手记住位置。
    // 桌面端不启用 —— 那边的位置是贴着头像行算出来的，拖了也没意义。
    //
    // 跟手的关键有三条，缺一条都会「拖着发滞」：
    //  1. 不每次 pointermove 都量 getBoundingClientRect —— 那是同步重排，
    //     60Hz 的事件流里每帧量一次，掉帧就掉在这里。按下时量一次就够。
    //  2. 位移走 transform，不写 left/top。left/top 是布局属性，每帧改都要
    //     重排整块面板；transform 只在合成层平移，浏览器不重排。
    //  3. 事件流用 requestAnimationFrame 合并。一次手势可能来 2～3 个
    //     pointermove 才有一帧，直接写样式会白做多余的重绘。
    // 拖完手指抬起，浏览器还会补一个 click：收起态整块是「点一下展开」的热区，
    // 不挡住就会一拖就展开。记一个时间戳，短窗口内把 click 吃掉。
    var dragEndedAt = 0;

    function attachDrag(node) {
      var startX = 0;
      var startY = 0;
      var originLeft = 0;
      var originTop = 0;
      var panelWidth = 0;
      var panelHeight = 0;
      var lastDx = 0;
      var lastDy = 0;
      var frame = 0;
      var moved = false;
      var active = false;

      // 把「按下点 + 位移」夹进视口，返回真正能用的位移量。
      function clampDelta(dx, dy) {
        var maxLeft = Math.max(0, window.innerWidth - panelWidth);
        var maxTop = Math.max(0, window.innerHeight - panelHeight);
        var left = Math.max(0, Math.min(originLeft + dx, maxLeft));
        var top = Math.max(0, Math.min(originTop + dy, maxTop));
        return { dx: left - originLeft, dy: top - originTop };
      }

      function flush() {
        frame = 0;
        if (!active) return;
        node.style.transform = 'translate3d(' + lastDx + 'px,' + lastDy + 'px,0)';
      }

      function onDown(event) {
        if (!isCompactLayout()) return;
        // 只有标题栏是把手：面板正文要能上下滚账号列表，在那里 preventDefault
        // 会把滚动手势一起吃掉。
        var target = event.target;
        // 收起态没有标题栏，整块就是一行药丸：它自己当把手，不然收起后挪不动。
        var collapsed = node.getAttribute('data-collapsed') === 'true';
        if (!collapsed) {
          if (!target || !target.closest || !target.closest('.dcc-head')) return;
        }
        // 把手上的按钮照常点击，不要被拖拽吞掉。
        if (target && target.closest && target.closest('button')) return;
        if (event.button !== undefined && event.button !== 0) return;
        if (typeof event.isPrimary === 'boolean' && !event.isPrimary) return;
        var rect = node.getBoundingClientRect();
        active = true;
        moved = false;
        lastDx = 0;
        lastDy = 0;
        // 只有真的抓住把手才让定时器让位；点正文不算。
        dragging = true;
        startX = event.clientX;
        startY = event.clientY;
        originLeft = rect.left;
        originTop = rect.top;
        panelWidth = rect.width;
        panelHeight = rect.height;
        // 转成 left/top 定位（手机端原本可能是 bottom 定位），后面只动 transform。
        node.style.removeProperty('bottom');
        node.style.left = originLeft + 'px';
        node.style.top = originTop + 'px';
        node.style.transform = 'translate3d(0,0,0)';
        node.setAttribute('data-dragging', 'true');
        if (typeof node.setPointerCapture === 'function' && event.pointerId !== undefined) {
          try { node.setPointerCapture(event.pointerId); } catch (error) { /* 老宿主 */ }
        }
      }

      function onMove(event) {
        if (!active) return;
        var dx = event.clientX - startX;
        var dy = event.clientY - startY;
        // 手指抖动：3px 以内不算拖动，避免点标题栏被记成一个位置。
        if (!moved && Math.abs(dx) + Math.abs(dy) < 3) return;
        moved = true;
        var clamped = clampDelta(dx, dy);
        lastDx = clamped.dx;
        lastDy = clamped.dy;
        if (frame === 0) frame = window.requestAnimationFrame(flush);
      }

      function onUp() {
        // 无条件复位：只按没拖、或在正文里按了一下，都不能把 dragging 留在真上，
        // 否则 positionPanel 会一直提前返回，面板再也不重新定位。
        dragging = false;
        if (frame !== 0) { window.cancelAnimationFrame(frame); frame = 0; }
        if (!active) return;
        active = false;
        node.removeAttribute('data-dragging');
        node.style.removeProperty('transform');
        // 只是点一下没拖动：保持原样，别把「点标题栏」误记成一个位置。
        if (!moved) return;
        dragEndedAt = Date.now();
        // 落位：把合成层上的位移结算成真实的 left/top，再存比例。
        node.style.left = Math.round(originLeft + lastDx) + 'px';
        node.style.top = Math.round(originTop + lastDy) + 'px';
        saveDragPosition(node);
      }

      node.addEventListener('pointerdown', onDown);
      node.addEventListener('pointermove', onMove);
      node.addEventListener('pointerup', onUp);
      node.addEventListener('pointercancel', onUp);
      node.addEventListener('lostpointercapture', onUp);
      // 触摸设备上 pointer 事件可能被滚动吃掉，补一条 touchmove。
      node.addEventListener('dblclick', function (event) {
        var target = event.target;
        if (!isMobileLayout() || !target || !target.closest || !target.closest('.dcc-head')) return;
        resetDragPosition(node);
      });
      node.addEventListener('touchmove', function (event) {
        if (!active || event.touches.length !== 1) return;
        var touch = event.touches[0];
        onMove({ clientX: touch.clientX, clientY: touch.clientY });
        event.preventDefault();
      }, { passive: false });
      node.addEventListener('touchend', onUp);
      node.addEventListener('touchcancel', onUp);

      return function () {
        if (frame !== 0) window.cancelAnimationFrame(frame);
        node.removeEventListener('pointerdown', onDown);
        node.removeEventListener('pointermove', onMove);
        node.removeEventListener('pointerup', onUp);
        node.removeEventListener('pointercancel', onUp);
        node.removeEventListener('lostpointercapture', onUp);
      };
    }

    // 双击标题栏回到默认角落（右下角贴边），顺便清掉记下的位置。
    function resetDragPosition(node) {
      clearSavedPosition();
      dragPosition = null;
      node.style.removeProperty('top');
      positionPanel();
    }

    // 手机 / 窄窗口（<768px，与宿主移动端断点一致）：侧边栏变成抽屉，没有
    // 头像行可以当锚点，所以面板改贴左下角、宽度自适应，内容也只留一行
    // 「临期 <合计>」。跨过阈值时位置与内容自动切换。
    function isMobileLayout() {
      return window.innerWidth < 768;
    }

    // 侧栏收成窄轨时和手机端共用胶囊模式：可拖动、贴边、不挡输入框。
    function isRailLayout() {
      try {
        // 宿主在收起侧栏时会给容器打 data-sidebar-collapsed="true"。
        var flag = document.querySelector('[data-sidebar-collapsed]');
        if (flag) {
          var value = flag.getAttribute('data-sidebar-collapsed');
          return value === 'true' || value === '';
        }
        // 属性被移除＝已展开：明确返回 false，别靠 getBoundingClientRect（切换瞬间会滞后）。
        // 宿主按钮文字随 DSH 语言变：当前语言 + 英文 + 中文三套都认。
        var collapseLabels = [t('host.collapseSidebar'), 'Collapse sidebar', '收起侧边栏'];
        var collapseSelector = '';
        for (var collapseIndex = 0; collapseIndex < collapseLabels.length; collapseIndex += 1) {
          var collapseLabel = collapseLabels[collapseIndex];
          if (collapseSelector) collapseSelector += ', ';
          collapseSelector += 'button[aria-label="' + collapseLabel + '"], button[title="' + collapseLabel + '"]';
        }
        var toggle = collapseSelector ? document.querySelector(collapseSelector) : null;
        if (toggle) return false;
        // 退路：左侧折叠按钮变成「打开侧边栏」（右侧那个带「右侧」字样，排除掉）。
        var buttons = document.querySelectorAll('button');
        for (var index = 0; index < buttons.length; index += 1) {
          var label = (buttons[index].getAttribute('aria-label') || '') + (buttons[index].getAttribute('title') || '');
          if (label.indexOf(t('host.right')) >= 0 || label.indexOf('right') >= 0 || label.indexOf('右侧') >= 0) continue;
          if (label.indexOf(t('host.openSidebar')) >= 0 || label.indexOf('Open sidebar') >= 0 || label.indexOf('打开侧边栏') >= 0) return true;
        }
        return false;
      } catch (error) { return false; }
    }

    function isCompactLayout() {
      return isMobileLayout() || isRailLayout();
    }

    // 页脚槽位卡是否真的占着位置。主题的页脚接管（claude-style 的
    // data-dsh-claude-footer-takeover）会把槽位内容镜像到账号浮层，原地槽位
    // 变成 0×0；这时不能把侧栏交给槽位，否则积分面板只剩头像菜单里那一份。
    // 只认槽位作用域内的卡：浮动兜底自己也用 .dcc-slot-mini，不能被自己骗到。
    function slotCardVisible() {
      try {
        var card = document.querySelector('[data-slot="sidebar.footer.action"] .dcc-slot-mini');
        if (!card || !card.isConnected) return false;
        var rect = card.getBoundingClientRect();
        if (rect.width < 40 || rect.height < 16) return false;
        var style = window.getComputedStyle(card);
        return style.display !== 'none' && style.visibility !== 'hidden';
      } catch (error) { return false; }
    }

    // 页脚接管时，面板不再 fixed：直接插进 footArea（flex column）里、排在
    // settings-area 之前。页脚因此变高，会话列表相应变矮，面板不会压住任何
    // 一行会话。只有「桌面 + 主题接管 + 槽位 0×0」三件事同时成立才走这条路。
    function footerEmbedSeat() {
      try {
        if (isMobileLayout() || isRailLayout()) return null;
        if (!document.body.hasAttribute('data-dsh-claude-footer-takeover')) return null;
        if (document.body.getAttribute('data-dsh-claude-footer-takeover') === 'false') return null;
        if (slotCardVisible()) return null;
        var foot = document.querySelector('[data-dsh-claude-part~="foot-area"]');
        if (!foot || !foot.isConnected) return null;
        var rect = foot.getBoundingClientRect();
        if (rect.width < 100 || rect.height <= 0) return null;
        return foot;
      } catch (error) { return null; }
    }

    function embedPanelInFooter(node, foot) {
      var settings = foot.querySelector('[data-dsh-claude-part~="settings-area"]');
      if (node.parentNode !== foot || node.nextElementSibling !== settings) {
        if (settings) foot.insertBefore(node, settings);
        else foot.appendChild(node);
      }
      if (node.getAttribute('data-dcc-embed') !== 'footer') node.setAttribute('data-dcc-embed', 'footer');
      // 声明成 overlay：主题不再把整块面板克隆进账号浮层（展开时上千个节点，
      // 每次页脚同步都克隆一遍会拖到滚动发卡）。overlay 的 display:contents
      // 由下面的内联 display:block!important 压回去。
      if (!node.hasAttribute('data-dsh-claude-footer-overlay')) {
        node.setAttribute('data-dsh-claude-footer-overlay', '');
      }
      // 主题对 [data-dsh-claude-footer-hidden] 写了 display:none!important，
      // 选择器权重很高；内联 !important 才能稳定压住它。只在值真的需要改时
      // 才写，避免每个轮询都触发主题的 MutationObserver。
      if (node.style.getPropertyValue('display') !== 'block' ||
          node.style.getPropertyPriority('display') !== 'important') {
        node.style.setProperty('display', 'block', 'important');
      }
      // 固定定位那套坐标必须清掉，否则 relative 下 left/bottom 仍会生效。
      node.style.removeProperty('left');
      node.style.removeProperty('top');
      node.style.removeProperty('right');
      node.style.removeProperty('bottom');
      node.style.removeProperty('transform');
      node.style.removeProperty('max-height');
      node.style.removeProperty('width');
      // 展开态的高度上限按侧栏实际高度取 80%（至少 200px），不再用 80vh /
      // 55vh 这类视口比例：嵌入后它占的是侧栏高度，不是整窗浮层。
      try {
        var side = foot.parentElement ? foot.parentElement.getBoundingClientRect() : null;
        var cap = side && side.height > 0 ? Math.round(side.height * 0.8) : Math.round(window.innerHeight * 0.8);
        var capValue = Math.max(200, cap) + 'px';
        if (node.style.getPropertyValue('max-height') !== capValue ||
            node.style.getPropertyPriority('max-height') !== 'important') {
          node.style.setProperty('max-height', capValue, 'important');
        }
      } catch (error) { /* ignore */ }
    }

    function releaseFooterEmbed(node) {
      if (!node || node.getAttribute('data-dcc-embed') !== 'footer') return;
      node.removeAttribute('data-dcc-embed');
      node.removeAttribute('data-dsh-claude-footer-overlay');
      node.style.removeProperty('display');
      node.style.removeProperty('max-height');
      if (node.parentNode !== document.body) document.body.appendChild(node);
    }

    function removeStalePanels(keep) {
      var stale = document.querySelectorAll('.dcc-panel');
      for (var index = 0; index < stale.length; index += 1) {
        if (stale[index] !== keep && stale[index].parentNode) stale[index].parentNode.removeChild(stale[index]);
      }
    }

    function mountPanel() {
      removeStalePanels(null);
      claimOwnership();
      var node = document.createElement('div');
      node.className = 'dcc-panel';
      node.setAttribute('role', 'region');
      node.setAttribute('aria-label', t('panel.aria'));
      document.body.appendChild(node);
      // 上一轮被非持有者藏过的空壳：重新挂载时把 display 清掉。
      node.style.removeProperty('display');
      panelNode = node;
      positionPanel();
      hideForeignPanels();
      var detachDrag = attachDrag(node);
      renderPanel(node, store.get());
      // 点页面空白处自动收起（展开态才收起，避免误触把用户正在看的内容折掉）。
      // 设置窗口挂在面板外、由它自己在 document capture 阶段处理关闭；这里要把它
      // 也算作「面板内」，否则点设置窗口会把面板一起收掉。
      function onDocPointerDown(event) {
        if (!store.get().shown) return;
        var target = event.target;
        if (target && target instanceof Node) {
          if (node.contains(target)) return;
        }
        patch({ shown: false });
        writeShownFlag(false);
      }
      document.addEventListener('pointerdown', onDocPointerDown, true);
      // 嵌入页脚后浏览器的默认滚动判定偶尔只吃几像素（flex 子项 + 主题接管）。
      // 这里按 wheel 的 deltaY 自己推 scrollTop；到顶/到底时不 preventDefault，
      // 让事件继续冒泡给外层。
      function onPanelWheel(event) {
        if (event.ctrlKey) return;
        var max = node.scrollHeight - node.clientHeight;
        if (max <= 0) return;
        var delta = event.deltaY;
        if (event.deltaMode === 1) delta *= 16;
        else if (event.deltaMode === 2) delta *= node.clientHeight;
        var next = Math.max(0, Math.min(max, node.scrollTop + delta));
        if (next === node.scrollTop) return;
        event.preventDefault();
        node.scrollTop = next;
      }
      node.addEventListener('wheel', onPanelWheel, { passive: false });
      // 收起态没有标题栏（已用 CSS 藏掉），整块面板都是「点一下展开」的热区。
      function onPanelClick() {
        // 刚拖过：这次 click 是拖拽的尾巴，不是「点一下展开」。
        if (Date.now() - dragEndedAt < 400) return;
        if (store.get().shown) return;
        patch({ shown: true });
        writeShownFlag(true);
      }
      node.addEventListener('click', onPanelClick);
      var unsubscribe = store.subscribe(function (state) {
        if (panelNode !== node) return;
        renderPanel(node, state);
        // 内容/布局变了就立刻重排，不要等下一次轮询。
        positionPanel();
      });
      window.addEventListener('resize', positionPanel);
      // 侧栏收起/展开不触发 resize：用观察器即时跟一次。
      var railObserver = null;
      var attrObserver = null;
      var positionQueued = false;
      function pendingPosition() {
        if (positionQueued) return;
        positionQueued = true;
        requestAnimationFrame(function () { positionQueued = false; positionPanel(); });
      }
      if (typeof ResizeObserver === 'function') {
        railObserver = new ResizeObserver(pendingPosition);
        try {
          if (document.documentElement) railObserver.observe(document.documentElement);
          var observedCard = document.querySelector('[data-composer-card="true"]');
          if (observedCard) railObserver.observe(observedCard);
        } catch (error) { /* ignore */ }
      }
      if (typeof MutationObserver === 'function') {
        attrObserver = new MutationObserver(pendingPosition);
        try {
          attrObserver.observe(document.body, {
            attributes: true, subtree: true,
            attributeFilter: ['class', 'style', 'data-sidebar-collapsed', 'data-collapsed']
          });
        } catch (error) { /* ignore */ }
      }
      var timer = setInterval(positionPanel, 800);
      return function () {
        unsubscribe();
        clearInterval(timer);
        if (railObserver) railObserver.disconnect();
        if (attrObserver) attrObserver.disconnect();
        detachDrag();
        document.removeEventListener('pointerdown', onDocPointerDown, true);
        node.removeEventListener('wheel', onPanelWheel);
        node.removeEventListener('click', onPanelClick);
        window.removeEventListener('resize', positionPanel);
        if (node.parentNode) node.parentNode.removeChild(node);
        releaseOwnership();
        if (panelNode === node) panelNode = null;
      };
    }

    // ── 会话图片条 ───────────────────────────────────────────────
    // 「当前会话产出的图」并排显示在输入框上方左侧，取图口径照 dsh-mobile-plugin：
    // 会话事件窗口里的 image 块只带 attachment 引用
    // （{attachmentId, mediaType, bytes, width, height}），字节要另取。
    // Web 端不必自带鉴权：客户端服务 ctx.get('uiConversation').imageUrl(sessionId,
    // attachment) 内部就是 session.readAttachment → 宿主 session.attachment，拿到字节
    // 后按 attachmentId 缓存 blob URL（同一张只向宿主要一次）。走插件自己的 HTTP 路由
    // 反而要自己处理 token，没必要。
    var IMAGE_STRIP_LIMIT = 30;
    var IMAGE_STRIP_TICK_MS = 1500;
    // 设置页「会话图片条」开关要在不重建 effect 的前提下立刻收/放图条。
    var detachSessionImages = null;
    var scheduleSessionImages = null;

    // 取一个客户端服务（cordis ctx.get）。插件 ctx 是 cordis 上下文，但不同宿主版本
    // 对「未 inject 也允许 get」的宽松程度不一样，所以顺带试 root 与 services 表。
    function clientService(ctx, name) {
      // cordis 的 ctx 是代理：读一个没在 inject 里声明过的属性会直接抛
      // `cannot get property "X" without inject`。所以「候选上下文」必须一个一个
      // 单独读、单独兜——写成数组字面量会在求值阶段就抛，整个函数当场失效
      // （图条因此一直挂不上去：首次 render 抛在 effect 里，被兜底吞掉，条子永不出现）。
      var targets = [];
      try { if (ctx) targets.push(ctx); } catch (error) { /* ignore */ }
      try { if (ctx && ctx.root) targets.push(ctx.root); } catch (error) { /* ignore */ }
      try { if (ctx && ctx.$root) targets.push(ctx.$root); } catch (error) { /* ignore */ }
      for (var index = 0; index < targets.length; index += 1) {
        var target = targets[index];
        if (!target) continue;
        try {
          if (typeof target.get === 'function') {
            var value = target.get(name);
            if (value) return value;
          }
        } catch (error) {
          /* 没有这个服务就继续 */
        }
        try {
          if (target.services && typeof target.services === 'object' && target.services[name]) {
            return target.services[name];
          }
        } catch (error) {
          /* ignore */
        }
      }
      return null;
    }

    // ── 可选依赖检测 ────────────────────────────────────────────────────────
    // claude-style 自己把 data-dsh-claude-style 挂在 body 上，这是最权威的信号：
    // 主题启用才有这个属性和那一整套 --dsh-claude-* 令牌。主题服务/id 只是兜底
    // （第三方主题可能用别的 id 名）；两个都没有就一律不生效 hack。
    function claudeStyleActive() {
      try {
        if (document.body && typeof document.body.hasAttribute === 'function' &&
            document.body.hasAttribute('data-dsh-claude-style')) return true;
      } catch (error) { /* ignore */ }
      try {
        var theme = clientService(ctxRef, 'theme');
        if (theme && typeof theme.getTheme === 'function') {
          var snapshot = theme.getTheme();
          var activeId = snapshot && snapshot.active && snapshot.active.id;
          var preference = snapshot && snapshot.preference;
          if (typeof activeId === 'string' && /claude/i.test(activeId)) return true;
          if (typeof preference === 'string' && /claude/i.test(preference)) return true;
        }
      } catch (error) { /* ignore */ }
      try {
        var value = window.getComputedStyle(document.body).getPropertyValue('--dsh-claude-status-running');
        if (typeof value === 'string' && value.trim() !== '') return true;
      } catch (error) { /* ignore */ }
      return false;
    }

    // armory 的入口档位键在它自己的 localStorage 里；节点还没挂上时凭这个键也能认出装过。
    function armoryActiveNow() {
      try {
        if (document.querySelector('.dsh-mcp-quick, .dsh-mcp-fab, .dsh-mcp-menu')) return true;
      } catch (error) { /* ignore */ }
      try {
        return window.localStorage.getItem(ARMORY_ENTRY_KEY) !== null;
      } catch (error) { return false; }
    }

    function pocketActiveNow() {
      try { return !!document.querySelector('[data-mobile-nav]'); } catch (error) { return false; }
    }

    // 主题切走后把已经贴上的胶囊/高亮摘干净：光停掉新写入会留下上一主题的残影。
    function clearThemeHacks() {
      var selectors = ['.dcc-mtag', '.dcc-ltag', '.dcc-gcredits',
        '.dsh-claude-model-name[data-dcc-kw]', '[data-provider-id][data-dcc-kw]'];
      for (var index = 0; index < selectors.length; index += 1) {
        var nodes = document.querySelectorAll(selectors[index]);
        for (var nodeIndex = 0; nodeIndex < nodes.length; nodeIndex += 1) {
          var node = nodes[nodeIndex];
          if (selectors[index].indexOf('data-dcc-kw') >= 0) node.removeAttribute('data-dcc-kw');
          else if (node.parentNode) node.parentNode.removeChild(node);
        }
      }
    }

    function setOptionalStyle(node, css) {
      if (!node || node.textContent === css) return;
      node.textContent = css;
    }

    // 每次主题/依赖变化都重算一次。返回主题状态是否翻转，供调用方立刻重画节点。
    function syncOptionalStyles() {
      var wasClaude = claudeActive;
      claudeActive = claudeStyleActive();
      armoryActive = armoryActiveNow();
      pocketActive = pocketActiveNow();
      if (!optionalStyleNodes) return claudeActive !== wasClaude;
      setOptionalStyle(optionalStyleNodes.claude, claudeActive ? CSS_CLAUDE : '');
      setOptionalStyle(optionalStyleNodes.armory, armoryActive ? CSS_ARMORY : '');
      setOptionalStyle(optionalStyleNodes.pocket, pocketActive ? CSS_POCKET : '');
      // 图片条右侧原本给主题的像素蟹留了 112px；没启用主题就不留这块空白。
      try {
        var strip = document.querySelector('.dcc-imgstrip[data-dsh-plugin="dsh-connect-credits"]');
        if (strip) {
          strip.style.right = claudeActive ? '' : 'var(--dcc-strip-right,0px)';
        }
      } catch (error) { /* ignore */ }
      if (claudeActive === wasClaude) return false;
      if (!claudeActive) clearThemeHacks();
      else {
        applyModelTags();
        applyKeywordHighlight();
        applyProviderCredits(store.get());
      }
      return true;
    }

    function involvesOptionalNodes(record) {
      var list = [];
      if (record.addedNodes && record.addedNodes.length) list = list.concat(Array.prototype.slice.call(record.addedNodes));
      if (record.removedNodes && record.removedNodes.length) list = list.concat(Array.prototype.slice.call(record.removedNodes));
      for (var index = 0; index < list.length; index += 1) {
        var node = list[index];
        if (!node || node.nodeType !== 1) continue;
        var selector = '.dsh-mcp-quick, .dsh-mcp-fab, .dsh-mcp-menu, [data-mobile-nav], [data-dsh-claude-part], .dsh-claude-model-popover';
        if (node.matches && node.matches(selector)) return true;
        if (node.querySelector && node.querySelector(selector)) return true;
      }
      return false;
    }

    // 一段样式一个 <style>：依赖变化时只改自己的那一段，不重插基础样式。
    function installOptionalStyles(ctx) {
      var roles = ['claude', 'armory', 'pocket'];
      optionalStyleNodes = {};
      for (var index = 0; index < roles.length; index += 1) {
        var node = document.createElement('style');
        node.setAttribute('data-dsh-plugin', 'dsh-connect-credits');
        node.setAttribute('data-dcc-role', roles[index]);
        document.head.appendChild(node);
        optionalStyleNodes[roles[index]] = node;
      }
      syncOptionalStyles();
      var offTheme = null;
      if (ctx && typeof ctx.on === 'function') offTheme = ctx.on('theme/change', function () { syncOptionalStyles(); });
      var observer = typeof MutationObserver === 'function'
        ? new MutationObserver(function (records) {
            for (var index = 0; index < records.length; index += 1) {
              var record = records[index];
              if (record.type === 'attributes') { syncOptionalStyles(); return; }
              if (involvesOptionalNodes(record)) { syncOptionalStyles(); return; }
            }
          })
        : null;
      if (observer) {
        // 极早加载时 body 可能还没建好：先挂 documentElement，等 body 出现再重算。
        observer.observe(document.body || document.documentElement, {
          attributes: true,
          attributeFilter: ['data-dsh-claude-style', 'data-dsh-claude-palette', 'data-mobile-nav'],
          childList: true,
          subtree: true
        });
      }
      window.addEventListener('resize', syncOptionalStyles);
      return function () {
        if (offTheme) offTheme();
        if (observer) observer.disconnect();
        window.removeEventListener('resize', syncOptionalStyles);
        for (var role in optionalStyleNodes) {
          var styleNode = optionalStyleNodes[role];
          if (styleNode && styleNode.parentNode) styleNode.parentNode.removeChild(styleNode);
        }
        optionalStyleNodes = null;
      };
    }

    // 主视图正在看的会话：uiSession.current.value.key。
    // 兜底认 DOM 上的 data-session-id（手机端主视图第一次挂载时 current 可能还是空的）。
    function currentSessionId(ctx) {
      var uiSession = clientService(ctx, 'uiSession');
      var current = uiSession && uiSession.current;
      var value = current && current.value;
      var key = value && (value.key || value.sessionId || value.id);
      if (typeof key === 'string' && key) return key;
      var node = document.querySelector('[data-session-id]');
      var attr = node && node.getAttribute('data-session-id');
      return typeof attr === 'string' && attr ? attr : '';
    }

    function isImageAttachment(attachment) {
      if (!attachment || typeof attachment !== 'object') return false;
      var mediaType = attachment.mediaType;
      return typeof mediaType === 'string' && mediaType.indexOf('image/') === 0;
    }

    // 深搜一个事件对象里的图片块。块形状只有两种（sc_client.js attachmentRefsIn 的判据）：
    // {type:'image', attachment} 与 {type:'file', attachment:{mediaType:'image/…'}}。
    // 别处出现的 attachment 不是正文图，跳过——不然会给工具输入里的附件也出缩略图。
    function collectImageAttachments(value, depth, state, sink) {
      if (!value || typeof value !== 'object') return;
      if (state.visits >= state.max || depth > 8) return;
      state.visits += 1;
      if (state.seen.has(value)) return;
      state.seen.add(value);
      if (Array.isArray(value)) {
        for (var index = 0; index < value.length; index += 1) {
          collectImageAttachments(value[index], depth + 1, state, sink);
        }
        return;
      }
      if (value.type === 'image' && value.attachment && typeof value.attachment === 'object') {
        if (value.attachment.attachmentId) sink.push(value.attachment);
        return;
      }
      if (value.type === 'file' && isImageAttachment(value.attachment)) {
        sink.push(value.attachment);
        return;
      }
      var keys = Object.keys(value);
      for (var index2 = 0; index2 < keys.length; index2 += 1) {
        if (keys[index2] === 'attachment') continue;
        var child = value[keys[index2]];
        if (child && typeof child === 'object') collectImageAttachments(child, depth + 1, state, sink);
      }
    }

    // 会话事件窗口：session.eventSource.getSnapshot() → {entries:[{event}], revision}。
    function sessionEventSource(ctx, sessionId) {
      var sessions = clientService(ctx, 'sessions');
      if (!sessions || typeof sessions.binding !== 'function') return null;
      var binding = null;
      try {
        binding = sessions.binding(sessionId);
      } catch (error) {
        return null;
      }
      var session = binding && (binding.session || binding);
      return session && session.eventSource ? session.eventSource : null;
    }

    // 从窗口里倒着扫（最新在前），按 attachmentId 去重，最多 IMAGE_STRIP_LIMIT 张。
    //
    // 预算按「每条事件」和「整次重扫」两级给：只给一个全局预算时，靠前的几条大消息
    // 就能把它吃光（实测 960 条窗口、一条 6000 额度只够扫最近一小段，8 张图只出 2 张）。
    // 单条封顶保证一条超大消息不会饿死别的，全局封顶保证整次重扫有上界（实测 3000 条
    // 窗口扫满 30 张约 5ms，而重扫只在 revision 变化时发生）。
    var IMAGE_SCAN_ENTRY_VISITS = 4000;
    var IMAGE_SCAN_TOTAL_VISITS = 40000;

    function imageAttachmentsFromSnapshot(snapshot) {
      var entries = (snapshot && snapshot.entries) || [];
      var seen = new Set();
      var spent = 0;
      var out = [];
      var known = new Set();
      for (var index = entries.length - 1; index >= 0 && out.length < IMAGE_STRIP_LIMIT; index -= 1) {
        if (spent >= IMAGE_SCAN_TOTAL_VISITS) break;
        var entry = entries[index];
        var sink = [];
        var state = { visits: 0, max: IMAGE_SCAN_ENTRY_VISITS, seen: seen };
        collectImageAttachments(entry && entry.event ? entry.event : entry, 0, state, sink);
        spent += state.visits;
        for (var index2 = sink.length - 1; index2 >= 0; index2 -= 1) {
          var attachment = sink[index2];
          var id = String(attachment.attachmentId);
          if (known.has(id)) continue;
          known.add(id);
          out.push(attachment);
          if (out.length >= IMAGE_STRIP_LIMIT) break;
        }
      }
      return out;
    }

    // 兜底：自己向宿主要字节再拼 blob URL（旧宿主没有 uiConversation.imageUrl 时）。
    function readAttachmentBlobUrl(ctx, sessionId, attachment) {
      var sessions = clientService(ctx, 'sessions');
      var binding = null;
      try {
        binding = sessions && typeof sessions.binding === 'function' ? sessions.binding(sessionId) : null;
      } catch (error) {
        binding = null;
      }
      var session = binding && (binding.session || binding);
      if (!session || typeof session.readAttachment !== 'function') return Promise.resolve('');
      return Promise.resolve(session.readAttachment(attachment)).then(function (result) {
        var value = result && result.value;
        var bytes = value && value.data;
        if (!value || !bytes) return '';
        if (typeof bytes === 'string') {
          var binary = atob(bytes);
          var array = new Uint8Array(binary.length);
          for (var index = 0; index < binary.length; index += 1) array[index] = binary.charCodeAt(index);
          bytes = array;
        }
        return URL.createObjectURL(new Blob([bytes], { type: value.mediaType || attachment.mediaType || 'image/png' }));
      });
    }

    // 取可显示的 URL：优先 uiConversation.imageUrl（会话内缓存，同一张只取一次），
    // 失败再退回自己拼 blob。
    function attachmentUrl(ctx, sessionId, attachment, cache) {
      var id = String(attachment.attachmentId);
      if (cache[id]) return Promise.resolve(cache[id]);
      var uiConversation = clientService(ctx, 'uiConversation');
      var promise;
      if (uiConversation && typeof uiConversation.imageUrl === 'function') {
        promise = Promise.resolve()
          .then(function () { return uiConversation.imageUrl(sessionId, attachment); })
          .catch(function () { return readAttachmentBlobUrl(ctx, sessionId, attachment); });
      } else {
        promise = readAttachmentBlobUrl(ctx, sessionId, attachment);
      }
      return promise.then(function (url) {
        if (url) cache[id] = url;
        return url || '';
      }).catch(function () {
        return '';
      });
    }

    function mountSessionImages(ctx) {
      var strip = null;
      var renderedKey = '';
      var revisionKey = '';
      var cachedRefs = [];
      var cache = Object.create(null);
      var disposed = false;
      var pending = false;
      // 事件窗口是有界的：图会随着历史滚动「滚出窗口」。用户已经看到过的那条不能
      // 因为窗口挪动就消失，所以按会话记一份「最近一次看到的清单」。
      var lastGoodSession = '\u0000none';
      var lastGoodRefs = [];
      var unsubscribe = null;
      var unsubscribedSession = '';

      function detach() {
        if (strip && strip.parentNode) strip.parentNode.removeChild(strip);
        strip = null;
        renderedKey = '';
        // 新条子是空白的，位移得重算一遍（否则会沿用上一根条子的 --dcc-strip-lift）。
        lastLift = -1;
      }

      function bindSource(sessionId) {
        if (sessionId === unsubscribedSession) return;
        unsubscribedSession = sessionId;
        if (typeof unsubscribe === 'function') {
          try { unsubscribe(); } catch (error) { /* ignore */ }
        }
        unsubscribe = null;
        try {
          var source = sessionId ? sessionEventSource(ctx, sessionId) : null;
          if (source && typeof source.subscribe === 'function') {
            unsubscribe = source.subscribe(function () { schedule(); });
          }
        } catch (error) {
          unsubscribe = null;
        }
      }

      // 图片条挂哪儿：跟着蟹走。蟹（dsh-claude-style 的 mascot）挂在 composerStack 上，
      // 靠 bottom:100% 让底边落在 stack 顶、也就是 card 上沿之外那条横带；图片条若挂在
      // card 里，底边只到 card 顶，正好横跨 card 顶部的任务行/附件区 —— 视觉上就成了
      // 「图片压住任务列表」。同一宿主才有同一个高度带，所以宿主按优先级取：
      // 蟹的 stack 锚点 → 蟹的 panel 锚点 → 向上找 _composerStack 祖先 → 退化到卡片。
      // claude 主题以上面这套为准，一行都不改。
      // 默认主题（!claudeActive）改挂宿主的 composer dock slot：
      // [data-composer-dock] 是 conversation.composer.dock 的固定容器，就在输入卡片下方，
      // 活动/用量胶囊那一排。之前挂 .timeline-dock（进度条容器）会夹在进度条和输入
      // 工具条中间，看着像图标列被挤歪；放到这个 slot 里就是宿主预留的周边控件区。
      // 找不到 slot 时才退回卡片（老宿主兜底）。
      function stripHost() {
        var card = document.querySelector('[data-composer-card="true"]');
      // 默认主题：挂进宿主的 conversation.input.dock slot（目标条 + 进度条那一列），
      // 排在它们最前面 —— 图片条就落在红框那两块的上方。这个 slot 的稳定钩子是
      // [data-slot="conversation.input.dock"]（宿主渲染在 slot 容器上）。
      // 老宿主没有这个钩子时退回 timeline-dock / 卡片。
      if (!claudeActive) {
          return document.querySelector('[data-slot="conversation.input.dock"]')
            || document.querySelector('.timeline-dock')
            || card;
        }
        var anchor = document.querySelector('[data-dsh-claude-crab-anchor="stack"]')
          || document.querySelector('[data-dsh-claude-crab-anchor="panel"]');
        if (anchor) return anchor;
        if (card && card.parentElement) {
          var up = card.parentElement.closest('[class$="_composerStack"]');
          if (up) return up;
        }
        return card;
      }

      // 图条对齐的基准盒子：默认主题取进度条本体（.timeline-dock-bar），
      // 拿不到才退回 composer 卡片。图条与它左右对齐、底部留同样宽的间距，
      // 看起来就像进度条自己多出一行。
      function stripAlignBox(host) {
        var bar = document.querySelector('.timeline-dock-bar');
        if (bar && host.contains(bar)) {
          var box = bar.getBoundingClientRect();
          if (box.width > 0) return box;
        }
        var card = document.querySelector('[data-composer-card="true"]');
        return card ? card.getBoundingClientRect() : null;
      }

      // 图条与进度条的间距，取「进度条卡片底部 → 输入框顶部」那段间距（实测 6px）。
      // 量不到或数值离谱时退回 6px，和宿主默认间距一致。
      var DEFAULT_STRIP_GAP = 6;
      function stripGap() {
        var bar = document.querySelector('.timeline-dock-bar');
        var card = document.querySelector('[data-composer-card="true"]');
        if (!bar || !card) return DEFAULT_STRIP_GAP;
        var gap = Math.round(card.getBoundingClientRect().top - bar.getBoundingClientRect().bottom);
        return gap >= 0 && gap <= 40 ? gap : DEFAULT_STRIP_GAP;
      }

      function ensureStrip() {
        var host = stripHost();
        if (!host) { strip = null; return null; }
        if (!strip) {
          strip = document.createElement('div');
          strip.className = 'dcc-imgstrip';
          strip.setAttribute('data-dsh-plugin', 'dsh-connect-credits');
          lastLift = -1;
          // 宿主自己带 pointerdown（拖拽 / 选工作区），条子里的横向滚动与点按都要隔离掉。
          strip.addEventListener('pointerdown', function (event) {
            if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
          });
        }
        // 横向夹回卡片内沿：宿主可能比卡片左右各宽一圈（composerStack 的
        // --dsh-composer-side-clearance，实测 16px）。裸用 left:0 / right:112px 的话，
        // 条子左端会跑到卡片左沿之外、缩略图被屏幕边裁掉。这里每轮用实测 rect 写两个
        // 偏移变量，宿主就是卡片时两值都是 0，等价于原来的 left:0 / right:112px。
        try {
          var hb = host.getBoundingClientRect();
          var ab = stripAlignBox(host);
          if (ab) {
            strip.style.setProperty('--dcc-strip-left', Math.max(0, Math.round(ab.left - hb.left)) + 'px');
            strip.style.setProperty('--dcc-strip-right', Math.max(0, Math.round(hb.right - ab.right)) + 'px');
          }
        } catch (error) { /* ignore */ }
        // 只有浮层变体（claude-style）需要宿主当定位祖先；默认主题的 dock/card 变体
        // 走正常流，不该给宿主强加 relative，避免改变它自己的布局。
        try {
          if (claudeActive && window.getComputedStyle(host).position === 'static') host.style.position = 'relative';
        } catch (error) { /* ignore */ }
        // claude 主题走浮层（照旧）。默认主题：conversation.input.dock slot 走 dock，
        // 老宿主找不到 slot 退回 timeline-dock 时仍走 card 变体。
        var docked = !claudeActive && !!host.closest('[data-slot="conversation.input.dock"]');
        strip.setAttribute('data-dcc-strip-layout', claudeActive ? 'float' : (docked ? 'dock' : 'card'));
        if (!claudeActive && !docked) strip.style.setProperty('--dcc-strip-gap', stripGap() + 'px');
        else strip.style.removeProperty('--dcc-strip-gap');
        if (strip.parentNode !== host || host.firstChild !== strip) host.insertBefore(strip, host.firstChild);
        return strip;
      }

      // 任务清单（dsh-task-progress）是 `position:fixed` 贴在右下角的一层浮层
      // （`.dtp-overlay`，bottom:96px，z-index:900），而图条是从 composer 卡片上沿
      // 往外浮的。手机上两者正好撞在同一个高度：小样压着任务卡片的标题行，看着像坏了。
      // 所以清单在时把图条整体抬到它上面；桌面上两者能左右并排就不动。
      var TASK_OVERLAY_GAP = 8;
      // -1 表示「还没算过」：新条子必须无条件写一次，否则沿用上一根条子的旧位移。
      var lastLift = -1;

      function stripLift(card, node) {
        var cardTop = card.getBoundingClientRect().top;
        var stripBox = node.getBoundingClientRect();
        var lift = 0;
        var overlays = document.querySelectorAll('.dtp-overlay');
        // dsh-task-progress 没装 / 没展开时一个浮层都没有，图条保持原位即可。
        if (overlays.length === 0) return 0;
        for (var index = 0; index < overlays.length; index += 1) {
          var box = overlays[index].getBoundingClientRect();
          if (box.height <= 0 || box.width <= 0) continue;
          // 水平方向能并排（桌面：图条靠左、清单靠右）就不该动，否则会白抬一段空白。
          if (box.right <= stripBox.left || box.left >= stripBox.right) continue;
          // 清单跑到输入框下面去了（折叠/贴边），那它已经不在图条这条带上，也不该抬。
          var delta = cardTop - box.top + TASK_OVERLAY_GAP;
          if (delta > lift) lift = delta;
        }
        if (lift <= 0) return 0;
        // 抬出屏幕等于把图条弄丢：宁可压回去一点，也不能整条看不见。
        var stripHeight = node.offsetHeight || 44;
        var most = cardTop - stripHeight - 9;
        return Math.min(lift, Math.max(0, most));
      }

      function applyStripLift(card, node) {
        var lift = stripLift(card, node);
        // 每 1.5s 都写一次同样的值等于白让浏览器跟着重排；只在真变了才写。
        if (lift === lastLift) return;
        lastLift = lift;
        node.style.setProperty('--dcc-strip-lift', lift + 'px');
      }

      // dock 变体：把图条夹到目标条 / 进度条同一列。
      // 关键：不能拿 slot 容器当基准 —— 它是 display:contents，rect 全 0，
      // 会把锚点的绝对 left（实测 312px）当成左边距写进去，图条被推到最右。
      // 改用图条自身 rect 与锚点 rect 的增量自校正：当前偏移已经算在 rect 里，
      // 差多少补多少，天然收敛；抽屉开合 / 窗口缩放后下一轮自动跟上。
      // 必须在 node.style.display = 'flex' 之后调用，否则 rect 为 0。
      function alignDockStrip(node) {
        if (claudeActive) return;
        // 锚点必须取「可见的卡片本体」，不能取外层全宽容器：
        // .timeline-dock 是通栏容器，真正画出来的进度卡是内部的 .timeline-dock-bar，
        // 它左右各内缩一圈（实测 312..1241 vs 437..1117）。若对齐外层容器，
        // 图条就会比进度卡更宽、左沿更靠左 —— 正是用户反馈的「比它宽/靠左」。
        // querySelector 按文档顺序返回，不能靠选择器书写顺序表达优先级，所以逐个试。
        // 两个卡都没有时（新会话、还没开始任务）退到输入框卡片：
        // 否则图条会保持 slot 全宽，比输入框更宽、左右都超出去。
        var alignEl = document.querySelector('[data-goal-bar]')
          || document.querySelector('.timeline-dock-bar')
          || document.querySelector('.timeline-dock');
        var alignBox = alignEl && alignEl.getBoundingClientRect();
        if (!alignBox || alignBox.width <= 0) {
          var cardEl = document.querySelector('[data-composer-card="true"]');
          alignBox = cardEl ? cardEl.getBoundingClientRect() : null;
        }
        if (!alignBox || alignBox.width <= 0) return;
        // 用 slot 的可见祖先（composerStack）当容器基准：它是真实块级元素，
        // rect 可靠。图条 margin 用「会话区 left - 容器 left」这种绝对差，
        // 每轮直接覆盖写，不累加、不依赖图条自身当前 rect。
        var container = document.querySelector('[data-slot="conversation.input.dock"]');
        while (container && container.getBoundingClientRect().width <= 0) container = container.parentElement;
        if (!container) return;
        var containerBox = container.getBoundingClientRect();
        var left = Math.max(0, Math.round(alignBox.left - containerBox.left));
        var right = Math.max(0, Math.round(containerBox.right - alignBox.right));
        node.style.setProperty('--dcc-dock-left', left + 'px');
        node.style.setProperty('--dcc-dock-right', right + 'px');
      }


      // 页面内看图：一层全屏遮罩 + 原图，点遮罩 / 按 Esc / 点关闭按钮收起。
      // 用 document.body 上的单例节点，切换会话、卡片重建都不会留下孤儿。
      // 多张图时支持左右切换：手机上左右滑，桌面上按 ← → 或点两侧箭头。
      var viewer = null;
      var viewerItems = [];
      var viewerIndex = 0;
      var viewerSession = '';
      var viewerImg = null;
      var viewerCount = null;
      var viewerPrev = null;
      var viewerNext = null;
      // 底部胶片条里的 <img>，和 viewerItems 一一对应，用来同步高亮。
      var viewerStrip = null;
      var viewerThumbs = [];
      // 滑完手指抬起时浏览器还会补一个 click，别让那一下把大图关掉。
      var viewerSwiped = false;

      function closeViewer() {
        // 先把 DOM 里的残留层全清掉：热更新会把模块变量重置成 null，
        // 那时旧层就成了孤儿，只看 viewer 变量会漏掉、新层叠在旧层上。
        var stray = document.querySelectorAll('.dcc-imgview[data-dsh-plugin="dsh-connect-credits"]');
        for (var vi = 0; vi < stray.length; vi += 1) {
          if (stray[vi].parentNode) stray[vi].parentNode.removeChild(stray[vi]);
        }
        if (!viewer) {
          closeImageMenu();
          document.removeEventListener('keydown', onViewerKey, true);
          return;
        }
        closeImageMenu();
        if (viewer.parentNode) viewer.parentNode.removeChild(viewer);
        viewer = null;
        viewerItems = [];
        viewerImg = null;
        viewerCount = null;
        viewerPrev = null;
        viewerNext = null;
        viewerStrip = null;
        viewerThumbs = [];
        viewerSwiped = false;
        document.removeEventListener('keydown', onViewerKey, true);
      }

      // 给 <img> 换地址的统一入口：先摘掉 data-ready，等 load 回来再挂上。
      // 直接改 src 的话，从赋值到解码完成之间浏览器会先画一个破图占位（alt 文字 + 图标），
      // 在深色遮罩上闪一下很明显。CSS 里 data-ready 之前一律透明，就不会看到那一帧。
      function setImageSrc(img, url) {
        if (!img) return;
        img.removeAttribute('data-ready');
        img.src = url;
      }

      // 懒取：缩略图没被点过的那几张，进查看层时才向宿主要 URL。
      // 拿到后主图和底部小样一起补上，别让小样一直是空框。
      function viewerSrcAt(index) {
        var item = viewerItems[index];
        if (!item) return '';
        if (item.src) return item.src;
        attachmentUrl(ctx, viewerSession, item.attachment, cache).then(function (url) {
          if (!url) return;
          item.src = url;
          if (viewer && viewerIndex === index && viewerImg) setImageSrc(viewerImg, url);
          var thumb = viewerThumbs[index];
          if (thumb) setImageSrc(thumb, url);
        });
        return '';
      }

      function paintViewer() {
        if (!viewer || !viewerImg) return;
        var total = viewerItems.length;
        var item = viewerItems[viewerIndex];
        viewerImg.alt = (item && item.attachment && item.attachment.name) || t('image.session');
        var src = viewerSrcAt(viewerIndex);
        if (src) setImageSrc(viewerImg, src);
        else { viewerImg.removeAttribute('data-ready'); viewerImg.removeAttribute('src'); }
        if (viewerCount) {
          viewerCount.textContent = total > 1 ? (viewerIndex + 1) + ' / ' + total : '';
        }
        var many = total > 1;
        if (viewerPrev) viewerPrev.hidden = !many || viewerIndex === 0;
        if (viewerNext) viewerNext.hidden = !many || viewerIndex === total - 1;
        // 胶片条高亮跟着走，当前那张亮起来，其余压暗。
        for (var thumbIndex = 0; thumbIndex < viewerThumbs.length; thumbIndex += 1) {
          var thumb = viewerThumbs[thumbIndex];
          if (!thumb) continue;
          if (thumbIndex === viewerIndex) thumb.setAttribute('data-active', 'true');
          else thumb.removeAttribute('data-active');
        }
        if (viewerStrip && many) {
          var active = viewerThumbs[viewerIndex];
          if (active && typeof active.scrollIntoView === 'function') {
            // 图多到横向溢出时，把当前小样滚进可视区（别用 smooth，翻页快时会拖影）。
            try { active.scrollIntoView({ block: 'nearest', inline: 'center' }); } catch (error) { /* ignore */ }
          }
        }
      }

      function stepViewer(delta) {
        if (!viewer) return;
        var next = viewerIndex + delta;
        if (next < 0 || next >= viewerItems.length) return;
        viewerIndex = next;
        paintViewer();
      }

      function onViewerKey(event) {
        if (!event) return;
        if (event.key === 'Escape') {
          // 先收菜单：Esc 在菜单开着时只关菜单，别一下把大图也关了。
          if (closeImageMenu()) return;
          closeViewer();
          return;
        }
        if (event.key === 'ArrowLeft') { stepViewer(-1); return; }
        if (event.key === 'ArrowRight') { stepViewer(1); }
      }

      // === 复制 / 下载 ===
      // 大图是 blob: 地址，宿主的默认右键菜单对它常常是灰的（「复制图片」不可用），
      // 所以这里自己做一份菜单：读 blob → 转 PNG → 写系统剪贴板 / 触发下载。

      var imageMenu = null;
      var toastTimer = 0;

      function showToast(text) {
        var node = document.querySelector('.dcc-imgtoast[data-dsh-plugin="dsh-connect-credits"]');
        if (!node) {
          node = document.createElement('div');
          node.className = 'dcc-imgtoast';
          node.setAttribute('data-dsh-plugin', 'dsh-connect-credits');
          document.body.appendChild(node);
        }
        node.textContent = text;
        node.setAttribute('data-on', 'true');
        if (toastTimer) window.clearTimeout(toastTimer);
        toastTimer = window.setTimeout(function () {
          node.removeAttribute('data-on');
        }, 1600);
      }

      function closeImageMenu() {
        if (!imageMenu) return false;
        if (imageMenu.parentNode) imageMenu.parentNode.removeChild(imageMenu);
        imageMenu = null;
        document.removeEventListener('pointerdown', onMenuOutside, true);
        return true;
      }

      function onMenuOutside(event) {
        if (imageMenu && event && imageMenu.contains(event.target)) return;
        closeImageMenu();
      }

      // 读字节：blob: 直接 fetch，http(s) 也走 fetch（同源/宿主的图都允许）。
      function loadImageBlob(src) {
        return fetch(src).then(function (response) {
          if (!response.ok) throw new Error('HTTP ' + response.status);
          return response.blob();
        });
      }

      // 剪贴板只稳定接受 image/png：别的格式先画到 canvas 再导出 PNG。
      function toPngBlob(blob) {
        if (blob.type === 'image/png') return Promise.resolve(blob);
        return new Promise(function (resolve, reject) {
          var url = URL.createObjectURL(blob);
          var image = new Image();
          image.onload = function () {
            try {
              var canvas = document.createElement('canvas');
              canvas.width = image.naturalWidth || image.width;
              canvas.height = image.naturalHeight || image.height;
              canvas.getContext('2d').drawImage(image, 0, 0);
              canvas.toBlob(function (png) {
                URL.revokeObjectURL(url);
                if (png) resolve(png);
                else reject(new Error('toBlob failed'));
              }, 'image/png');
            } catch (error) {
              URL.revokeObjectURL(url);
              reject(error);
            }
          };
          image.onerror = function () {
            URL.revokeObjectURL(url);
            reject(new Error('decode failed'));
          };
          image.src = url;
        });
      }

      function copyImage(src) {
        if (!src) return;
        loadImageBlob(src).then(toPngBlob).then(function (png) {
          if (!navigator.clipboard || typeof window.ClipboardItem !== 'function') {
            throw new Error('clipboard unavailable');
          }
          return navigator.clipboard.write([new window.ClipboardItem({ 'image/png': png })]);
        }).then(function () {
          showToast(t('image.copied'));
        }).catch(function () {
          showToast(t('image.copyFailed'));
        });
      }

      function downloadImage(src, name) {
        if (!src) return;
        var fallback = 'image-' + Date.now() + '.png';
        var filename = String(name || fallback).replace(/[\\/:*?"<>|]/g, '_');
        if (!/\.[a-z0-9]{2,5}$/i.test(filename)) filename += '.png';
        // 用 <a download>：blob: 地址能直接落盘，不需要额外权限。
        var link = document.createElement('a');
        link.href = src;
        link.download = filename;
        link.rel = 'noopener';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showToast(t('image.downloadStarted'));
      }

      function openImageMenu(x, y, src, name) {
        closeImageMenu();
        var menu = document.createElement('div');
        menu.className = 'dcc-imgmenu';
        menu.setAttribute('data-dsh-plugin', 'dsh-connect-credits');
        var copy = document.createElement('button');
        copy.type = 'button';
        copy.textContent = t('image.copy');
        copy.addEventListener('click', function () {
          closeImageMenu();
          copyImage(src);
        });
        var save = document.createElement('button');
        save.type = 'button';
        save.textContent = t('image.download');
        save.addEventListener('click', function () {
          closeImageMenu();
          downloadImage(src, name);
        });
        menu.appendChild(copy);
        menu.appendChild(save);
        document.body.appendChild(menu);
        // 贴边时翻到指针另一侧，别让菜单出屏。
        var box = menu.getBoundingClientRect();
        var left = x;
        var top = y;
        if (left + box.width > window.innerWidth - 8) left = Math.max(8, window.innerWidth - box.width - 8);
        if (top + box.height > window.innerHeight - 8) top = Math.max(8, window.innerHeight - box.height - 8);
        menu.style.left = left + 'px';
        menu.style.top = top + 'px';
        imageMenu = menu;
        // 点别处收菜单（capture 阶段，先于查看层的 click 处理）。
        window.setTimeout(function () {
          document.addEventListener('pointerdown', onMenuOutside, true);
        }, 0);
      }

      function currentViewerName() {
        var item = viewerItems[viewerIndex];
        return (item && item.attachment && item.attachment.name) || '';
      }

      // 插入输入框 = 把这张图当成「用户拖进来的文件」交给 composer。
      //
      // 早先的做法是冒充一次粘贴（派发 ClipboardEvent）。宿主并没有在 document 上挂 paste
      // 监听：粘贴是编辑器命令层（registerCommand(keymap.paste)）在处理，只有事件真正落在
      // 编辑器内容区才会被消费。所以那条路在 Electron/Windows 下必然落空——这就是「插入失败」。
      //
      // 宿主收文件只有两条纯 DOM 的路，都能被程序化触发：
      //  1) document 上的拖放监听（installDocumentDropEvents）：dataTransfer.types 含 "Files"
      //     就调 onAddFiles(files)，并且自己 preventDefault。
      //  2) composer 里的隐藏 <input type="file" multiple>：onChange 里把 files 交给同一个
      //     intakeFiles。
      // 两条路都汇到 intakeFiles，那里做类型/大小校验后真正挂到草稿上，所以校验也由宿主负责。
      // 判断成没成：drop 事件被 preventDefault（dispatchEvent 返回 false），或 file input 能被赋值。
      function composerDropTarget() {
        var card = document.querySelector('[data-composer-card="true"]') || document.querySelector('[data-composer-card]');
        return card || document;
      }

      function buildImageTransfer(blob, filename) {
        var data = new window.DataTransfer();
        data.items.add(new File([blob], filename, { type: blob.type || 'image/png' }));
        return data;
      }

      // 走宿主在 document 上装的那套拖放监听。它只认 dataTransfer.types 里的 "Files"，
      // 拿到文件后在 onDrop 里 preventDefault 并交给 intakeFiles —— 所以「有没有被
      // preventDefault」正好是「宿主收没收下」的判据。
      function tryDropImage(data) {
        if (typeof window.DragEvent !== 'function') return false;
        var target = composerDropTarget();
        var drop;
        try {
          var transfer = { bubbles: true, cancelable: true, dataTransfer: data };
          target.dispatchEvent(new window.DragEvent('dragenter', transfer));
          target.dispatchEvent(new window.DragEvent('dragover', transfer));
          drop = new window.DragEvent('drop', transfer);
        } catch (e) {
          return false; // 这两个只是让宿主进入 drag 状态，构造不出来就整体退兜底
        }
        return !target.dispatchEvent(drop);
      }

      // 拖放没被接住时退回到 composer 里那个隐藏的 file input。
      // 注意 assign 到 input.files 在 Chrome 里对 FileList 是只读的，只能用 DataTransfer
      // 造出来的 files 整个赋过去——这正是上面 buildImageTransfer 的产物。
      function tryPickImage(data) {
        var card = composerDropTarget();
        var input = card.querySelector ? card.querySelector('input[type="file"]') : null;
        if (!input) input = document.querySelector('input[type="file"]');
        if (!input || input.disabled) return false;
        try {
          input.files = data.files;
        } catch (e) {
          return false;
        }
        if (!input.files || input.files.length === 0) return false;
        input.dispatchEvent(new Event('change', { bubbles: true }));
        return true;
      }

      // 把光标送回输入框：宿主用的是 Lexical（contenteditable），找不到再退 textarea。
      function focusComposer() {
        var card = document.querySelector('[data-composer-card="true"]');
        if (!card) return false;
        var editor = card.querySelector('[contenteditable="true"]') || card.querySelector('textarea');
        if (!editor) return false;
        try {
          if (typeof editor.focus === 'function') editor.focus({ preventScroll: true });
          if (editor.tagName !== 'TEXTAREA') {
            // 光标落到最后一段的末尾：直接选编辑器根节点会把插入点放到段落外面，
            // Lexical 认为那不在内容里，用户还得再点一下才打得出字。
            var block = editor.lastElementChild || editor;
            var selection = window.getSelection && window.getSelection();
            if (selection && typeof document.createRange === 'function') {
              var range = document.createRange();
              range.selectNodeContents(block);
              range.collapse(false);
              selection.removeAllRanges();
              selection.addRange(range);
            }
          }
        } catch (error) { /* 拿不到焦点就算了，不打断插入 */ }
        return true;
      }

      // 宿主 reject 时也会 preventDefault（它只是拦下浏览器默认的「打开文件」行为），
      // 所以 preventDefault 只能证明「有人接了」，不能证明「真挂上去了」。
      // 更要紧的是：宿主在 locked / machineBusy（正在生成、正在提交）时，onDrop 先
      // preventDefault，才进 intakeFiles，而 intakeFiles 第一行就直接 return ——
      // 事件被接住、文件却没挂上。只看返回值会把这种「静默拒绝」报成成功。
      // 所以真正的判据只有一条：composer 附件栏里的图片项有没有变多。
      // 宿主类名是哈希过的（形如 .yTDIAG_imageItem），按后缀匹配才稳；
      // 插件自己的小样叫 .dcc-imgstrip-thumb，不会混进来。
      function composerAttachmentCount() {
        return document.querySelectorAll('[class*="_imageItem"]').length;
      }

      // 轮询等附件栏长出一张：上传要过一拍，同步读一定读不到。
      function waitForAttachmentGain(before, timeoutMs, done) {
        var startedAt = Date.now();
        (function poll() {
          if (disposed) { done(false); return; }
          if (composerAttachmentCount() > before) { done(true); return; }
          if (Date.now() - startedAt >= timeoutMs) { done(false); return; }
          window.setTimeout(poll, 120);
        })();
      }

      function safeTry(fn, data) {
        try {
          return !!fn(data);
        } catch (error) {
          return false;
        }
      }

      // 看图里当前这张的地址：小样点过就有 item.src，没点过（懒取）就现取一次。
      // 以前这里直接 `viewerSrcAt(i) || 大图 src` 同步取值，都在解码中时拿到空串，
      // 于是整个插入静默不动 —— 界面上就是「点了没反应」。
      // 必须在 closeViewer 之前调用：它会清空 viewerItems 和 viewerSession。
      function viewerSrcPromise(index, shownUrl) {
        if (shownUrl) return Promise.resolve(shownUrl);
        var item = viewerItems[index];
        if (!item) return Promise.resolve('');
        if (item.src) return Promise.resolve(item.src);
        var session = viewerSession;
        return attachmentUrl(ctx, session, item.attachment, cache).then(function (url) {
          if (!url) return '';
          item.src = url;
          return url;
        }).catch(function () { return ''; });
      }

      function insertIntoComposer(src, name) {
        var filename = String(name || '').replace(/[\\/:*?"<>|]/g, '_');
        if (!filename) filename = 'image-' + Date.now() + '.png';
        if (!/\.[a-z0-9]{2,5}$/i.test(filename)) filename += '.png';
        var start = src && typeof src.then === 'function' ? src : Promise.resolve(src || '');
        start.then(function (url) {
          if (!url) throw new Error('no-src');
          return loadImageBlob(url);
        }).then(function (blob) {
          if (typeof window.DataTransfer !== 'function') throw new Error('unsupported');
          var before = composerAttachmentCount();
          var data = buildImageTransfer(blob, filename);
          var accepted = safeTry(tryDropImage, data);
          // 事件被接住（preventDefault）就只等它落地：再补一次 file input 会插两张。
          // 没被接住才说明这套宿主没装 document 拖放监听，退到隐藏 file input。
          if (accepted) {
            waitForAttachmentGain(before, 1500, function (landed) {
              if (landed) {
                showToast(t('image.inserted'));
              } else {
                // 派发成功却一直没挂上：宿主的 intakeFiles 这会儿不收（生成中 / 提交中），
                // 它自己会弹原因，这里只说清楚状态，别让人以为点坏了。
                showToast(t('image.insertRejected'));
              }
              focusComposer();
            });
            return;
          }
          var picked = safeTry(tryPickImage, data);
          if (!picked) {
            showToast(t('image.insertFailed'));
            focusComposer();
            return;
          }
          waitForAttachmentGain(before, 1500, function (landedByPick) {
            showToast(landedByPick ? t('image.inserted') : t('image.insertRejected'));
            focusComposer();
          });
        }).catch(function () {
          showToast(t('image.insertFailed'));
          focusComposer();
        });
      }

      function openViewer(items, index, sessionId) {
        closeViewer();
        viewerItems = items.slice();
        // index 可能来自闭包捕获不到的位置（早先 IIFE 少传一个参数，导致 NaN，
        // 底部计数显示成「NaN / 2」、图也定位不到）：非有限值一律回落到第一张。
        var start = typeof index === 'number' && isFinite(index) ? Math.floor(index) : 0;
        viewerIndex = Math.max(0, Math.min(start, viewerItems.length - 1));
        viewerSession = sessionId || '';
        var layer = document.createElement('div');
        layer.className = 'dcc-imgview';
        layer.setAttribute('data-dsh-plugin', 'dsh-connect-credits');
        // 主图和「插入输入框」按钮同在一个纵向 stage 里：按钮自然落在图片下方，
        // 图片多大、占多高都由它自己决定，不用绝对定位去猜落点。
        var stage = document.createElement('div');
        stage.className = 'dcc-imgview-stage';
        layer.appendChild(stage);
        var full = document.createElement('img');
        full.alt = t('image.session');
        // 解码完成才让它现身；加载失败就留一个空遮罩，别挂个破图在那儿。
        full.addEventListener('load', function () { full.setAttribute('data-ready', 'true'); });
        full.addEventListener('error', function () { full.removeAttribute('data-ready'); });
        stage.appendChild(full);
        var count = document.createElement('div');
        count.className = 'dcc-imgview-count';
        layer.appendChild(count);
        // 底部胶片条：整组图的小样，点哪张跳哪张。只有一张图时不建，省得挡视线。
        var strip = null;
        var thumbs = [];
        // 先把数组挂上去：viewerSrcAt 是异步回调里补图，回调回来时必须找得到小样节点。
        viewerThumbs = thumbs;
        if (viewerItems.length > 1) {
          strip = document.createElement('div');
          strip.className = 'dcc-imgview-strip';
          strip.setAttribute('data-dsh-plugin', 'dsh-connect-credits');
          for (var thumbIndex = 0; thumbIndex < viewerItems.length; thumbIndex += 1) {
            (function (position) {
              var thumb = document.createElement('img');
              thumb.alt = (viewerItems[position].attachment && viewerItems[position].attachment.name) || t('image.sessionN', { n: position + 1 });
              thumb.loading = 'lazy';
              thumb.decoding = 'async';
              thumb.addEventListener('load', function () { thumb.setAttribute('data-ready', 'true'); });
              thumb.addEventListener('error', function () {
                // 单张取不到就从小样里退场，别在条子里留一个破图方框。
                thumb.removeAttribute('data-ready');
                thumb.style.display = 'none';
              });
              if (viewerItems[position].src) setImageSrc(thumb, viewerItems[position].src);
              else viewerSrcAt(position);
              thumb.addEventListener('click', function (event) {
                if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
                if (!viewer) return;
                viewerIndex = position;
                paintViewer();
              });
              strip.appendChild(thumb);
              thumbs.push(thumb);
            })(thumbIndex);
          }
          layer.appendChild(strip);
        }
        // 左右翻页按钮贴图片两侧、垂直居中：点图翻页是看图最直觉的位置，
        // 操作行只留「插入 / 关闭」。
        var prev = document.createElement('button');
        prev.type = 'button';
        prev.className = 'dcc-imgview-nav dcc-imgview-prev';
        prev.setAttribute('aria-label', t('image.prev'));
        prev.textContent = '‹';
        layer.appendChild(prev);
        var next = document.createElement('button');
        next.type = 'button';
        next.className = 'dcc-imgview-nav dcc-imgview-next';
        next.setAttribute('aria-label', t('image.next'));
        next.textContent = '›';
        layer.appendChild(next);
        // 两个操作并排放在图片下方：插入是主操作（主题色），关闭低调跟在右边。
        var actions = document.createElement('div');
        actions.className = 'dcc-imgview-actions';
        stage.appendChild(actions);
        // 把当前这张塞进输入框：当成用户拖进来的文件交给 composer（详见 insertIntoComposer）。
        var insert = document.createElement('button');
        insert.type = 'button';
        insert.className = 'dcc-imgview-insert';
        insert.textContent = t('image.insert');
        actions.appendChild(insert);
        var close = document.createElement('button');
        close.type = 'button';
        close.className = 'dcc-imgview-close';
        close.setAttribute('aria-label', t('image.close'));
        close.textContent = t('image.close');
        actions.appendChild(close);

        close.addEventListener('click', function (event) {
          if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
          closeViewer();
        });
        insert.addEventListener('click', function (event) {
          if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
          // 名字和地址都得在 closeViewer 之前取：它会清空 viewerItems，之后
          // currentViewerName() 只会返回空串，插进去的图就丢了原来的文件名。
          // 地址可能还在解码中（item.src 是懒取的），交给 insertIntoComposer 现取。
          var index = viewerIndex;
          var name = currentViewerName();
          var shown = full && full.getAttribute('src');
          // 取地址的 Promise 必须现在就起：viewerSrcPromise 一进来就要读
          // viewerItems / viewerSession，而 closeViewer 会把它们清空。
          var pending = viewerSrcPromise(index, shown);
          // 点这一下等于「放好了，接着写」：先收起预览，再把光标交回输入框。
          closeViewer();
          insertIntoComposer(pending, name);
        });
        // 按钮自己别抢焦点：mousedown 被 preventDefault 掉，焦点就还留在输入框里，
        // 收层之后不用再补一次 focus 也不会跳到 body 上。
        insert.addEventListener('mousedown', function (event) {
          if (event && typeof event.preventDefault === 'function') event.preventDefault();
        });
        prev.addEventListener('click', function (event) {
          if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
          stepViewer(-1);
        });
        next.addEventListener('click', function (event) {
          if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
          stepViewer(1);
        });

        // 左右滑：跟手判方向，横向位移过 48px 且明显大于纵向才算翻页。
        var startX = 0;
        var startY = 0;
        var tracking = false;
        layer.addEventListener('pointerdown', function (event) {
          tracking = true;
          viewerSwiped = false;
          startX = event.clientX;
          startY = event.clientY;
        });
        layer.addEventListener('pointerup', function (event) {
          if (!tracking) return;
          tracking = false;
          var dx = event.clientX - startX;
          var dy = event.clientY - startY;
          if (Math.abs(dx) < 48 || Math.abs(dx) <= Math.abs(dy)) return;
          viewerSwiped = true;
          stepViewer(dx < 0 ? 1 : -1);
        });
        layer.addEventListener('pointercancel', function () { tracking = false; });

        // 点遮罩空白处关闭；点图本身、按钮、小样都不动。
        // 空白既可能是 layer 自身，也可能是铺满它的 stage 上的空地（图片周围的留白
        // 落在 stage 上），两者都算空白 —— 旧代码只判 layer，而 stage 铺满整层，
        // 点空白永远命中 stage，关闭于是失效，用户实测就是「点空白关不掉」。
        function isBlankTarget(target) {
          return target === layer || target === stage;
        }
        layer.addEventListener('click', function (event) {
          if (viewerSwiped) { viewerSwiped = false; return; }
          if (event && isBlankTarget(event.target)) closeViewer();
        });

        // 右键：自己出「复制 / 下载」菜单。大图和小样都接，小样右键先切到那张再出菜单。
        layer.addEventListener('contextmenu', function (event) {
          if (!viewer) return;
          var target = event.target;
          var onThumb = thumbs.indexOf(target);
          if (onThumb >= 0) {
            viewerIndex = onThumb;
            paintViewer();
          } else if (target !== full) {
            return;
          }
          event.preventDefault();
          event.stopPropagation();
          var src = viewerSrcAt(viewerIndex) || (full && full.getAttribute('src')) || '';
          openImageMenu(event.clientX, event.clientY, src, currentViewerName());
        });

        document.addEventListener('keydown', onViewerKey, true);
        document.body.appendChild(layer);
        viewer = layer;
        viewerImg = full;
        viewerCount = count;
        viewerPrev = prev;
        viewerNext = next;
        // 高亮和自动滚动都靠这两个引用，别忘了一并挂上（漏了的话胶片条永远是暗的）。
        viewerStrip = strip;
        viewerThumbs = thumbs;
        paintViewer();
      }

      function repaint(node, refs, sessionId) {
        node.textContent = '';
        // 查看层要能在条子里的图之间左右翻，所以整条清单一起给它，点哪张从哪张开始。
        var items = refs.map(function (attachment) {
          return { attachment: attachment, src: '' };
        });
        for (var index = 0; index < refs.length; index += 1) {
          (function (attachment, position) {
            var thumb = document.createElement('img');
            thumb.className = 'dcc-imgstrip-thumb';
            thumb.alt = attachment.name || t('image.session');
            thumb.loading = 'lazy';
            thumb.decoding = 'async';
            if (attachment.width > 0 && attachment.height > 0) {
              thumb.style.aspectRatio = attachment.width + ' / ' + attachment.height;
            }
            // 解码完成才现身：加载失败就一直透明，不挂破图。
            thumb.addEventListener('load', function () { thumb.setAttribute('data-ready', 'true'); });
            thumb.addEventListener('click', function (event) {
              // composer 卡片在「选工作区」态下整块是点击热区，别让点图变成选目录。
              if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
              var src = thumb.getAttribute('src');
              if (src && items[position]) items[position].src = src;
              openViewer(items, position, sessionId);
            });
            node.appendChild(thumb);
            // 宿主的图 URL 会随会话重载被 revoke：坏一次就丢掉缓存、改走自己取字节的兜底。
            thumb.addEventListener('error', function () {
              if (thumb.getAttribute('data-retried') === '1') { thumb.style.display = 'none'; return; }
              thumb.setAttribute('data-retried', '1');
              delete cache[String(attachment.attachmentId)];
              readAttachmentBlobUrl(ctx, sessionId, attachment).then(function (url) {
                if (disposed || !url) { thumb.style.display = 'none'; return; }
                cache[String(attachment.attachmentId)] = url;
                thumb.removeAttribute('data-ready');
                thumb.src = url;
              });
            });
            attachmentUrl(ctx, sessionId, attachment, cache).then(function (url) {
              if (disposed || !url) return;
              thumb.src = url;
            });
          })(refs[index], index);
        }
      }

      function render() {
        if (disposed) return;
        if (!featureOn('imageStrip')) { if (strip) detach(); return; }
        var card = document.querySelector('[data-composer-card="true"]');
        if (!card) { if (strip) detach(); return; }
        var sessionId = currentSessionId(ctx) || '';
        // 只有「确实换成了另一个会话」才清空；读不到会话 id 是瞬时状态，不能当成换会话。
        if (sessionId && sessionId !== lastGoodSession) {
          // 换会话：上一会话的图不能留在这儿冒充新会话的产出。
          lastGoodSession = sessionId;
          lastGoodRefs = [];
          cachedRefs = [];
          revisionKey = '';
          if (strip) { strip.style.display = 'none'; strip.textContent = ''; }
          renderedKey = '';
        }
        bindSource(sessionId);
        var source = sessionId ? sessionEventSource(ctx, sessionId) : null;
        if (source) {
          var snapshot = null;
          try {
            snapshot = typeof source.getSnapshot === 'function' ? source.getSnapshot() : null;
          } catch (error) {
            snapshot = null;
          }
          var nextRevisionKey = sessionId + ':' + ((snapshot && snapshot.revision) || 0);
          // 事件窗口没变就不重扫：entries 可能有上千条，1.5s 扫一遍太亏。
          if (nextRevisionKey !== revisionKey) {
            cachedRefs = imageAttachmentsFromSnapshot(snapshot);
            revisionKey = nextRevisionKey;
            if (cachedRefs.length) lastGoodRefs = cachedRefs;
          }
        }
        // 窗口只留最近一段，binding 也可能在作用域重新 retain 的瞬间为 undefined：
        // 这两种「暂时扫不到」都不算图没了，沿用上次看到的清单。
        var refs = lastGoodRefs.length ? lastGoodRefs : cachedRefs;
        if (refs.length === 0) {
          if (strip) { strip.style.display = 'none'; strip.textContent = ''; }
          renderedKey = '';
          return;
        }
        var node = ensureStrip();
        if (!node) return;
        var paintSession = sessionId || lastGoodSession;
        var key = paintSession + '|' + refs.map(function (attachment) { return String(attachment.attachmentId); }).join(',');
        if (key !== renderedKey) {
          renderedKey = key;
          repaint(node, refs, paintSession);
        }
        node.style.display = 'flex';
        // dock 变体在布局落定后按目标条 / 进度条实测位置夹到同一列。
        alignDockStrip(node);
        // 任务清单可能刚刚展开/收起，也可能换了高度：每次重画顺带把抬升量对齐一次。
        applyStripLift(card, node);
      }

      function schedule() {
        if (pending || disposed) return;
        pending = true;
        requestAnimationFrame(function () {
          pending = false;
          try {
            render();
          } catch (error) {
            /* 宿主结构变了也不许把页面弄挂 */
          }
        });
      }

      // 首次渲染失败不许连累后面：这一下是在 effect 里跑的，抛出去等于图条永久不挂，
      // 而服务在页面刚起来时本来就可能是空的（下一个 tick 就恢复）。
      try { render(); } catch (error) { /* 等下一次 tick */ }

      var timer = setInterval(schedule, IMAGE_STRIP_TICK_MS);
      // 转屏、软键盘弹出都会改可视高度，清单和图条的重叠关系跟着变：立刻重算一次，
      // 别让人盯着一个错位的小样条等 1.5s。
      var onViewportChange = function () { schedule(); };
      try {
        window.addEventListener('resize', onViewportChange);
        window.addEventListener('orientationchange', onViewportChange);
      } catch (error) { /* ignore */ }
      // 右侧抽屉（设计台）打开/关闭只改输入区所在列的宽度，不改窗口尺寸、不改
      // 事件窗口 revision，也不会删节点 —— resize / 当前 MutationObserver 都碰不到。
      // 图条和目标条/进度条虽然一起左移，但 --dcc-dock-left/right 是每轮按实测 rect
      // 写死的 px 值，不重算就留在抽屉打开前的位置，看着就是「图片没跟着往左移」。
      // 用 ResizeObserver 盯住文档根与目标条/进度条：右侧抽屉一开合，根宽度和锚点
      // 都会变，立刻重排对齐（slot 容器自身可能 display:contents，量不到尺寸）。
      var dockResizeObserver = null;
      if (typeof ResizeObserver === 'function') {
        dockResizeObserver = new ResizeObserver(function () {
          if (!disposed) schedule();
        });
        try {
          if (document.documentElement) dockResizeObserver.observe(document.documentElement);
          var anchors = document.querySelectorAll('.timeline-dock, [data-goal-bar], .timeline-dock-bar');
          for (var ai = 0; ai < anchors.length; ai += 1) dockResizeObserver.observe(anchors[ai]);
        } catch (error) { /* ignore */ }
      }
      // 会话事件窗口一变（新图落盘、切换会话）就立刻重画，别等下一次 tick；
      // 订阅跟着会话走，换会话时由 render() 里的 bindSource 换绑。
      bindSource(currentSessionId(ctx) || '');
      var onFeatureStorage = function (event) {
        if (event && event.key && event.key !== FEATURE_KEY) return;
        features = readFeatures();
        if (!featureOn('imageStrip')) { if (strip) detach(); }
        else schedule();
        applyKeywordHighlight();
      };
      try { window.addEventListener('storage', onFeatureStorage); } catch (error) { /* ignore */ }
      detachSessionImages = function () { if (strip) detach(); };
      scheduleSessionImages = schedule;
      // composer 偶发整块重建时把条子挂回去（React 只管自己建的节点，但会连带子节点一起换）。
      var observer = typeof MutationObserver === 'function'
        ? new MutationObserver(function (records) {
            for (var index = 0; index < records.length; index += 1) {
              var record = records[index];
              if (record.removedNodes && record.removedNodes.length > 0) { schedule(); return; }
            }
          })
        : null;
      if (observer) {
        try {
          observer.observe(document.body, { childList: true, subtree: true });
        } catch (error) {
          /* ignore */
        }
      }
      return function () {
        disposed = true;
        detachSessionImages = null;
        scheduleSessionImages = null;
        clearInterval(timer);
        try {
          window.removeEventListener('resize', onViewportChange);
          window.removeEventListener('orientationchange', onViewportChange);
          window.removeEventListener('storage', onFeatureStorage);
        } catch (error) { /* ignore */ }
        if (observer) observer.disconnect();
        if (dockResizeObserver) dockResizeObserver.disconnect();
        if (typeof unsubscribe === 'function') {
          try { unsubscribe(); } catch (error) { /* ignore */ }
        }
        unsubscribe = null;
        detach();
      };
    }

    // 一个 effect 抛错会被 cordis 当成整个插件激活失败，宿主直接把界面换成
    // 「Failed to load plugins」——高亮、积分、图条全没了。所以每条副作用都套一层
    // 保险：报错只打 console，插件照常激活。
    function safeEffect(ctx, fn, label) {
      return ctx.effect(function () {
        var dispose = null;
        try {
          dispose = fn();
        } catch (error) {
          if (typeof console !== 'undefined' && console.warn) console.warn('[dsh-connect-credits] effect failed: ' + label, error);
          return function () {};
        }
        return function () {
          if (typeof dispose !== 'function') return;
          try {
            dispose();
          } catch (error) {
            if (typeof console !== 'undefined' && console.warn) console.warn('[dsh-connect-credits] effect cleanup failed: ' + label, error);
          }
        };
      }, label);
    }

    // 设置导航里本插件的图标（蛋壳 + 积分币，与 icon.svg 同几何）。
    function creditsSectionIcon() {
      if (!React || !React.createElement) return null;
      var h = React.createElement;
      return function CreditsIcon(props) {
        var size = (props && props.size) || 16;
        return h('svg', { width: size, height: size, viewBox: '0 0 36 36', 'aria-hidden': 'true', style: { display: 'block' } },
          h('path', { d: 'M17.6 3.6c4.7 0 10.2 7.9 10.2 16.3 0 6.9-4.6 11.4-10.2 11.4S7.4 26.8 7.4 19.9C7.4 11.5 12.9 3.6 17.6 3.6Z', fill: '#FBEBCB', stroke: '#D7B97F', strokeWidth: 1.3 }),
          h('circle', { cx: 27.4, cy: 26.8, r: 6.6, fill: '#E08635', stroke: '#C9762A', strokeWidth: 1.2 }),
          h('circle', { cx: 27.4, cy: 26.8, r: 3.9, fill: 'none', stroke: '#FFF0D6', strokeWidth: 1.1, opacity: 0.85 })
        );
      };
    }

    // 侧栏底部槽位迷你卡：纯 React 渲染（不用 DOM 拼接，避免空壳）。
    function creditsFooterCard() {
      if (!React || !React.createElement) return null;
      var h = React.createElement;
      var useState = React.useState;
      var useEffect = React.useEffect;
      return function CreditsFooterCard() {
        var s = useState(store.get());
        var state = s[0];
        var setState = s[1];
        var rs = useState(false);
        var railState = rs[0];
        var setRailState = rs[1];
        var ws = useState(0);
        var slotWidth = ws[0];
        var setSlotWidth = ws[1];
        useEffect(function () {
          setState(store.get());
          var off = store.subscribe(function () { setState(store.get()); });
          // 侧栏收起/展开不改 store：定时检测窄轨，让卡片跟着重渲染。
          function checkRail() {
            var next = false;
            try { next = isRailLayout(); } catch (error) { next = false; }
            setRailState(function (prev) { return prev === next ? prev : next; });
            try {
              var info = avatarRowRect();
              if (info && info.column >= 120) {
                var nextWidth = Math.round(info.column) - 16;
                setSlotWidth(function (prev) { return prev === nextWidth ? prev : nextWidth; });
              }
            } catch (error) { /* ignore */ }
          }
          checkRail();
          // 用 rAF 循环即时跟踪侧栏状态（比 setInterval 更快、比 resize 更全）。
          var raf = 0;
          function tick() {
            checkRail();
            raf = requestAnimationFrame(tick);
          }
          raf = requestAnimationFrame(tick);
          window.addEventListener('resize', checkRail);
          return function () {
            off();
            cancelAnimationFrame(raf);
            window.removeEventListener('resize', checkRail);
          };
        }, []);
        if (state.shown || railState) return null;
        var rows = [];
        var groups = (state.groups || []).filter(function (group) {
          return group && ((group.hasExpiring && group.expiringSoon > 0) || group.limited > 0);
        }).slice(0, 4);
        for (var index = 0; index < groups.length; index += 1) {
          var group = groups[index];
          var badges = [];
          if (group.limitTracked && group.members > 0) {
            var usable = group.members - (group.limitedMembers || 0);
            if (usable > 0) badges.push(h('em', { key: 'ok', className: 'dcc-mini-lim', 'data-tone': 'ok' }, t('panel.usable', { n: usable })));
            if (group.limitedMembers > 0) {
              var soonest = group.limitSoonestMs;
              var hasUntil = typeof soonest === 'number' && soonest > Date.now();
              badges.push(h('em', { key: 'lim', className: 'dcc-mini-lim' }, hasUntil
                ? t('panel.limitedFor', { countdown: roughCountdown(soonest - Date.now()) })
                : t('panel.limited')));
            }
          }
          rows.push(h('div', { className: 'dcc-mini', key: 'g' + index },
            h('span', { className: 'dcc-name' }, group.label),
            badges,
            h('span', { className: 'dcc-credits' }, fmt(group.credits)),
            h('span', { className: 'dcc-expiring' },
              group.hasExpiring && group.expiringSoon > 0 ? fmt(group.expiringSoon) : '')
          ));
        }
        if (rows.length === 0) {
          rows.push(h('div', { className: 'dcc-mini-empty', key: 'empty' },
            state.status === 'loading' || state.status === 'idle' ? t('panel.loading') : t('panel.noExpiring')));
        }
        return h('div', {
          className: 'dcc-slot-mini',
          title: t('panel.expandOverview'),
          // claude-style 的页脚接管会把槽位内容克隆进账号浮层。overlay 标记让
          // 主题的镜像 walker 跳过这块（否则菜单里多一份积分）；但主题 rk()
          // 又会清掉它祖先的 footer-hidden 让槽位卡显示，所以还要靠上面的 CSS
          // 在接管期强制 display:none。两个措施缺一不可。
          'data-dsh-claude-footer-overlay': '',
          style: slotWidth ? { '--dcc-slot-w': slotWidth + 'px' } : undefined,
          onClick: function () { patch({ shown: true }); writeShownFlag(true); }
        }, rows);
      };
    }

    // ── DSH 设置窗口「积分总览」页（瑞士网格）─────────────────────────────────
    function creditsSettingsSection() {
      if (!React || !React.createElement) return null;
      var h = React.createElement;
      var useState = React.useState;
      var useEffect = React.useEffect;

      function Row(props) {
        return h('div', { className: 'dcc-set-row' },
          h('div', { className: 'dcc-set-row-main' },
            h('div', { className: 'dcc-set-row-title' }, props.title),
            props.desc ? h('div', { className: 'dcc-set-row-desc' }, props.desc) : null
          ),
          props.children
        );
      }

      function FeatureToggle(props) {
        return h('label', { className: 'dcc-set-switch' },
          h('input', { type: 'checkbox', checked: props.checked,
            onChange: function (e) { props.onChange(e.target.checked); } }),
          h('span', { className: 'dcc-set-switch-track' }),
          h('span', { className: 'dcc-set-switch-thumb' })
        );
      }

      function Section() {
        var f = useState(readFeatures()); var feat = f[0]; var setFeat = f[1];
        var k = useState(readKeywordConfig()); var kw = k[0]; var setKw = k[1];
        var st = useState(store.get()); var state = st[0]; var setState = st[1];
        // 语言切换只走 DSH locale：本组件订阅快照，切换后立即按新语言重渲染。
        var l = useState(localeRuntime ? localeRuntime.getSnapshot() : null);
        var localeSnapshot = l[0];
        var setLocaleSnapshot = l[1];

        useEffect(function () {
          setState(store.get());
          return store.subscribe(function () {
            setState(store.get());
            setKw(readKeywordConfig());
          });
        }, []);

        useEffect(function () {
          if (!localeRuntime || typeof localeRuntime.subscribe !== 'function') return undefined;
          return localeRuntime.subscribe(function () { setLocaleSnapshot(localeRuntime.getSnapshot()); });
        }, []);

        function updateFeature(name, value) {
          var next = {};
          for (var key in feat) next[key] = feat[key];
          next[name] = value;
          writeFeatures(next);
          setFeat(next);
          if (name === 'keywordHighlight') applyKeywordHighlight();
          if (name === 'imageStrip') {
            if (!value && detachSessionImages) detachSessionImages();
            if (value && scheduleSessionImages) scheduleSessionImages();
          }
        }

        function updateGroup(index, patch) {
          var groups = kw.groups.slice();
          groups[index] = Object.assign({}, groups[index] || { on: true, words: '' }, patch);
          var next = { groups: groups };
          setKw(next);
          writeKeywordConfig(next);
          applyKeywordHighlight();
        }

        var plugins = [];
        var missing = {};
        var list = state.missingPlugins || [];
        for (var mi = 0; mi < list.length; mi += 1) missing[list[mi].entry] = true;
        for (var entry in PLUGIN_LABELS) {
          if (!Object.prototype.hasOwnProperty.call(PLUGIN_LABELS, entry)) continue;
          var on = !missing[entry];
          var unknown = false;
          if (entry === 'dsh-opencode-go') { on = !!state.goQuota; unknown = !state.goQuota; }
          plugins.push({ entry: entry, label: pluginLabel(entry), on: on, unknown: unknown });
        }

        var activeCopy = localeSnapshot ? normalizeLocaleId(localeSnapshot.active) : null;
        // 中/日/韩不在 intro 里加空格，其它语言用空格把粗体连成整句。
        var gap = (activeLocale() === 'zh' || activeLocale() === 'ja' || activeLocale() === 'ko') ? '' : ' ';
        // 页头语言栏与 dsh-pocket-plugin 同位置：独立 topbar，短标签以 / 分隔。
        // 逐个 IIFE 捕获语言 id：var 在循环里是函数作用域，不捕获会全部指向最后一种。
        var langButtons = [];
        for (var langIndex = 0; langIndex < I18N_LOCALES.length; langIndex += 1) {
          (function (langId, isFirst) {
            if (!isFirst) langButtons.push(h('span', { key: langId + '-sep', className: 'dcc-set-lang-sep', 'aria-hidden': 'true' }, '/'));
            langButtons.push(h('button', {
              key: langId, type: 'button', className: 'dcc-set-lang',
              'data-active': activeCopy === langId ? 'true' : 'false',
              'aria-pressed': activeCopy === langId,
              'aria-label': I18N_LABELS[langId],
              title: I18N_LABELS[langId],
              onClick: function () {
                if (!localeRuntime || typeof localeRuntime.setLocale !== 'function') return;
                try { localeRuntime.setLocale(langId); } catch (error) { /* 未知语言：保持原样 */ }
              }
            }, I18N_SHORT[langId]));
          })(I18N_LOCALES[langIndex], langIndex === 0);
        }
        // 阿拉伯语 / 乌尔都语整页从右往左；其它语言保持 LTR。
        return h('div', { className: 'dcc-set-page', dir: isRtlLocale() ? 'rtl' : undefined },
          // 语言栏：在页头 3px 分割线之上，与下方 masthead 同一套 96px 栏网格。
          h('div', { className: 'dcc-set-topbar' },
            h('div', { className: 'dcc-set-langs', role: 'group', 'aria-label': t('settings.language'), title: t('settings.language') }, langButtons)
          ),
          h('div', { className: 'dcc-set-masthead' },
            h('div', { className: 'dcc-set-mast-index' }, '00 / ' + t('settings.overview')),
            h('div', null,
              h('h1', { className: 'dcc-set-mast-title' }, t('panel.title')),
              h('p', { className: 'dcc-set-intro' },
                t('settings.introBefore') + gap,
                h('strong', null, t('settings.local')),
                gap + t('settings.introAfter')
              ),
              h('a', { className: 'dcc-set-pocket', href: POCKET_APP_URL,
                target: '_blank', rel: 'noopener noreferrer' },
                h('span', { className: 'dcc-set-pocket-icon', 'aria-hidden': 'true' },
                  h('svg', { viewBox: '0 0 1024 1024', width: 20, height: 20 },
                    h('rect', { width: 1024, height: 1024, rx: 224, fill: '#F4F3EE' }),
                    h('rect', { x: 322, y: 284, width: 76, height: 456, fill: '#121211' }),
                    h('rect', { x: 398, y: 284, width: 228, height: 76, fill: '#121211' }),
                    h('rect', { x: 626, y: 360, width: 76, height: 76, fill: '#121211' }),
                    h('rect', { x: 398, y: 436, width: 228, height: 76, fill: '#121211' }),
                    h('rect', { x: 626, y: 588, width: 76, height: 76, fill: '#D2341F' })
                  )
                ),
                h('span', { className: 'dcc-set-pocket-text' },
                  h('strong', null, t('settings.pocketTitle')),
                  h('span', null, ' ' + t('settings.pocketDesc'))
                ),
                h('span', { className: 'dcc-set-pocket-arrow', 'aria-hidden': 'true' }, '↗')
              )
            )
          ),
          h('div', { className: 'dcc-set-section' },
            h('div', { className: 'dcc-set-section-head' },
              h('div', { className: 'dcc-set-section-no' }, '01'),
              h('h2', { className: 'dcc-set-section-title' }, t('settings.features'))
            ),
            h('div', { className: 'dcc-set-section-body' },
              h(Row, { title: t('settings.imageStrip'), desc: t('settings.imageStripDesc') },
                h(FeatureToggle, { checked: feat.imageStrip, onChange: function (v) { updateFeature('imageStrip', v); } })
              ),
              h(Row, { title: t('settings.keyword'), desc: t('settings.keywordDesc') },
                h(FeatureToggle, { checked: feat.keywordHighlight, onChange: function (v) { updateFeature('keywordHighlight', v); } })
              ),
              feat.keywordHighlight ? h('div', { className: 'dcc-set-kwsubs' },
                h('div', { className: 'dcc-set-hint' }, t('settings.keywordHint')),
                GROUP_COLORS.map(function (color, index) {
                  var group = kw.groups[index] || { on: true, words: '' };
                  return h('div', { className: 'dcc-set-kwgroup', key: index },
                    h('span', { className: 'dcc-set-kwgroup-dot', style: { background: color } }),
                    h('span', { className: 'dcc-set-kwgroup-name' }, t('settings.group', { n: index + 1 })),
                    h('label', { className: 'dcc-set-kw-on' },
                      h('input', { type: 'checkbox', checked: group.on !== false,
                        onChange: function (e) { updateGroup(index, { on: e.target.checked }); } }),
                      t('settings.enable')
                    ),
                    h('textarea', { className: 'dcc-set-kwinput', rows: 1, spellCheck: false,
                      placeholder: t('settings.keywordPlaceholder'), value: group.words || '',
                      onChange: function (e) { updateGroup(index, { words: e.target.value }); } }),
                    h('span', { className: 'dcc-set-kwcount' }, t('settings.wordCount', { n: splitWords(group.words).length }))
                  );
                })
              ) : null
            )
          ),
          h('div', { className: 'dcc-set-section' },
            h('div', { className: 'dcc-set-section-head' },
              h('div', { className: 'dcc-set-section-no' }, '02'),
              h('h2', { className: 'dcc-set-section-title' }, t('settings.plugins'))
            ),
            h('div', { className: 'dcc-set-section-body' },
              h('div', { className: 'dcc-set-hint' }, t('settings.pluginsHint')),
              h('a', { className: 'dcc-set-guide', href: 'https://github.com/yekz/dsh-connect-credits/blob/main/docs/ADAPTERS.md',
                target: '_blank', rel: 'noopener noreferrer' },
                t('settings.guide')
              ),
              h('div', { className: 'dcc-set-plugins' },
                plugins.map(function (item) {
                  return h('div', { className: 'dcc-set-plugin', key: item.entry,
                    'data-on': item.unknown ? 'unknown' : (item.on ? 'true' : 'false') },
                    h('span', { className: 'dcc-set-plugin-dot' }),
                    h('span', { className: 'dcc-set-plugin-main' },
                      h('span', { className: 'dcc-set-plugin-name' }, item.label),
                      h('span', { className: 'dcc-set-plugin-id' }, item.entry)
                    ),
                    h('span', { className: 'dcc-set-plugin-state' },
                      item.unknown ? t('settings.pluginsRead') : (item.on ? t('settings.pluginsOn') : t('settings.pluginsOff')))
                  );
                })
              )
            )
          ),
          h('div', { className: 'dcc-set-footnote' }, t('settings.footnote'))
        );
      }

      return function CreditsOverviewSettings() { return h(Section); };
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
      // inject 是 cordis 服务名（不是包名）：写包名会让 boot 等一个不存在的服务。
      inject: ['slots', 'connection', 'layout', 'locale'],
      apply: function (ctx) {
        try {
        alive = true;
        ctxRef = ctx;
        // DSH 设置窗口：注册「积分总览」页签 + 侧栏底部迷你卡。
        // ctx.slots 是 cordis 代理属性，未声明 inject 时直接抛；用 ctx.get 兜底取服务。
        var slots = null;
        try { slots = ctx.slots; } catch (slotError) {
          try { slots = typeof ctx.get === 'function' ? ctx.get('slots') : null; } catch (slotError2) { slots = null; }
        }
        if (slots && typeof slots.inject === 'function' && typeof slots.register === 'function') {
          // 侧栏底部迷你卡（复用 buildMiniCard，样式与浮动版一致）
          var FooterCard = creditsFooterCard();
          if (FooterCard) {
            try {
              slots.inject('sidebar.footer.action', function () {
                var disposeFooter = slots.register({ name: 'sidebar.footer.action', id: 'credits-summary', order: -1 }, FooterCard);
                footerCardActive = true;
                return disposeFooter;
              });
            } catch (footerError) { /* 槽位不可用则退回浮动收起态 */ }
          }
          var CreditsSettings = creditsSettingsSection();
          if (CreditsSettings) {
            var CreditsIcon = creditsSectionIcon();
            if (CreditsIcon) {
              try {
                slots.inject('settings.section.icon', function () {
                  return slots.register({ name: 'settings.section.icon', id: 'credits-overview' }, CreditsIcon);
                });
              } catch (iconError) { /* 图标失败不影响页面 */ }
            }
            slots.inject('settings.section', function () {
              return slots.register({
                name: 'settings.section',
                id: 'credits-overview',
                order: 15,
                label: function () { return t('panel.title'); }
              }, CreditsSettings);
            });
            try {
              slots.inject('settings.notice', function () {
                return slots.register({ name: 'settings.notice', priority: 100 }, function SettingsNoticeBridge(props) {
                  openDshSettings = props.openSettings || null;
                  return null;
                });
              });
            } catch (noticeError) { /* 桥接失败只影响齿轮直达 */ }
          }
        }
        // ── i18n：语言只跟随 DSH locale，插件不保存自己的语言偏好 ──────────
        try { localeRuntime = ctx.locale || null; } catch (localeError) { localeRuntime = null; }
        if (!localeRuntime) {
          try { localeRuntime = typeof ctx.get === 'function' ? ctx.get('locale') : null; } catch (localeError2) { localeRuntime = null; }
        }
        if (localeRuntime) {
          var localeService = localeRuntime;
          // 注册五语词典（DSH 的 t 座位也能读到；本插件自己的 t 用同一份数据）。
          safeEffect(ctx, function () {
            return localeService.register(I18N_NS, I18N);
          }, 'dsh-connect-credits: locale dictionaries');
          // DSH 内置没有的语言由插件补语言包；已有语言（西/法/德/葡/俄/日）跳过，
          // 避免重复注册抛错。
          safeEffect(ctx, function () {
            var disposers = [];
            try {
              var catalog = localeService.getLocale().locales || [];
              var known = {};
              for (var knownIndex = 0; knownIndex < catalog.length; knownIndex += 1) {
                known[String(catalog[knownIndex] && catalog[knownIndex].id).toLowerCase()] = true;
              }
              for (var packIndex = 0; packIndex < I18N_LOCALES.length; packIndex += 1) {
                var packId = I18N_LOCALES[packIndex];
                if (known[packId]) continue;
                try {
                  disposers.push(localeService.addLanguage({ id: packId, label: I18N_LABELS[packId], fallback: 'en' }));
                } catch (packError) { /* 已被别的插件注册：忽略 */ }
              }
            } catch (catalogError) { /* 老宿主读不到目录：词典仍然可用 */ }
            return function () {
              for (var offIndex = 0; offIndex < disposers.length; offIndex += 1) {
                try { disposers[offIndex](); } catch (offError) { /* ignore */ }
              }
            };
          }, 'dsh-connect-credits: locale packs');
          // 切换语言后，已经渲染出去的文案（面板、模型行胶囊、取数时固化的失败原因）
          // 都要跟着换：重画面板与模型行，并刷新一次让 reason/label 重新生成。
          safeEffect(ctx, function () {
            var last = activeLocale();
            return localeService.subscribe(function () {
              var next = activeLocale();
              if (next === last) return;
              last = next;
              try { if (panelNode) renderPanel(panelNode, store.get()); } catch (renderError) { /* ignore */ }
              try { applyModelTags(); } catch (tagError) { /* ignore */ }
              try { applyProviderCredits(store.get()); } catch (creditsError) { /* ignore */ }
              try { refresh(); } catch (refreshError) { /* ignore */ }
            });
          }, 'dsh-connect-credits: locale follow');
        }
        safeEffect(ctx, function () { return requireStyles(); }, 'dsh-connect-credits: styles');
        // 依赖主题的样式与邻居插件 hack：没装/没启用就整段不注入。
        safeEffect(ctx, function () { return installOptionalStyles(ctx); }, 'dsh-connect-credits: optional styles');

        patch({ shown: readShownFlag() });


        safeEffect(ctx, function () {
          refresh();
          var tick = 0;
          var timer = setInterval(function () {
            if (document.visibilityState !== 'hidden') refresh(false, ++tick % 4 !== 0);
          }, POLL_MS);
          function onVisible() {
            if (document.visibilityState === 'hidden') return;
            tick = 0;
            refresh();
          }
          document.addEventListener('visibilitychange', onVisible);
          return function () {
            alive = false;
            clearInterval(timer);
            document.removeEventListener('visibilitychange', onVisible);
          };
        }, 'dsh-connect-credits: polling');

        safeEffect(ctx, function () {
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

        // dsh-armory 把「技能 / MCP / 专家」快捷按钮注册在输入区右侧槽位。用户要它
        // 排在左侧 GenUI「标准」提示词按钮前面：把它整块搬到左槽位的最前面。
        // 只搬节点、不克隆 —— 菜单是它的子节点（position:fixed，坐标按 trigger 的
        // getBoundingClientRect 实测），搬过去后点击和弹层定位都照常工作。
        safeEffect(ctx, function () {
          var quickSel = '.dsh-mcp-quick';
          var leftSel = '[data-slot="conversation.input.left"]';
          var patchedParent = null;
          var originalRemoveChild = null;

          // React 的删除会调用旧父节点的 removeChild(node)。节点已被搬走时这会抛
          // NotFoundError，进而可能把整个输入区卸载掉。给旧父节点包一层宽容的
          // removeChild：只在这个特定节点「已不是它的子节点」时安静放过。
          function guardReactRemoval(parent, node) {
            if (patchedParent === parent) return;
            if (patchedParent && originalRemoveChild) {
              try { patchedParent.removeChild = originalRemoveChild; } catch (error) { /* ignore */ }
            }
            patchedParent = parent;
            originalRemoveChild = parent ? parent.removeChild : null;
            if (!parent) return;
            parent.removeChild = function (child) {
              if (child === node && child.parentNode !== parent) return child;
              return originalRemoveChild.call(parent, child);
            };
          }

          function placeQuickTrigger() {
            // 没装 armory 时一颗节点都不该动（observer 会在它装上后再来一次）。
            if (!armoryActive) return;
            var node = document.querySelector(quickSel);
            var left = document.querySelector(leftSel);
            if (!node || !left) return;
            var previousParent = node.parentNode;
            if (previousParent && previousParent !== left) guardReactRemoval(previousParent, node);
            // 已经排在最前面就别再动，避免 MutationObserver 自激来回插。
            if (node.parentNode === left && left.firstChild === node) return;
            left.insertBefore(node, left.firstChild);
          }

          var scheduled = false;
          function schedulePlace() {
            if (scheduled) return;
            scheduled = true;
            requestAnimationFrame(function () { scheduled = false; placeQuickTrigger(); });
          }

          var observer = typeof MutationObserver === 'function'
            ? new MutationObserver(function (records) {
                for (var index = 0; index < records.length; index += 1) {
                  var record = records[index];
                  if (record.addedNodes && record.addedNodes.length > 0) { schedulePlace(); return; }
                  if (record.removedNodes && record.removedNodes.length > 0) { schedulePlace(); return; }
                }
              })
            : null;
          if (observer) observer.observe(document.body, { childList: true, subtree: true });
          window.addEventListener('resize', schedulePlace);
          placeQuickTrigger();
          return function () {
            if (observer) observer.disconnect();
            window.removeEventListener('resize', schedulePlace);
            if (patchedParent && originalRemoveChild) {
              try { patchedParent.removeChild = originalRemoveChild; } catch (error) { /* ignore */ }
            }
          };
        }, 'dsh-connect-credits: quick trigger placement');

        // 收掉大肥鱼军械库（dsh-armory）的悬浮圆钮 `.dsh-mcp-fab`：它 fixed 在
        // 右下角，桌面上压发送键、手机上压输入区上沿。armory 另有「插件」侧栏与
        // 面板两条入口，所以只有入口档位是 `fab`（圆钮即唯一入口）时才放过，
        // 否则藏掉它等于把 armory 关死。档位存在 armory 自己的 localStorage，
        // 改档位后刷新页面生效（不为它加轮询）。
        safeEffect(ctx, function () {
          var tag = document.createElement('style');
          tag.setAttribute('data-dsh-plugin', 'dsh-connect-credits');
          tag.setAttribute('data-dsh-claude-part', 'hide-armory-fab');
          function sync() {
            var mode = null;
            try { mode = window.localStorage.getItem(ARMORY_ENTRY_KEY); } catch (error) { /* 隐私模式：按有面板入口处理 */ }
            // 没装 armory 时不注入这条规则：不是我们的圆钮，别去藏别人的界面。
            tag.textContent = armoryActiveNow() && mode !== 'fab' ? '.dsh-mcp-fab{display:none!important}' : '';
          }
          sync();
          document.head.appendChild(tag);
          window.addEventListener('storage', sync);
          return function () {
            window.removeEventListener('storage', sync);
            if (tag.parentNode) tag.parentNode.removeChild(tag);
          };
        }, 'dsh-connect-credits: hide armory fab');

        safeEffect(ctx, function () {
          var pending = false;
          function schedule() {
            if (pending) return;
            pending = true;
            requestAnimationFrame(function () {
              pending = false;
              applyModelTags();
              applyKeywordHighlight();
              applyProviderCredits(store.get());
            });
          }
          // 模型弹层每次打开、每次搜索都是整块重建，行节点全是新的；观察 body
          // 的子树变化，把它们补齐。
          // 只看「新增的节点里有没有模型行」：聊天流式输出会不停改动 body 的
          // 其它子树，不加这层过滤就等于每帧都白扫一遍。
          function involvesModelRows(record) {
            var added = record.addedNodes;
            if (!added || added.length === 0) return false;
            for (var index = 0; index < added.length; index += 1) {
              var node = added[index];
              if (node.nodeType !== 1) continue;
              if (node.matches('[data-dsh-claude-provider], .dsh-claude-model-popover, [data-model-menu], [data-provider-id]')) return true;
              if (node.querySelector('[data-dsh-claude-provider], .dsh-claude-model-popover, [data-model-menu], [data-provider-id]')) return true;
            }
            return false;
          }
          var observer = typeof MutationObserver === 'function'
            ? new MutationObserver(function (records) {
                for (var index = 0; index < records.length; index += 1) {
                  if (involvesModelRows(records[index])) { schedule(); return; }
                }
              })
            : null;
          if (observer) observer.observe(document.body, { childList: true, subtree: true });
          // 积分刷新完成后 store 会变；弹层若正开着，数字要立刻跟上，不能等 60s。
          var unsubscribe = store.subscribe(function () { schedule(); });
          // 促销窗口随分钟切换（夜间折扣、错峰折扣），开合时也要跟上。
          var timer = setInterval(function () {
            applyModelTags();
            applyKeywordHighlight();
            applyProviderCredits(store.get());
          }, 60000);
          // 关键词配置的权威副本在 Host：手机与桌面读同一份，配一次到处生效。
          loadKeywordConfig();
          schedule();
          return function () {
            if (observer) observer.disconnect();
            clearInterval(timer);
            unsubscribe();
            var chips = document.querySelectorAll('.dcc-gcredits');
            for (var index = 0; index < chips.length; index += 1) {
              if (chips[index].parentNode) chips[index].parentNode.removeChild(chips[index]);
            }
          };
        }, 'dsh-connect-credits: model tags');

        // 当前会话产出的图，并排摆在输入框上方左侧（右边留给主题的动画小人）。
        // 全程只读宿主已有的客户端服务，取不到就当没这个功能，绝不抛。
        safeEffect(ctx, function () {
          return mountSessionImages(ctx);
        }, 'dsh-connect-credits: session images');

        } catch (error) {
          // 激活阶段兜底：宁可这个插件整块不生效，也不能把宿主界面换成
          // 「Failed to load plugins」（那会让侧栏、积分、高亮一起消失）。
          if (typeof console !== 'undefined' && console.warn) console.warn('[dsh-connect-credits] apply failed', error);
        }
      }
    };
  }
});
