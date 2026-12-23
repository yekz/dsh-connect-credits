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
  <a href="README.bn.md">বাংলা</a> ·
  <a href="README.pt.md">Português</a> ·
  <b>اردو</b> ·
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

> **اردو:** ایک DeepSeek Harness (DSH) پلگ اِن، جو WorkBuddy / Trae / Qoder / Doubao / Qwen Work / MiniMax Code کنیکٹروں اور `dsh-opencode-go` کے کریڈٹس، ختم ہونے والے کریڈٹس اور کوٹہ کو ایک سمیٹنے کے قابل سائیڈبار پینل میں یکجا کرتا ہے۔ مکمل ریڈ اونلی: کوئی اسناد محفوظ نہیں، کوئی لاگ اِن آٹومیشن نہیں، کوئی بغیر تصدیق اینڈ پوائنٹ نہیں۔ انسٹال: `dsh plugin --profile web add dsh-connect-credits -w`۔
>
> انڈے زیادہ جمع ہو جائیں تو سب سے بڑی بات یہ نہیں کہ کچھ ملا ہی نہیں — اصل مسئلہ یہ ہے کہ اتنے چینل اور اتنے اکاؤنٹ جمع ہو جاتے ہیں کہ کون سا انڈا کب خراب ہو گیا، پتہ ہی نہیں چلتا 🧺
>
> ایک الگ DSH پلگ اِن۔ WorkBuddy، Trae، Qoder، Doubao، Qwen Work، MiniMax Code جیسے کنیکٹر اکاؤنٹس کے کریڈٹس اور جلد ختم ہونے والے کریڈٹس، نیز dsh-opencode-go کا 5 گھنٹے / ہفتہ وار / ماہانہ تین ونڈو کوٹہ، سائیڈبار میں ایک ہی جگہ — ایک نظر میں پورا حساب۔

## اہم خصوصیات

1️⃣ **انڈے کئی گھونسلوں میں بکھرے ہیں، اور ہر گھونسلے میں ایک سے زیادہ اکاؤنٹ** 🧺

ہر کنیکٹر اکاؤنٹ کے کریڈٹس اور جلد ختم ہونے والے کریڈٹس چینل → اکاؤنٹ کی ترتیب سے گروپ ہو کر دکھتے ہیں؛ کل اور جلد ختم ہونے والی رقم ایک نظر میں۔ جو پلگ اِن انسٹال نہیں وہ خاموشی سے چھپ جاتا ہے، خالی کارڈ نہیں بنتا۔

2️⃣ **انڈا خراب ہو جائے اور پتہ ہی نہ چلے — اصل نقصان یہی ہے** 🥚

سائیڈبار پینل ہر اکاؤنٹ کے لیے کریڈٹس اور جلد ختم ہونے والے کریڈٹس الگ سے دکھاتا ہے، جلد ختم ہونے والے اعداد نارنجی رنگ میں۔ پینل سمیٹنے پر ایک سطر کی گولی بن جاتا ہے، کلک کر کے تفصیل دیکھی جا سکتی ہے۔

3️⃣ **جس گھونسلے پر ریٹ لمٹ لگی ہے، وہاں پہلے سے اطلاع** ⏳

پینل کنیکٹر کے اپ اسٹریم جانچ کے نتائج سیدھے پڑھتا ہے: ریٹ لمٹ، رش، قطار، کوٹہ ختم — ساتھ میں بحالی کا کاؤنٹ ڈاؤن۔ ماڈل کی سطر پر کیپسول صرف اسی وقت لگتا ہے جب تمام اکاؤنٹس واقعی کام نہ کر رہے ہوں۔

4️⃣ **انڈے کنیکٹر کے چیک اِن سے جمع ہوتے ہیں، یہ پلگ اِن آپ کی جگہ یہ کام نہیں کرتا** 🔒

صرف وہی روٹ پڑھتا ہے جو کنیکٹر پہلے ہی کھولتا ہے — نہ خود لاگ اِن، نہ چیک اِن کی نقل، نہ اکاؤنٹ کی اسناد محفوظ کرنا، نہ کوئی نیا بغیر تصدیق اینڈ پوائنٹ، نہ لاگ۔

5️⃣ **فون پر بھی انڈے گنے جا سکتے ہیں** 📱

dsh-pocket-plugin اور dsh-pocket-app دونوں انسٹال ہوں تو کریڈٹس کا اسنیپ شاٹ خود بخود فون کے دائیں کالم میں سنک ہو جاتا ہے۔ یہ پلگ اِن الگ سے کام کرتا ہے، dsh-pocket پر منحصر نہیں۔

6️⃣ **اِن پٹ باکس کے اوپر ایک تصویری پٹی** 🖼️

موجودہ سیشن میں بننے والی تصویریں اِن پٹ باکس کے اوپر چپک جاتی ہیں — 40px تھمب نیل کی ایک قطار؛ کلک پر صفحے ہی کے اندر بڑی تصویر کھلتی ہے، دائیں بائیں جا کر اگلی پچھلی تصویر دیکھی جا سکتی ہے، اور ایک کلک میں تصویر واپس اِن پٹ باکس میں ڈالی جا سکتی ہے۔ تصویریں نہ ہوں تو پوری پٹی جگہ نہیں لیتی۔ پٹی اِن پٹ کارڈ کے اندرونی کنارے کے ساتھ رہتی ہے اور تھیم کے ماسکوٹ کے ساتھ بیٹھتی ہے؛ ٹاسک فہرست سے ٹکراؤ ہو تو خود اوپر اٹھ جاتی ہے، اور تھمب نیل کے علاوہ حصے پر ٹچ نیچے کی سیشن فہرست تک گزر جاتا ہے۔

7️⃣ **DSH کا ویب انٹرفیس، خاص طور پر موبائل پر بہتر** ✨

اِن پٹ باکس کے کیپسول سے بیرونی بارڈر ہٹانا، تنگ اسکرین پر ٹول بار چھوٹا کرنا، فون پر الفاظ کی گنتی چھپانا، کریڈٹس پینل کو کھینچنے کے قابل بنانا۔ ماڈل فہرست والی اسکرین بھی سنواری گئی ہے: پرووائیڈر گروپ کے سرنامے پر سیدھے اسی گروپ کے کریڈٹس، ماڈل کی سطر کے آخر میں پرومو کیپسول (`限时免费`، `夜间折扣`، `Free now`)، ابھی منتخب سطر پوری نمایاں، ماڈل کے نام کے کلیدی الفاظ اپنی فہرست کے مطابق نمایاں۔ یہ سب ڈیفالٹ تھیم اور `dsh-claude-style` دونوں میں کام کرتے ہیں: Claude تھیم کی `data-dsh-claude-*` صفات بھی پہچانتے ہیں اور ڈیفالٹ تھیم کی `data-provider-id` / `data-model-id` بھی۔ Claude تھیم کی بائنڈنگ صفات اپ گریڈ کے بعد پیچ سے خود درست ہو جاتی ہیں۔

## اسکرین شاٹس

**① کریڈٹس خلاصہ پٹی · چینل اور اکاؤنٹ ایک جگہ**

سائیڈبار کے نیچے ایک سمیٹنے کے قابل پینل: کل کریڈٹس، جلد ختم ہونے والے کریڈٹس، چینل → اکاؤنٹ کی ترتیب سے گروپ، ہر اکاؤنٹ کی ایک سطر میں کریڈٹس اور جلد ختم ہونے کی تفصیل۔ سمیٹنے پر صرف ایک سطر کی گولی رہ جاتی ہے۔

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-credits-panel.webp" alt="ڈیسک ٹاپ سائیڈبار کی کریڈٹس خلاصہ پٹی: کل، جلد ختم ہونے والے اور چینل وار اکاؤنٹ وار تفصیل" width="100%">
</p>

**② ماڈل فہرست · گروپ کے کریڈٹس، پرومو کیپسول اور موجودہ سطر کی نمایاں کاری**

پرووائیڈر گروپ کے سرنامے کے دائیں طرف اسی گروپ کے کل کریڈٹس؛ ماڈل کی سطر کے آخر میں اپ اسٹریم پرومو کے مطابق کیپسول، ابھی منتخب سطر پوری نمایاں — ایک نظر میں پتہ چل جاتا ہے کون سے ٹیئر مفت یا رعایت پر ہیں۔

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-model-list.webp" alt="ماڈل فہرست: WorkBuddy گروپ کے کریڈٹس، محدود وقت مفت اور رات کی رعایت کے کیپسول، موجودہ سطر کی نمایاں کاری" width="320">
</p>

**③ تصویری پٹی اور پیش نظارہ · اِن پٹ باکس کے اوپر سیدھی بڑی تصویر**

سیشن میں بنی تصویریں اِن پٹ باکس کے اوپر تھمب نیل کی قطار میں لگتی ہیں؛ کلک پر صفحے کے اندر بڑی تصویر، دائیں بائیں جا کر اگلی پچھلی تصویر، `插入输入框` سے ایک کلک میں اِن پٹ باکس میں، `关闭` سے باہر۔ تصویریں نہ ہوں تو پوری پٹی جگہ نہیں لیتی۔

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-image-strip.webp" alt="تصویری پٹی اور پیش نظارہ: اِن پٹ باکس کے اوپر تھمب نیل، صفحے کے اندر بڑی تصویر کا پیش نظارہ اور اِن پٹ باکس میں ڈالنے کا بٹن" width="100%">
</p>

**موبائل · دائیں کالم کا کریڈٹس حصہ**

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/mobile-credits-panel.jpg" alt="موبائل کے دائیں کالم کا کریڈٹس حصہ" width="320">
</p>

## یہ کیا کرتا ہے

ایک پیکیج انسٹال کریں، سائیڈبار کے نیچے ایک سمیٹنے کے قابل کریڈٹس پینل جڑ جاتا ہے (سمیٹنے پر ایک سطر کی گولی)۔ کلک کرنے پر چینل → اکاؤنٹ → کریڈٹس / جلد ختم ہونے کی ترتیب سے گروپ میں نظر آتا ہے۔

- **ڈیٹا کے ذرائع**: WorkBuddy، Trae، Qoder، Doubao، Qwen Work، MiniMax Code کے کریڈٹس روٹس، `channel-pack` کا چینل پول بیلنس، اور `dsh-opencode-go` کا تین ونڈو کوٹہ (`rolling` / `weekly` / `monthly`)۔
- **کوٹہ فیلڈ**: `GET /plugins/dsh-connect-credits/quota` ایپ کو ریڈ اونلی کوٹہ دیتا ہے؛ `window.__DCC_CREDITS__.goQuota` اسی شکل کا ڈیٹا سنک کرتا ہے۔ پڑھا نہ جا سکے تو پورا فیلڈ غائب رہتا ہے، صارف وہ حصہ چھپا دیتا ہے، جعلی 0 نہیں دکھاتا۔
- **کنفگ کا اختیار**: کلیدی الفاظ کی نمایاں کاری کی کنفگ `$DSH_HOME/dsh-connect-credits/keywords.json` میں ہے، سب کلائنٹ ایک ہی شیئر کرتے ہیں۔ localStorage صرف مقامی کیش کے طور پر رہتا ہے۔
- **سیشن تصویری پٹی**: سیشن ایونٹس کے تصویری بلاکس پڑھتی ہے، ہوسٹ کے `session.attachment` سے بائٹس لیتی ہے، خود کوئی HTTP روٹ نہیں کھولتی۔ `attachmentId` کی بنیاد پر نقل ہٹاتی ہے، زیادہ سے زیادہ 30 تصویریں؛ ٹاسک فہرست سے ٹکراؤ پر خود اوپر اٹھ کر راستہ چھوڑ دیتی ہے۔ پٹی صرف تھمب نیل پر کلک لیتی ہے، باقی حصے پر ٹچ نیچے کی سیشن فہرست تک گزر جاتا ہے۔

ہر اسٹائل تبدیلی کا ہک [docs/DETAIL.md](docs/DETAIL.md) میں ہے۔ معاون اور درکار پلگ اِنز کی فہرست اگلے حصے میں۔

## پلگ اِن سپورٹ اور انحصار

یہ پلگ اِن خود ڈیٹا نہیں بناتا اور ہوسٹ کا انٹرفیس نہیں بناتا۔ نیچے دیے گئے پلگ اِن ڈیٹا یا انٹرفیس کے ہکس دیتے ہیں۔ انحصار نہ ہو تو سب کچھ نرمی سے کم ہو جاتا ہے: خاموشی سے چھپنا، کوئی خرابی نہیں، خالی کارڈ نہیں، جعلی 0 نہیں۔

**ماڈل فہرست کی تینوں صلاحیتیں ڈیفالٹ تھیم اور `dsh-claude-style` دونوں میں کام کرتی ہیں۔** پرومو کیپسول، پرووائیڈر گروپ سرنامے کے کریڈٹس اور ماڈل نام کے کلیدی الفاظ کی نمایاں کاری — تینوں دو الگ DOM پہچانتے ہیں: `dsh-claude-style` کی سطر کے عنصر پر `data-dsh-claude-provider` / `data-dsh-claude-model` ہوتے ہیں (یہ اس پلگ اِن کا تھیم پیچ رن ٹائم پر جوڑتا ہے، تھیم اپ گریڈ کے بعد خود درست ہو جاتا ہے)؛ ڈیفالٹ تھیم میں سطر کے نام والے نوڈ پر `data-provider-id` / `data-model-id` ہوتے ہیں اور گروپ سرنامہ `[data-menu-group-heading]` ہوتا ہے، وہاں پیچ کی ضرورت نہیں۔ دونوں میں سے کوئی DOM نہ ملے تو کچھ نہیں بنتا، خالی بیج بھی نہیں۔ **باقی اسٹائل ہیکس** (سیشن اعداد و شمار پٹی میں الفاظ کی گنتی سمیٹنا، رننگ ڈاٹ کا رنگ تھیم رنگ میں بدلنا وغیرہ) پہلے کی طرح صرف `dsh-claude-style` فعال ہونے پر لگائے جاتے ہیں۔ تھیم بدلنے پر لگائے گئے اسٹائل اور پچھلے دور کے کیپسول/نمایاں کاری صاف کر دیے جاتے ہیں۔

### کریڈٹس اور کوٹے کہاں سے آتے ہیں

| پلگ اِن | کیا دیتا ہے | یہ پلگ اِن کیا پڑھتا ہے |
| --- | --- | --- |
| `dsh-connect-workbuddy` | اکاؤنٹ کے کریڈٹس | `GET /plugins/dsh-connect-workbuddy/usage` (`region=cn` یا `global`)، جس میں کریڈٹس، جلد ختم ہونا، پرومو اور ریٹ لمٹ کی جانچ شامل ہے |
| `dsh-connect-trae` | اکاؤنٹ کے کریڈٹس | `GET /plugins/dsh-connect-trae/usage` (`region=cn` یا `ai`)، بین الاقوامی ورژن سبسکرپشن پر ہے، کریڈٹس کالم میں `—` دکھتا ہے |
| `dsh-connect-qoder` | اکاؤنٹ کے کریڈٹس | `GET /plugins/dsh-connect-qoder/usage` (`region=cn` یا `global`) |
| `dsh-connect-doubao` | ایک اکاؤنٹ کا کوٹہ | `GET /plugins/dsh-connect-doubao/quota`، `available` کو کریڈٹس مانتا ہے، `resetsAt` ری سیٹ اشارے میں جاتا ہے |
| `dsh-qwenwork-connect` | ملکی اور بین الاقوامی دونوں سائٹس کے کریڈٹس | `GET /plugins/dsh-qwenwork-connect/status?site=cn\|intl`، `remaining` کو کریڈٹس مانتا ہے، `nickname`/`account` اکاؤنٹ نام کے طور پر |
| `dsh-connect-minimaxcode` | MiniMax Code کا واحد اکاؤنٹ بیلنس | `GET /plugins/dsh-connect-minimaxcode/status`؛ `credits.total` کو کریڈٹس، `expiring` (3 دن میں) کو میعاد ختم ہونے والے، اور 30 دن کا عدد و `nextExpiryAtMs` اشارے کے لیے لیا جاتا ہے |
| `dsh-opencode-go` | تین ونڈو کا چکری کوٹہ | صرف `rolling` / `weekly` / `monthly` پڑھتا ہے، کریڈٹس پول میں شامل نہیں کرتا؛ ایک ونڈو نہ ہو تو پورا بلاک نہیں بنتا |
| `our-free-model` | مفت ماڈل چینل | `channel-pack` RPC سے چینل پول بیلنس پڑھتا ہے، `ofm:<id>` کے حساب سے گروپ |

### انٹرفیس اسٹائل ہکس

| پلگ اِن | انحصار کا اشارہ | اس پلگ اِن کی تبدیلی |
| --- | --- | --- |
| **`dsh-claude-style`** | `body[data-dsh-claude-style]` | ماڈل سطر کا پرومو کیپسول، گروپ سرنامے کا کریڈٹس بیج، ماڈل نام کے کلیدی الفاظ کی نمایاں کاری، سیشن اعداد و شمار پٹی میں الفاظ کی گنتی سمیٹنا، اِن پٹ حصے کی دو سطروں کا فاصلہ، رننگ ڈاٹ کو تھیم رنگ |
| `dsh-armory` | `.dsh-mcp-*` نوڈ یا انٹری ٹیئر کلید | نیچے دائیں `.dsh-mcp-fab` تیرتا گول بٹن ہٹانا؛ `fab` ٹیئر ہی واحد داخلہ ہو تو نہیں ہٹاتا |
| `dsh-task-progress` | `.dtp-overlay` | ٹاسک فہرست اور سیشن تصویری پٹی کے ٹکراؤ پر پٹی کو اوپر اٹھانا |
| `dsh-pocket` | `[data-mobile-nav="frame"]` | موبائل فریم کے لیے مخصوص اسٹائل، ڈیسک ٹاپ پر لاگو نہیں |
| `dsh-mobile-plugin` | سیشن ایونٹس کے تصویری بلاک | تصویری پٹی اسی کے طور پر اٹیچمنٹ کی بائٹس لیتی ہے، خود روٹ نہیں کھولتی |

### موبائل کے ساتھ

| پلگ اِن | کیا دیتا ہے |
| --- | --- |
| `dsh-pocket-plugin` | Node کی طرف کریڈٹس کا اسنیپ شاٹ یکجا کرتا ہے، تاکہ ایپ کے دائیں کالم میں دکھ سکے |
| `dsh-pocket-app` | موبائل ایپ، سنک شدہ کریڈٹس اور کوٹہ دکھاتی ہے |

## انسٹال

```sh
dsh plugin --profile web add dsh-connect-credits -w
```

## dsh-pocket کے ساتھ

یہ پلگ اِن الگ سے کام کرتا ہے، dsh-pocket پر منحصر نہیں۔ اگر [dsh-pocket-plugin](https://github.com/yekz/dsh-pocket-plugin) اور [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) دونوں انسٹال ہوں: یہ ریپوزٹری `GET /plugins/dsh-connect-credits/quota` اور `window.__DCC_CREDITS__.goQuota` کے ذریعے کوٹہ فیلڈ ظاہر کرتی ہے، اور dsh-pocket-plugin الگ سے Node کی طرف کریڈٹس کا اسنیپ شاٹ یکجا کر کے ایپ کے دائیں کالم میں دکھاتا ہے۔ تینوں ریپوزٹریاں ایک ہی کوٹہ فیلڈ معاہدہ شیئر کرتی ہیں۔

## سیکیورٹی کی بات

کریڈٹس کا ڈیٹا اُن کنیکٹر روٹس سے آتا ہے جہاں صارف پہلے ہی لاگ اِن ہے۔ یہ پلگ اِن اکاؤنٹ کی اسناد محفوظ نہیں کرتا اور کوئی نیا بغیر تصدیق اینڈ پوائنٹ شامل نہیں کرتا؛ کریڈٹس کے ڈیٹا پر لاگ نہیں رکھا جاتا (تھیم پیچ کے ری پلے اور ناکامی کی انتباہات پر رن لاگ بنتے ہیں)۔

## متعلقہ ریپوزٹریاں

| ریپوزٹری | کس کی ذمہ دار |
| --- | --- |
| [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) | ڈیسک ٹاپ Tauri شیل اور Android نیٹو شیل |
| [dsh-pocket-plugin](https://github.com/yekz/dsh-pocket-plugin) | DSH ہوسٹ پلگ اِن: فون سے سیٹنگز صفحے تک رسائی، مقامی پراکسی، تین کنکشن لائنیں |
| [dsh-pocket-relay](https://github.com/yekz/dsh-pocket-relay) | خود میزبان ریلے سرور |
| dsh-connect-credits (یہ ریپوزٹری) | کریڈٹس اور انٹرفیس پلگ اِن |

## لائسنس

[MITNC-1.0](https://github.com/the-shop/mitnc/blob/main/LICENSE)۔