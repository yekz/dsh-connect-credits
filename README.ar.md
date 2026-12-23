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
  <b>العربية</b> ·
  <a href="README.bn.md">বাংলা</a> ·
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

> **العربية:** إضافة لـ DeepSeek Harness (DSH) تجمع الأرصدة والأرصدة القريبة من الانتهاء والحصص من موصلات WorkBuddy / Trae / Qoder / Doubao / Qwen Work / MiniMax Code ومن `dsh-opencode-go` في لوحة جانبية قابلة للطي. للقراءة فقط: لا تُخزَّن بيانات اعتماد، ولا أتمتة لتسجيل الدخول، ولا نقاط وصول بلا مصادقة. التثبيت: `dsh plugin --profile web add dsh-connect-credits -w`.
>
> حين يتوزّع البيض على عدة أعشاش، المشكلة ليست في ما لم تحصل عليه، بل في كثرة القنوات والحسابات حتى تنتهي مدة الصلاحية دون أن تدري 🧺
>
> إضافة DSH مستقلة. تجمع أرصدة حسابات موصلات WorkBuddy وTrae وQoder وDoubao وQwen Work وMiniMax Code والأرصدة القريبة من الانتهاء، إضافة إلى حصص dsh-opencode-go الثلاث (5 ساعات / أسبوعية / شهرية)، في الشريط الجانبي — كل شيء في مكان واحد.

## أبرز الميزات

1️⃣ **البيض موزّع على عدة أعشاش، وكل عش فيه أكثر من حساب** 🧺

تُعرض أرصدة كل حساب موصل والأرصدة القريبة من الانتهاء مجمّعة بحسب القناة ← الحساب، مع الإجمالي وما يقترب من الانتهاء في لمحة واحدة. الإضافات غير المثبّتة تُخفى بهدوء، دون رسم بطاقات فارغة.

2️⃣ **أن تنتهي المدة دون أن تدري — هذه هي الخسارة الحقيقية** 🥚

تعرض اللوحة الجانبية لكل حساب أرصدته والأرصدة القريبة من الانتهاء، مع تمييز القيم القريبة من الانتهاء باللون البرتقالي. وعند طيّ اللوحة تبقى في سطر واحد بشكل كبسولة، وبالنقر عليها تظهر التفاصيل.

3️⃣ **العش المقيَّد بحدّ المعدل ينبّهك مسبقًا** ⏳

تقرأ اللوحة نتائج فحص المصدر العلوي مباشرة: تقييد المعدل، والازدحام، والصف، ونفاد الحصة، مع عدّاد تنازلي للتعافي. ولا تُعرض كبسولة على سطر النموذج إلا حين تتعذّر جميع الحسابات فعلًا.

4️⃣ **البيض يأتي من تسجيل الحضور في الموصلات، وهذه الإضافة لا تفعل ذلك بدلًا منك** 🔒

تقرأ فقط المسارات التي يكشفها الموصل أصلًا: لا تسجيل دخول بنفسها، ولا محاكاة لتسجيل الحضور، ولا تخزين لبيانات اعتماد الحساب، ولا نقطة وصول جديدة بلا مصادقة، ولا سجلات.

5️⃣ **يمكن عدّ البيض على الهاتف أيضًا** 📱

عند تثبيت dsh-pocket-plugin وdsh-pocket-app معًا، تُزامَن لقطة الأرصدة تلقائيًا إلى العمود الأيمن في الهاتف. تعمل هذه الإضافة باستقلال ولا تعتمد على dsh-pocket.

6️⃣ **شريط صور فوق حقل الكتابة** 🖼️

تُلصق الصور الناتجة في الجلسة الحالية فوق حقل الكتابة في صف من المصغّرات بارتفاع 40px؛ وبالنقر تُفتح الصورة بالحجم الكامل داخل الصفحة مع تنقّل يمينًا ويسارًا، ويمكن إدراجها في حقل الكتابة بنقرة واحدة. وعند غياب الصور لا يشغل الشريط أي مساحة. يحاذي الشريط الحافة الداخلية لبطاقة الإدخال ويجلس بجانب تميمة السمة؛ وإذا تعارض مع قائمة المهام يرتفع تلقائيًا، أما اللمس خارج المصغّرات فينفذ إلى قائمة الجلسات أسفله.

7️⃣ **تحسين واجهة DSH على الويب، خصوصًا على الهاتف** ✨

إزالة الإطار الخارجي من كبسولة حقل الكتابة، وتبسيط شريط الأدوات على الشاشات الضيقة، وإخفاء عدد الكلمات على الهاتف، وجعل لوحة الأرصدة قابلة للسحب. وجرى ترتيب شاشة قائمة النماذج أيضًا: أرصدة المجموعة على رأس المزوّد مباشرة، وكبسولة عرض في نهاية سطر النموذج (`限时免费`، `夜间折扣`، `Free now`)، والسطر المحدد حاليًا مظلّل بالكامل، وكلمات اسم النموذج المفتاحية مظلّلة وفق قائمتها الخاصة. كل ذلك يعمل في السمة الافتراضية وفي `dsh-claude-style` معًا: يتعرّف على سمات `data-dsh-claude-*` في سمة Claude، وعلى `data-provider-id` / `data-model-id` في السمة الافتراضية. وسمات الربط في سمة Claude تُصلح نفسها بعد الترقية عبر الرقعة.

## لقطات الشاشة

**① شريط ملخّص الأرصدة · القنوات والحسابات في مكان واحد**

لوحة قابلة للطي أسفل الشريط الجانبي: إجمالي الأرصدة، والأرصدة القريبة من الانتهاء، مجمّعة بحسب القناة ← الحساب، ولكل حساب سطر يضم الرصيد وما يقترب من الانتهاء. وعند الطيّ يبقى سطر كبسولة واحد.

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-credits-panel.webp" alt="شريط ملخّص الأرصدة في الشريط الجانبي على سطح المكتب: الإجمالي، وما يقترب من الانتهاء، وتفصيل بحسب القناة والحساب" width="100%">
</p>

**② قائمة النماذج · أرصدة المجموعات وكبسولات العروض وتظليل السطر الحالي**

إلى يمين رأس مجموعة المزوّد إجمالي أرصدة المجموعة؛ وفي نهاية سطر النموذج كبسولة بحسب عرض المصدر، والسطر المحدد حاليًا مظلّل بالكامل، فتعرف بنظرة واحدة أي الفئات مجانية أو مخفّضة.

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-model-list.webp" alt="قائمة النماذج: أرصدة مجموعة WorkBuddy، وكبسولتا مجاني لفترة محدودة وخصم ليلي، وتظليل السطر الحالي" width="320">
</p>

**③ شريط الصور والمعاينة · صورة كبيرة فوق حقل الكتابة مباشرة**

تظهر صور الجلسة فوق حقل الكتابة في صف من المصغّرات؛ وبالنقر تُعرض الصورة داخل الصفحة بالحجم الكامل مع تنقّل يمينًا ويسارًا، و`插入输入框` يدرجها في حقل الكتابة بنقرة، و`关闭` يخرج منها. وعند غياب الصور لا يشغل الشريط أي مساحة.

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-image-strip.webp" alt="شريط الصور والمعاينة: مصغّرات فوق حقل الكتابة، ومعاينة كبيرة داخل الصفحة، وزر الإدراج في حقل الكتابة" width="100%">
</p>

**الهاتف · منطقة الأرصدة في العمود الأيمن**

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/mobile-credits-panel.jpg" alt="منطقة الأرصدة في العمود الأيمن على الهاتف" width="320">
</p>

## ماذا تفعل هذه الإضافة

ثبّت حزمة واحدة، فيُضاف إلى أسفل الشريط الجانبي لوحة أرصدة قابلة للطي (وعند طيّها تصبح كبسولة في سطر واحد). وبالنقر عليها تُعرض المجموعات بحسب القناة ← الحساب ← الأرصدة / ما يقترب من الانتهاء.

- **مصادر البيانات**: مسارات الأرصدة في WorkBuddy وTrae وQoder وDoubao وQwen Work وMiniMax Code، ورصيد مجمّع القنوات في `channel-pack`، وحصص النوافذ الثلاث في `dsh-opencode-go` (`rolling` / `weekly` / `monthly`).
- **حقل الحصص**: يوفّر `GET /plugins/dsh-connect-credits/quota` حصصًا للقراءة فقط للتطبيق؛ ويُزامِن `window.__DCC_CREDITS__.goQuota` البيانات بالشكل نفسه. وإذا تعذّرت القراءة يغيب الحقل كاملًا، فيُخفي المستهلك ذلك القسم ولا يرسم صفرًا وهميًا.
- **مرجع الإعدادات**: إعداد تظليل الكلمات المفتاحية في `$DSH_HOME/dsh-connect-credits/keywords.json`، ويتشاركه جميع العملاء. أما localStorage فيبقى ذاكرة محلية احتياطية.
- **شريط صور الجلسة**: يقرأ كتل الصور في أحداث الجلسة ويأخذ البايتات عبر `session.attachment` في المضيف، دون فتح مسار HTTP خاص به. يزيل التكرار بحسب `attachmentId` بحد أقصى 30 صورة؛ وعند تعارضه مع قائمة المهام يرتفع تلقائيًا ليفسح المجال. ولا يستقبل الشريط النقر إلا على المصغّرات، وما عداها ينفذ لمسه إلى قائمة الجلسات أسفله.

خطافات كل تعديل على المظهر في [docs/DETAIL.md](docs/DETAIL.md). وقائمة الإضافات المدعومة والمطلوبة في القسم التالي.

## دعم الإضافات والتبعيات

لا تنتج هذه الإضافة بيانات بنفسها ولا ترسم واجهة المضيف. الإضافات التالية توفّر البيانات أو خطافات الواجهة. وعند غياب أي تبعية يتراجع كل شيء بهدوء: إخفاء صامت، بلا أخطاء، بلا بطاقات فارغة، وبلا أصفار وهمية.

**قدرات قائمة النماذج الثلاث تعمل في السمة الافتراضية وفي `dsh-claude-style` معًا.** كبسولة العرض، وأرصدة رأس مجموعة المزوّد، وتظليل الكلمات المفتاحية لأسماء النماذج — كلها تتعرّف على بنيتَي DOM: عنصر السطر في `dsh-claude-style` يحمل `data-dsh-claude-provider` / `data-dsh-claude-model` (تضيفهما رقعة السمة في هذه الإضافة وقت التشغيل، وتُصلح نفسها بعد ترقية السمة)؛ وفي السمة الافتراضية يحمل عقد الاسم في السطر `data-provider-id` / `data-model-id`، ورأس المجموعة هو `[data-menu-group-heading]`، فلا حاجة إلى رقعة. وإذا غابت البنيتان معًا لا يُرسم شيء، ولا شارة فارغة. أما **بقية تعديلات المظهر** (طيّ عدد الكلمات في شريط إحصاءات الجلسة، وتغيير لون نقطة التشغيل...) فما زالت تُحقن فقط عند تفعيل `dsh-claude-style`. وعند تبديل السمة تُمسح الأنماط المحقونة وكبسولات الجولة السابقة وتظليلها.

### مصادر الأرصدة والحصص

| الإضافة | ما توفّره | ما تقرأه هذه الإضافة |
| --- | --- | --- |
| `dsh-connect-workbuddy` | أرصدة الحساب | `GET /plugins/dsh-connect-workbuddy/usage` (`region=cn` أو `global`)، ويشمل الأرصدة وما يقترب من الانتهاء والعروض وفحص تقييد المعدل |
| `dsh-connect-trae` | أرصدة الحساب | `GET /plugins/dsh-connect-trae/usage` (`region=cn` أو `ai`)، والنسخة الدولية بنظام الاشتراك، ويظهر `—` في عمود الأرصدة |
| `dsh-connect-qoder` | أرصدة الحساب | `GET /plugins/dsh-connect-qoder/usage` (`region=cn` أو `global`) |
| `dsh-connect-doubao` | حصة حساب واحد | `GET /plugins/dsh-connect-doubao/quota`، ويُعتبر `available` رصيدًا، ويدخل `resetsAt` في تلميح إعادة الضبط |
| `dsh-qwenwork-connect` | أرصدة الموقعين المحلي والدولي | `GET /plugins/dsh-qwenwork-connect/status?site=cn\|intl`، ويُعتبر `remaining` رصيدًا، و`nickname`/`account` اسمًا للحساب |
| `dsh-connect-minimaxcode` | رصيد حساب واحد لـ MiniMax Code | `GET /plugins/dsh-connect-minimaxcode/status`؛ يُعتبر `credits.total` رصيدًا، و`expiring` (خلال 3 أيام) أرصدة قاربت على الانتهاء، ورقم 30 يومًا و`nextExpiryAtMs` للتلميح |
| `dsh-opencode-go` | حصة دورية بثلاث نوافذ | يقرأ `rolling` / `weekly` / `monthly` فقط، ولا تُجمع مع مجمّع الأرصدة؛ وإذا غابت نافذة لا يُرسم البلوك كاملًا |
| `our-free-model` | قناة النماذج المجانية | يقرأ رصيد مجمّع القنوات عبر RPC في `channel-pack`، ويجمّع بحسب `ofm:<id>` |

### خطافات مظهر الواجهة

| الإضافة | إشارة التبعية | ما تغيّره هذه الإضافة |
| --- | --- | --- |
| **`dsh-claude-style`** | `body[data-dsh-claude-style]` | كبسولة عرض سطر النموذج، وشارة أرصدة رأس المجموعة، وتظليل كلمات اسم النموذج، وطيّ عدد الكلمات في شريط إحصاءات الجلسة، والمسافة بين سطري منطقة الإدخال، ونقطة التشغيل بلون السمة |
| `dsh-armory` | عقد `.dsh-mcp-*` أو مفتاح فئة المدخل | إزالة الزر الدائري العائم `.dsh-mcp-fab` أسفل اليمين؛ ولا يُزال إذا كان `fab` هو المدخل الوحيد |
| `dsh-task-progress` | `.dtp-overlay` | رفع شريط الصور عند تعارضه مع قائمة المهام |
| `dsh-pocket` | `[data-mobile-nav="frame"]` | أنماط خاصة بإطار الهاتف، ولا تعمل على سطح المكتب |
| `dsh-mobile-plugin` | كتل الصور في أحداث الجلسة | يأخذ شريط الصور بايتات المرفقات بمنهجه، دون فتح مسار خاص به |

### التكامل مع الهاتف

| الإضافة | ما توفّره |
| --- | --- |
| `dsh-pocket-plugin` | يجمع لقطة الأرصدة على جانب Node لعرضها في العمود الأيمن للتطبيق |
| `dsh-pocket-app` | تطبيق الهاتف، ويعرض الأرصدة والحصص المزامَنة |

## التثبيت

```sh
dsh plugin --profile web add dsh-connect-credits -w
```

## التعاون مع dsh-pocket

تعمل هذه الإضافة باستقلال ولا تعتمد على dsh-pocket. وإذا ثُبّت [dsh-pocket-plugin](https://github.com/yekz/dsh-pocket-plugin) و[dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) معًا: يعرض هذا المستودع حقل الحصص عبر `GET /plugins/dsh-connect-credits/quota` و`window.__DCC_CREDITS__.goQuota`، ويجمع dsh-pocket-plugin على جانب Node لقطة الأرصدة لعرضها في العمود الأيمن للتطبيق. والمستودعات الثلاثة تتشارك عقد حقل الحصص نفسه.

## أساسيات الأمان

تأتي بيانات الأرصدة من مسارات الموصلات التي سجّل المستخدم دخوله إليها بالفعل. لا تحفظ هذه الإضافة بيانات اعتماد الحسابات ولا تضيف نقطة وصول بلا مصادقة؛ ولا تُسجَّل سجلات على بيانات الأرصدة (سجلات التشغيل تنشأ من إعادة تشغيل رقعة السمة وتحذيرات الفشل).

## مستودعات ذات صلة

| المستودع | ما يتولّاه |
| --- | --- |
| [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) | غلاف Tauri لسطح المكتب والغلاف الأصلي لأندرويد |
| [dsh-pocket-plugin](https://github.com/yekz/dsh-pocket-plugin) | إضافة مضيف DSH: الوصول إلى صفحة الإعدادات من الهاتف، والوكيل المحلي، وثلاثة مسارات اتصال |
| [dsh-pocket-relay](https://github.com/yekz/dsh-pocket-relay) | خادم ترحيل تستضيفه بنفسك |
| dsh-connect-credits (هذا المستودع) | إضافة الأرصدة والواجهة |

## الترخيص

[MITNC-1.0](https://github.com/the-shop/mitnc/blob/main/LICENSE).