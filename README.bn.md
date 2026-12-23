<h1 align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/icon.svg" alt="" width="34" height="34" valign="middle">
  dsh-connect-credits
</h1>

<p align="center">
  <a href="README.md">简体中文</a> ·
  <a href="README.en.md">English</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="README.hi.md">हिन्दी</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a> ·
  <a href="README.ar.md">العربية</a> ·
  <b>বাংলা</b> ·
  <a href="README.pt.md">Português</a> ·
  <a href="README.ur.md">اردو</a> ·
  <a href="README.id.md">Bahasa Indonesia</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.tr.md">Türkçe</a>
</p>

<p align="center">
  <a href="https://github.com/the-shop/mitnc/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MITNC--1.0-red.svg" alt="License: MITNC-1.0"></a>
  <a href="https://www.npmjs.com/package/dsh-connect-credits"><img src="https://img.shields.io/npm/v/dsh-connect-credits" alt="npm version"></a>
  <img src="https://img.shields.io/badge/i18n-15%20languages-blue" alt="i18n">
  <a href="https://github.com/yekz/dsh-connect-credits/actions/workflows/ci.yml"><img src="https://github.com/yekz/dsh-connect-credits/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/dsh-connect-credits"><img src="https://img.shields.io/npm/dm/dsh-connect-credits" alt="npm downloads"></a>
  <img src="https://img.shields.io/badge/read--only-zero%20credentials-brightgreen" alt="read-only">
  <img src="https://img.shields.io/badge/%F0%9F%A5%9A-%E9%A2%86%E9%B8%A1%E8%9B%8B%E5%85%9A%E5%A4%A7%E5%96%9C-brightgreen" alt="领鸡蛋党大喜">
  <a href="https://dshfind.com/zh/plugins/yekz/dsh-connect-credits?ref=badge"><img src="https://dshfind.com/api/badge/yekz/dsh-connect-credits" alt="dshfind"></a>
  <a href="https://awesome-dsh-plugin.com/p/yekz/dsh-connect-credits/"><img src="https://awesome-dsh-plugin.com/badge.svg" alt="Awesome DSH Plugin"></a>
</p>

> **বাংলা:** একটি DeepSeek Harness (DSH) প্লাগইন, যা WorkBuddy / Trae / Qoder / Doubao / Qwen Work / MiniMax Code কানেক্টর এবং `dsh-opencode-go` থেকে পাওয়া ক্রেডিট, মেয়াদ শেষ হওয়ার পথে থাকা ক্রেডিট ও কোটা একটি গুটিয়ে রাখা যায় এমন সাইডবার প্যানেলে একত্র করে। সম্পূর্ণ রিড-অনলি: কোনো ক্রেডেনশিয়াল সংরক্ষণ নেই, লগইন অটোমেশন নেই, অনুমতিহীন এন্ডপয়েন্ট নেই। ইনস্টল: `dsh plugin --profile web add dsh-connect-credits -w`।
>
> ডিম বেশি জমিয়ে ফেললে সবচেয়ে খারাপ ব্যাপার এই নয় যে কিছু পাওয়াই যায়নি — খারাপ ব্যাপার হলো, এত চ্যানেল আর এত অ্যাকাউন্ট জমে যায় যে কোনটা কবে নষ্ট হয়ে গেল, খেয়ালই থাকে না 🧺
>
> একটি স্বাধীন DSH প্লাগইন। WorkBuddy, Trae, Qoder, Doubao, Qwen Work, MiniMax Code-এর মতো কানেক্টর অ্যাকাউন্টের ক্রেডিট ও মেয়াদ শেষ হওয়ার পথে থাকা ক্রেডিট, আর dsh-opencode-go-এর ৫ ঘণ্টা / সাপ্তাহিক / মাসিক তিন উইন্ডোর কোটা, সাইডবারে এক জায়গায় — এক নজরে পুরো হিসাব।

## মূল বৈশিষ্ট্য

1️⃣ **ডিম ছড়িয়ে আছে কয়েকটা বাসায়, আর প্রতিটি বাসায় একাধিক অ্যাকাউন্ট** 🧺

প্রতিটি কানেক্টর অ্যাকাউন্টের ক্রেডিট ও মেয়াদ শেষ হওয়ার পথে থাকা ক্রেডিট চ্যানেল → অ্যাকাউন্ট অনুসারে দলবদ্ধভাবে দেখায়; মোট আর মেয়াদোন্নমুখী অঙ্ক এক নজরে। যে প্লাগইন ইনস্টল নেই তা চুপচাপ লুকিয়ে যায়, ফাঁকা কার্ড আঁকা হয় না।

2️⃣ **নষ্ট হয়ে গেল আর খেয়ালই রইল না — এটাই আসল ক্ষতি** 🥚

সাইডবার প্যানেল প্রতিটি অ্যাকাউন্টের ক্রেডিট আর মেয়াদ শেষ হওয়ার পথে থাকা ক্রেডিট আলাদা করে দেখায়, মেয়াদোন্নমুখী সংখ্যা কমলা রঙে। প্যানেল গুটিয়ে গেলে এক লাইনের পিল হয়ে থাকে, ক্লিক করলেই বিস্তারিত।

3️⃣ **যে বাসায় রেট-লিমিট লেগেছে, আগেই জানিয়ে দেয়** ⏳

প্যানেল কানেক্টরের আপস্ট্রিম প্রোবের ফল সরাসরি পড়ে: রেট-লিমিট, ভিড়, সিরি, কোটা শেষ — সঙ্গে রিকভারির কাউন্টডাউন। মডেলের লাইনে ক্যাপসুল লাগে কেবল তখনই, যখন সব অ্যাকাউন্টই সত্যিই কাজ করছে না।

4️⃣ **ডিম কানেক্টরের চেক-ইন থেকে জমে, এই প্লাগইন আপনার হয়ে তা করে না** 🔒

কেবল সেই রুটই পড়ে যা কানেক্টর আগেই খুলে দিয়েছে — নিজে লগইন করে না, চেক-ইনের নকল করে না, অ্যাকাউন্টের ক্রেডেনশিয়াল রাখে না, নতুন অনুমতিহীন এন্ডপয়েন্ট যোগ করে না, লগ লেখে না।

5️⃣ **ফোনেও ডিম গোনা যায়** 📱

dsh-pocket-plugin আর dsh-pocket-app দুটোই ইনস্টল থাকলে ক্রেডিটের স্ন্যাপশট নিজে থেকেই ফোনের ডান কলামে সিঙ্ক হয়ে যায়। এই প্লাগইন আলাদাভাবে কাজ করে, dsh-pocket-এর উপর নির্ভর করে না।

6️⃣ **ইনপুট বক্সের উপরে একটা ছবির স্ট্রিপ** 🖼️

বর্তমান সেশনে তৈরি ছবিগুলো ইনপুট বক্সের উপরে সেঁটে যায় — 40px থাম্বনেইলের এক সারি; ক্লিকে পাতার ভেতরেই বড় ছবি খোলে, ডানে-বাঁয়ে গিয়ে আগের-পরের ছবি দেখা যায়, এক ক্লিকে ছবি আবার ইনপুট বক্সে ঢোকানো যায়। ছবি না থাকলে পুরো স্ট্রিপ জায়গা নেয় না। স্ট্রিপ ইনপুট কার্ডের ভেতরের কিনারা বরাবর থাকে আর থিমের মাসকটের পাশে বসে; টাস্ক তালিকার সঙ্গে জায়গা ঠোকাঠাকি হলে নিজেই উঠে যায়, আর থাম্বনেইলের বাইরের অংশে টাচ নিচের সেশন তালিকা পর্যন্ত চলে যায়।

7️⃣ **DSH-এর ওয়েব UI, বিশেষ করে মোবাইলে উন্নত** ✨

ইনপুট বক্সের ক্যাপসুলের বাইরের বর্ডার সরানো, সরু স্ক্রিনে টুলবার ছোট করা, ফোনে শব্দসংখ্যা লুকানো, ক্রেডিট প্যানেল টেনে সরানো যায়। মডেল তালিকার পর্দাটাও গোছানো হয়েছে: প্রোভাইডার গ্রুপের শিরোনামেই সেই গ্রুপের ক্রেডিট, মডেল লাইনের শেষে প্রোমো ক্যাপসুল (`限时免费`, `夜间折扣`, `Free now`), এখন নির্বাচিত লাইনটি পুরোটাই হাইলাইট, মডেলের নামের কীওয়ার্ড নিজের শব্দতালিকা অনুসারে হাইলাইট। এগুলো ডিফল্ট থিম আর `dsh-claude-style` — দুটোতেই কাজ করে: Claude থিমের `data-dsh-claude-*` অ্যাট্রিবিউট চেনে, ডিফল্ট থিমের `data-provider-id` / `data-model-id`-ও চেনে। Claude থিমের বাইন্ডিং অ্যাট্রিবিউট আপগ্রেডের পরে প্যাচ থেকেই নিজে ঠিক হয়ে যায়।

## স্ক্রিনশট

**① ক্রেডিট সারসংক্ষেপ বার · চ্যানেল আর অ্যাকাউন্ট এক জায়গায়**

সাইডবারের নিচে একটা গুটিয়ে রাখা যায় এমন প্যানেল: মোট ক্রেডিট, মেয়াদোন্নমুখী ক্রেডিট, চ্যানেল → অ্যাকাউন্ট অনুসারে দল, প্রতিটি অ্যাকাউন্টের এক লাইনে ক্রেডিট ও মেয়াদ। গুটিয়ে গেলে কেবল এক লাইনের পিল থাকে।

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-credits-panel.webp" alt="ডেস্কটপ সাইডবারের ক্রেডিট সারসংক্ষেপ বার: মোট, মেয়াদোন্নমুখী আর চ্যানেল-ভিত্তিক অ্যাকাউন্ট-ভিত্তিক বিস্তারিত" width="100%">
</p>

**② মডেল তালিকা · গ্রুপের ক্রেডিট, প্রোমো ক্যাপসুল আর চলতি লাইনের হাইলাইট**

প্রোভাইডার গ্রুপের শিরোনামের ডানে সেই গ্রুপের মোট ক্রেডিট; মডেল লাইনের শেষে আপস্ট্রিম প্রোমো অনুসারে ক্যাপসুল, এখন নির্বাচিত লাইনটি পুরোটাই হাইলাইট — এক নজরে বোঝা যায় কোন টিয়ার ফ্রি বা ছাড়ে আছে।

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-model-list.webp" alt="মডেল তালিকা: WorkBuddy গ্রুপের ক্রেডিট, সীমিত সময় ফ্রি ও রাতের ছাড়ের ক্যাপসুল, চলতি লাইনের হাইলাইট" width="320">
</p>

**③ ছবির স্ট্রিপ ও প্রিভিউ · ইনপুট বক্সের উপরে সোজা বড় ছবি**

সেশনে তৈরি ছবি ইনপুট বক্সের উপরে থাম্বনেইলের সারিতে বসে; ক্লিকে পাতার ভেতরেই বড় ছবি, ডানে-বাঁয়ে গিয়ে আগের-পরের ছবি, `插入输入框` দিয়ে এক ক্লিকে ইনপুট বক্সে, `关闭` দিয়ে বেরিয়ে। ছবি না থাকলে পুরো স্ট্রিপ জায়গা নেয় না।

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-image-strip.webp" alt="ছবির স্ট্রিপ ও প্রিভিউ: ইনপুট বক্সের উপরে থাম্বনেইল, পাতার ভেতরে বড় ছবির প্রিভিউ আর ইনপুট বক্সে ঢোকানোর বোতাম" width="100%">
</p>

**মোবাইল · ডান কলামের ক্রেডিট অংশ**

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/mobile-credits-panel.jpg" alt="মোবাইলের ডান কলামের ক্রেডিট অংশ" width="320">
</p>

## এটি কী কাজ করে

একটা প্যাকেজ ইনস্টল করলেই সাইডবারের নিচে একটা গুটিয়ে রাখা যায় এমন ক্রেডিট প্যানেল যোগ হয় (গুটিয়ে গেলে এক লাইনের পিল)। ক্লিক করলে চ্যানেল → অ্যাকাউন্ট → ক্রেডিট / মেয়াদোন্নমুখী — এই ক্রমে দলবদ্ধভাবে দেখায়।

- **ডেটার উৎস**: WorkBuddy, Trae, Qoder, Doubao, Qwen Work, MiniMax Code-এর ক্রেডিট রুট, `channel-pack`-এর চ্যানেল-পুল ব্যালান্স, আর `dsh-opencode-go`-এর তিন উইন্ডোর কোটা (`rolling` / `weekly` / `monthly`)।
- **কোটা ফিল্ড**: `GET /plugins/dsh-connect-credits/quota` App-কে রিড-অনলি কোটা দেয়; `window.__DCC_CREDITS__.goQuota` একই আকারের ডেটা সিঙ্ক করে। পড়া না গেলে পুরো ফিল্ডটাই অনুপস্থিত থাকে, ব্যবহারকারী পক্ষ সেই অংশ লুকিয়ে রাখে, ভুয়া 0 আঁকে না।
- **কনফিগের কর্তৃত্ব**: কীওয়ার্ড হাইলাইট কনফিগ `$DSH_HOME/dsh-connect-credits/keywords.json`-এ, সব ক্লায়েন্ট একটাই ভাগ করে নেয়। localStorage শুধু এই মেশিনের ক্যাশ হিসেবে থাকে।
- **সেশন ছবির স্ট্রিপ**: সেশন ইভেন্টের ছবির ব্লক পড়ে, হোস্টের `session.attachment` দিয়ে বাইট নেয়, নিজে কোনো HTTP রুট খোলে না। `attachmentId` ধরে ডুপ্লিকেট বাদ দেয়, সর্বোচ্চ 30টি ছবি; টাস্ক তালিকার সঙ্গে জায়গা ঠোকাঠাকি হলে নিজেই উঠে সরে যায়। স্ট্রিপ কেবল থাম্বনেইলের ক্লিক নেয়, বাকি অংশে টাচ নিচের সেশন তালিকা পর্যন্ত চলে যায়।

প্রতিটি স্টাইল বদলের হুক [docs/DETAIL.md](docs/DETAIL.md)-এ আছে। সমর্থিত ও প্রয়োজনীয় প্লাগইনের তালিকা পরের অংশে।

## প্লাগইন সমর্থন ও নির্ভরতা

এই প্লাগইন নিজে ডেটা তৈরি করে না, হোস্টের ইন্টারফেসও আঁকে না। নিচের প্লাগইনগুলো ডেটা বা ইন্টারফেসের হুক দেয়। নির্ভরতা না থাকলে সবই সহজভাবে কমে যায়: চুপচাপ লুকানো, কোনো এরর নয়, ফাঁকা কার্ড নয়, ভুয়া 0 নয়।

**মডেল তালিকার তিনটি ক্ষমতাই ডিফল্ট থিম আর `dsh-claude-style`-এ কাজ করে।** প্রোমো ক্যাপসুল, প্রোভাইডার গ্রুপ শিরোনামের ক্রেডিট আর মডেল নামের কীওয়ার্ড হাইলাইট — তিনটিই দুটো আলাদা DOM চেনে: `dsh-claude-style`-এর লাইন এলিমেন্টে `data-dsh-claude-provider` / `data-dsh-claude-model` থাকে (এগুলো এই প্লাগইনের থিম প্যাচ রানটাইমে যোগ করে, থিম আপগ্রেডের পরে নিজেই ঠিক হয়ে যায়); ডিফল্ট থিমে লাইনের নাম-নোডে `data-provider-id` / `data-model-id` থাকে আর গ্রুপ শিরোনাম হয় `[data-menu-group-heading]`, সেখানে প্যাচ লাগে না। দুটোর কোনোটাই না থাকলে কিছু আঁকা হয় না, ফাঁকা ব্যাজও নয়। **বাকি স্টাইল হ্যাক** (সেশন পরিসংখ্যান বার থেকে শব্দসংখ্যা গুটানো, রানিং ডটের রং বদলানো ইত্যাদি) আগের মতোই কেবল `dsh-claude-style` চালু থাকলে ইনজেক্ট হয়। থিম বদলে গেলে ইনজেক্ট করা স্টাইল আর আগের রাউন্ডের ক্যাপসুল/হাইলাইট মুছে যায়।

### ক্রেডিট ও কোটা কোথা থেকে আসে

| প্লাগইন | কী দেয় | এই প্লাগইন কী পড়ে |
| --- | --- | --- |
| `dsh-connect-workbuddy` | অ্যাকাউন্টের ক্রেডিট | `GET /plugins/dsh-connect-workbuddy/usage` (`region=cn` বা `global`), যাতে ক্রেডিট, মেয়াদোন্নমুখী, প্রোমো ও রেট-লিমিট প্রোব থাকে |
| `dsh-connect-trae` | অ্যাকাউন্টের ক্রেডিট | `GET /plugins/dsh-connect-trae/usage` (`region=cn` বা `ai`), আন্তর্জাতিক সংস্করণ সাবস্ক্রিপশনভিত্তিক, ক্রেডিট কলামে `—` দেখায় |
| `dsh-connect-qoder` | অ্যাকাউন্টের ক্রেডিট | `GET /plugins/dsh-connect-qoder/usage` (`region=cn` বা `global`) |
| `dsh-connect-doubao` | একক অ্যাকাউন্টের কোটা | `GET /plugins/dsh-connect-doubao/quota`, `available`-কে ক্রেডিট ধরে, `resetsAt` রিসেট ইঙ্গিতে যায় |
| `dsh-qwenwork-connect` | দেশি ও আন্তর্জাতিক দুই সাইটের ক্রেডিট | `GET /plugins/dsh-qwenwork-connect/status?site=cn\|intl`, `remaining`-কে ক্রেডিট ধরে, `nickname`/`account` অ্যাকাউন্ট নাম হিসেবে |
| `dsh-connect-minimaxcode` | MiniMax Code-এর একক-অ্যাকাউন্ট ব্যালান্স | `GET /plugins/dsh-connect-minimaxcode/status`; `credits.total`-কে ক্রেডিট, `expiring` (৩ দিনে) মেয়াদ শেষের পথে, আর ৩০ দিনের সংখ্যা ও `nextExpiryAtMs` মেয়াদ সংকেত হিসেবে ধরা হয় |
| `dsh-opencode-go` | তিন উইন্ডোর চক্রাকার কোটা | কেবল `rolling` / `weekly` / `monthly` পড়ে, ক্রেডিট পুলে যোগ করে না; একটা উইন্ডো না থাকলে পুরো ব্লক আঁকা হয় না |
| `our-free-model` | ফ্রি মডেল চ্যানেল | `channel-pack` RPC দিয়ে চ্যানেল-পুল ব্যালান্স পড়ে, `ofm:<id>` অনুসারে দলবদ্ধ |

### ইন্টারফেস স্টাইলের হুক

| প্লাগইন | নির্ভরতার সংকেত | এই প্লাগইনের বদল |
| --- | --- | --- |
| **`dsh-claude-style`** | `body[data-dsh-claude-style]` | মডেল লাইনের প্রোমো ক্যাপসুল, গ্রুপ শিরোনামের ক্রেডিট ব্যাজ, মডেল নামের কীওয়ার্ড হাইলাইট, সেশন পরিসংখ্যান বার থেকে শব্দসংখ্যা গুটানো, ইনপুট অংশের দুই লাইনের ফাঁক, রানিং ডটকে থিমের রং |
| `dsh-armory` | `.dsh-mcp-*` নোড বা এন্ট্রি টিয়ার কী | নিচে-ডানে `.dsh-mcp-fab` ভাসমান গোল বোতাম সরানো; `fab` টিয়ারই একমাত্র প্রবেশ হলে সরায় না |
| `dsh-task-progress` | `.dtp-overlay` | টাস্ক তালিকা আর সেশন ছবির স্ট্রিপের ঠোকাঠাকিতে স্ট্রিপকে উঠিয়ে দেওয়া |
| `dsh-pocket` | `[data-mobile-nav="frame"]` | মোবাইল ফ্রেমের নিজস্ব স্টাইল, ডেস্কটপে কাজ করে না |
| `dsh-mobile-plugin` | সেশন ইভেন্টের ছবির ব্লক | ছবির স্ট্রিপ এরই নিয়মে অ্যাটাচমেন্টের বাইট নেয়, নিজে রুট খোলে না |

### মোবাইলের সঙ্গে

| প্লাগইন | কী দেয় |
| --- | --- |
| `dsh-pocket-plugin` | Node-এর দিকে ক্রেডিট স্ন্যাপশট একত্র করে, App-এর ডান কলামে দেখানোর জন্য |
| `dsh-pocket-app` | মোবাইল App, সিঙ্ক হওয়া ক্রেডিট ও কোটা দেখায় |

## ইনস্টল

```sh
dsh plugin --profile web add dsh-connect-credits -w
```

## dsh-pocket-এর সঙ্গে

এই প্লাগইন আলাদাভাবে কাজ করে, dsh-pocket-এর উপর নির্ভর করে না। যদি [dsh-pocket-plugin](https://github.com/yekz/dsh-pocket-plugin) আর [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) দুটোই ইনস্টল থাকে: এই রিপোজিটরি `GET /plugins/dsh-connect-credits/quota` ও `window.__DCC_CREDITS__.goQuota` দিয়ে কোটা ফিল্ড প্রকাশ করে, আর dsh-pocket-plugin আলাদাভাবে Node-এর দিকে ক্রেডিট স্ন্যাপশট একত্র করে App-এর ডান কলামে দেখায়। তিনটি রিপোজিটরিই একই কোটা ফিল্ড চুক্তি ভাগ করে নেয়।

## নিরাপত্তা সংক্রান্ত

ক্রেডিটের ডেটা আসে সেই কানেক্টর রুট থেকে যেখানে ব্যবহারকারী আগেই লগইন করা। এই প্লাগইন অ্যাকাউন্টের ক্রেডেনশিয়াল রাখে না, নতুন অনুমতিহীন এন্ডপয়েন্ট যোগ করে না; ক্রেডিটের ডেটার উপর লগ রাখা হয় না (থিম প্যাচের রিপ্লে আর ব্যর্থতার সতর্কবার্তায় রান লগ তৈরি হয়)।

## সম্পর্কিত রিপোজিটরি

| রিপোজিটরি | কীসের দায়িত্বে |
| --- | --- |
| [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) | ডেস্কটপ Tauri শেল ও Android নেটিভ শেল |
| [dsh-pocket-plugin](https://github.com/yekz/dsh-pocket-plugin) | DSH হোস্ট প্লাগইন: ফোন থেকে সেটিংস পেজে ঢোকা, লোকাল প্রক্সি, তিনটি কানেকশন লাইন |
| [dsh-pocket-relay](https://github.com/yekz/dsh-pocket-relay) | নিজের হোস্ট করা রিলে সার্ভার |
| dsh-connect-credits (এই রিপোজিটরি) | ক্রেডিট ও ইন্টারফেস প্লাগইন |

## লাইসেন্স

[MITNC-1.0](https://github.com/the-shop/mitnc/blob/main/LICENSE)।