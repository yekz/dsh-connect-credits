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
  <b>हिन्दी</b> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a> ·
  <a href="README.ar.md">العربية</a> ·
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

> **हिन्दी:** एक DeepSeek Harness (DSH) प्लगइन, जो WorkBuddy / Trae / Qoder / Doubao / Qwen Work / MiniMax Code कनेक्टरों और `dsh-opencode-go` के क्रेडिट, समाप्त होने वाले क्रेडिट और कोटा को एक समेटने योग्य साइडबार पैनल में इकट्ठा करता है। पूरी तरह रीड-ओनली: कोई क्रेडेंशियल संग्रहीत नहीं, कोई लॉगिन ऑटोमेशन नहीं, कोई बिना-प्रमाणीकरण एंडपॉइंट नहीं। इंस्टॉल करें: `dsh plugin --profile web add dsh-connect-credits -w`।
>
> अंडे ज़्यादा मिल जाएँ तो सबसे बुरी बात यह नहीं कि कुछ मिला ही नहीं; बुरी बात यह है कि इतने चैनल और इतने खाते जुड़ जाते हैं कि कौन-सा अंडा कब बेकार हो गया, पता ही नहीं चलता 🧺
>
> एक स्वतंत्र DSH प्लगइन। WorkBuddy, Trae, Qoder, Doubao, Qwen Work, MiniMax Code जैसे कनेक्टर खातों के क्रेडिट और जल्द समाप्त होने वाले क्रेडिट, साथ ही dsh-opencode-go का 5 घंटे / साप्ताहिक / मासिक तीन-विंडो कोटा, साइडबार में एक जगह इकट्ठा — एक नज़र में पूरी तस्वीर।

## मुख्य विशेषताएँ

1️⃣ **अंडे कई घोंसलों में बिखरे हैं, और हर घोंसले में एक से ज़्यादा खाते** 🧺

हर कनेक्टर खाते के क्रेडिट और जल्द समाप्त होने वाले क्रेडिट, चैनल → खाता के क्रम में समूह से दिखते हैं; कुल और जल्द समाप्त होने वाली रकम एक नज़र में। जो प्लगइन इंस्टॉल नहीं हैं वे चुपचाप छिप जाते हैं, खाली कार्ड नहीं बनते।

2️⃣ **अंडा बेकार हो जाए और पता ही न चले, यही असली घाटा है** 🥚

साइडबार पैनल हर खाते के लिए क्रेडिट और जल्द समाप्त होने वाले क्रेडिट की सूची दिखाता है, जल्द खत्म होने वाले मान नारंगी रंग में। पैनल सिमटने पर एक पंक्ति की गोली बन जाता है, क्लिक करके विवरण देखा जा सकता है।

3️⃣ **जिस घोंसले पर दर-सीमा लगी है, वहाँ पहले से चेतावनी** ⏳

पैनल कनेक्टर के अपस्ट्रीम जाँच के नतीजे सीधे पढ़ता है: दर-सीमा, भीड़, कतार, कोटा खत्म — साथ में रिकवरी का काउंटडाउन। मॉडल पंक्ति पर कैप्सूल तभी लगता है जब सभी खाते सचमुच काम न कर रहे हों।

4️⃣ **अंडे कनेक्टर के चेक-इन से जमा होते हैं, यह प्लगइन आपकी जगह नहीं जुटाता** 🔒

सिर्फ़ वही रूट पढ़ता है जो कनेक्टर पहले से खोलता है — न खुद लॉगिन करता है, न चेक-इन की नकल, न खाता क्रेडेंशियल सहेजना, न कोई नया बिना-प्रमाणीकरण एंडपॉइंट, न लॉग।

5️⃣ **फ़ोन पर भी अंडे गिने जा सकते हैं** 📱

dsh-pocket-plugin और dsh-pocket-app दोनों इंस्टॉल हों तो क्रेडिट स्नैपशॉट अपने-आप फ़ोन के दाएँ कॉलम में सिंक हो जाता है। यह प्लगइन स्वतंत्र रूप से काम करता है, dsh-pocket पर निर्भर नहीं।

6️⃣ **इनपुट बॉक्स के ऊपर एक इमेज स्ट्रिप** 🖼️

मौजूदा सत्र में बनी तस्वीरें इनपुट बॉक्स के ऊपर चिपक जाती हैं — 40px थंबनेल की एक कतार; क्लिक करने पर पेज के भीतर बड़ी तस्वीर खुलती है, बाएँ-दाएँ जाकर अगली-पिछली तस्वीर देखी जा सकती है, और एक क्लिक में तस्वीर इनपुट बॉक्स में डाली जा सकती है। तस्वीरें न हों तो पूरी पट्टी जगह नहीं लेती। पट्टी इनपुट कार्ड के भीतरी किनारे से सटी रहती है और थीम के मस्कॉट के बगल में बैठती है; टास्क सूची से टकराव होने पर अपने-आप ऊपर उठ जाती है, और थंबनेल के बाहर के हिस्से पर टच नीचे की सत्र सूची तक पार हो जाता है।

7️⃣ **DSH वेब UI, खासकर मोबाइल पर बेहतर** ✨

इनपुट बॉक्स के कैप्सूल से बाहरी बॉर्डर हटाना, संकरी स्क्रीन पर टूलबार छोटा करना, फ़ोन पर शब्द-गिनती छिपाना, क्रेडिट पैनल को खींचने योग्य बनाना। मॉडल सूची वाली स्क्रीन भी सँवारी गई है: प्रोवाइडर समूह के शीर्षक पर सीधे उस समूह के क्रेडिट, मॉडल पंक्ति के अंत में प्रोमो कैप्सूल (`限时免费`, `夜间折扣`, `Free now`), चालू चयनित पंक्ति पूरी हाइलाइट, मॉडल नाम के कीवर्ड अपनी शब्द-सूची के हिसाब से हाइलाइट। ये सब डिफ़ॉल्ट थीम और `dsh-claude-style` दोनों में काम करते हैं: Claude थीम के `data-dsh-claude-*` विशेषताओं को भी पहचानते हैं और डिफ़ॉल्ट थीम के `data-provider-id` / `data-model-id` को भी। Claude थीम की बाइंडिंग विशेषताएँ अपग्रेड के बाद पैच से खुद ठीक हो जाती हैं।

## स्क्रीनशॉट

**① क्रेडिट सारांश पट्टी · चैनल और खाते एक जगह**

साइडबार के निचले हिस्से में एक समेटने योग्य पैनल: कुल क्रेडिट, जल्द समाप्त होने वाले क्रेडिट, चैनल → खाता के क्रम में समूह, हर खाते की एक पंक्ति में क्रेडिट और जल्द समाप्ति। सिमटने पर सिर्फ़ एक पंक्ति की गोली बचती है।

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-credits-panel.webp" alt="डेस्कटॉप साइडबार की क्रेडिट सारांश पट्टी: कुल, जल्द समाप्ति और चैनल-वार खाता-वार विवरण" width="100%">
</p>

**② मॉडल सूची · समूह के क्रेडिट, प्रोमो कैप्सूल और चालू पंक्ति हाइलाइट**

प्रोवाइडर समूह के शीर्षक के दाईं ओर उस समूह के कुल क्रेडिट; मॉडल पंक्ति के अंत में अपस्ट्रीम प्रोमो के हिसाब से कैप्सूल, चालू चयनित पंक्ति पूरी हाइलाइट — एक नज़र में पता चलता है कौन-से टियर मुफ़्त या छूट पर हैं।

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-model-list.webp" alt="मॉडल सूची: WorkBuddy समूह के क्रेडिट, सीमित समय मुफ़्त और रात्रि छूट के कैप्सूल, चालू पंक्ति हाइलाइट" width="320">
</p>

**③ इमेज स्ट्रिप और प्रीव्यू · इनपुट बॉक्स के ऊपर सीधे बड़ी तस्वीर**

सत्र में बनी तस्वीरें इनपुट बॉक्स के ऊपर थंबनेल की कतार में लगती हैं; क्लिक करने पर पेज के भीतर बड़ी तस्वीर, बाएँ-दाएँ जाकर अगली-पिछली तस्वीर देखिए, `插入输入框` से एक क्लिक में इनपुट बॉक्स में डालिए, `关闭` से बाहर। तस्वीरें न हों तो पूरी पट्टी जगह नहीं लेती।

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-image-strip.webp" alt="इमेज स्ट्रिप और प्रीव्यू: इनपुट बॉक्स के ऊपर थंबनेल, पेज के भीतर बड़ी तस्वीर का प्रीव्यू और इनपुट बॉक्स में डालने का बटन" width="100%">
</p>

**मोबाइल · दाएँ कॉलम का क्रेडिट क्षेत्र**

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/mobile-credits-panel.jpg" alt="मोबाइल के दाएँ कॉलम का क्रेडिट क्षेत्र" width="320">
</p>

## यह क्या करता है

एक पैकेज इंस्टॉल कीजिए, साइडबार के निचले हिस्से में एक समेटने योग्य क्रेडिट पैनल जुड़ जाता है (सिमटने पर एक पंक्ति की गोली)। क्लिक करने पर चैनल → खाता → क्रेडिट / जल्द समाप्ति के क्रम में समूह से दिखता है।

- **डेटा के स्रोत**: WorkBuddy, Trae, Qoder, Doubao, Qwen Work, MiniMax Code के क्रेडिट रूट, `channel-pack` का चैनल-पूल बैलेंस, और `dsh-opencode-go` का तीन-विंडो कोटा (`rolling` / `weekly` / `monthly`)।
- **कोटा फ़ील्ड**: `GET /plugins/dsh-connect-credits/quota` App को रीड-ओनली कोटा देता है; `window.__DCC_CREDITS__.goQuota` वही आकार का डेटा सिंक करता है। पढ़ा न जाए तो पूरा फ़ील्ड गायब रहता है, उपभोक्ता वह हिस्सा छिपा देता है, नकली 0 नहीं दिखाता।
- **कॉन्फ़िग का अधिकार**: कीवर्ड हाइलाइट कॉन्फ़िग `$DSH_HOME/dsh-connect-credits/keywords.json` में है, सभी क्लाइंट एक ही साझा करते हैं। localStorage सिर्फ़ स्थानीय कैश के तौर पर रहता है।
- **सत्र इमेज स्ट्रिप**: सत्र इवेंट के इमेज ब्लॉक पढ़ता है, होस्ट के `session.attachment` से बाइट्स लेता है, खुद कोई HTTP रूट नहीं खोलता। `attachmentId` के आधार पर दोहराव हटाता है, अधिकतम 30 तस्वीरें; टास्क सूची से टकराव होने पर अपने-आप ऊपर उठकर रास्ता छोड़ता है। स्ट्रिप सिर्फ़ थंबनेल पर क्लिक लेती है, बाकी हिस्से पर टच नीचे की सत्र सूची तक पार हो जाता है।

हर स्टाइल बदलाव का हुक [docs/DETAIL.md](docs/DETAIL.md) में है। समर्थित और आवश्यक प्लगइन की सूची अगले हिस्से में।

## प्लगइन समर्थन और निर्भरताएँ

यह प्लगइन खुद डेटा नहीं बनाता और होस्ट का इंटरफ़ेस नहीं बनाता। नीचे दिए प्लगइन डेटा या इंटरफ़ेस हुक देते हैं। निर्भरता न हो तो सब कुछ सहजता से घट जाता है: चुपचाप छिपना, कोई त्रुटि नहीं, खाली कार्ड नहीं, नकली 0 नहीं।

**मॉडल सूची की तीनों क्षमताएँ डिफ़ॉल्ट थीम और `dsh-claude-style` दोनों में काम करती हैं।** प्रोमो कैप्सूल, प्रोवाइडर समूह शीर्षक के क्रेडिट और मॉडल नाम के कीवर्ड हाइलाइट — तीनों दो अलग DOM पहचानते हैं: `dsh-claude-style` की पंक्ति-एलिमेंट पर `data-dsh-claude-provider` / `data-dsh-claude-model` होते हैं (इन्हें इस प्लगइन का थीम पैच रनटाइम पर जोड़ता है, थीम अपग्रेड के बाद खुद ठीक हो जाता है); डिफ़ॉल्ट थीम में पंक्ति के नाम-नोड पर `data-provider-id` / `data-model-id` होते हैं और समूह शीर्षक `[data-menu-group-heading]` होता है, यहाँ पैच की ज़रूरत नहीं। दोनों में से कोई DOM न मिले तो कुछ नहीं बनता, खाली बैज भी नहीं। **बाकी स्टाइल हैक** (सत्र सांख्यिकी पट्टी में शब्द-गिनती समेटना, रनिंग डॉट का रंग थीम रंग में बदलना आदि) अब भी सिर्फ़ `dsh-claude-style` चालू होने पर लगाए जाते हैं। थीम बदलने पर लगाए गए स्टाइल और पिछले दौर के कैप्सूल/हाइलाइट साफ़ कर दिए जाते हैं।

### क्रेडिट और कोटा के स्रोत

| प्लगइन | क्या देता है | यह प्लगइन क्या पढ़ता है |
| --- | --- | --- |
| `dsh-connect-workbuddy` | खाते के क्रेडिट | `GET /plugins/dsh-connect-workbuddy/usage` (`region=cn` या `global`), जिसमें क्रेडिट, जल्द समाप्ति, प्रोमो और दर-सीमा जाँच शामिल है |
| `dsh-connect-trae` | खाते के क्रेडिट | `GET /plugins/dsh-connect-trae/usage` (`region=cn` या `ai`), अंतरराष्ट्रीय संस्करण सब्सक्रिप्शन-आधारित है, क्रेडिट कॉलम में `—` दिखता है |
| `dsh-connect-qoder` | खाते के क्रेडिट | `GET /plugins/dsh-connect-qoder/usage` (`region=cn` या `global`) |
| `dsh-connect-doubao` | एकल खाते का कोटा | `GET /plugins/dsh-connect-doubao/quota`, `available` को क्रेडिट मानता है, `resetsAt` रीसेट संकेत में जाता है |
| `dsh-qwenwork-connect` | घरेलू और अंतरराष्ट्रीय दोनों साइटों के क्रेडिट | `GET /plugins/dsh-qwenwork-connect/status?site=cn\|intl`, `remaining` को क्रेडिट मानता है, `nickname`/`account` खाता नाम के तौर पर |
| `dsh-connect-minimaxcode` | MiniMax Code का एकल-खाता बैलेंस | `GET /plugins/dsh-connect-minimaxcode/status`; `credits.total` को क्रेडिट, `expiring` (3 दिनों में) को समाप्ति, और 30-दिन का आँकड़ा व `nextExpiryAtMs` संकेत के लिए माना जाता है |
| `dsh-opencode-go` | तीन-विंडो चक्रीय कोटा | सिर्फ़ `rolling` / `weekly` / `monthly` पढ़ता है, क्रेडिट पूल में नहीं जोड़ता; एक विंडो न हो तो पूरा ब्लॉक नहीं बनता |
| `our-free-model` | मुफ़्त मॉडल चैनल | `channel-pack` RPC से चैनल-पूल बैलेंस पढ़ता है, `ofm:<id>` के हिसाब से समूह |

### इंटरफ़ेस स्टाइल हुक

| प्लगइन | निर्भरता संकेत | इस प्लगइन का बदलाव |
| --- | --- | --- |
| **`dsh-claude-style`** | `body[data-dsh-claude-style]` | मॉडल पंक्ति का प्रोमो कैप्सूल, समूह शीर्षक का क्रेडिट बैज, मॉडल नाम कीवर्ड हाइलाइट, सत्र सांख्यिकी पट्टी में शब्द-गिनती समेटना, इनपुट क्षेत्र की दो पंक्तियों का अंतर, रनिंग डॉट को थीम रंग |
| `dsh-armory` | `.dsh-mcp-*` नोड या एंट्री टियर कुंजी | नीचे दाएँ `.dsh-mcp-fab` तैरता गोल बटन हटाना; `fab` टियर ही एकमात्र प्रवेश हो तो नहीं हटाता |
| `dsh-task-progress` | `.dtp-overlay` | टास्क सूची और सत्र इमेज स्ट्रिप के टकराव पर स्ट्रिप को ऊपर उठाना |
| `dsh-pocket` | `[data-mobile-nav="frame"]` | मोबाइल फ़्रेम के लिए विशेष स्टाइल, डेस्कटॉप पर लागू नहीं |
| `dsh-mobile-plugin` | सत्र इवेंट के इमेज ब्लॉक | इमेज स्ट्रिप इसी के तरीके से अटैचमेंट बाइट्स लेती है, खुद रूट नहीं खोलती |

### मोबाइल के साथ

| प्लगइन | क्या देता है |
| --- | --- |
| `dsh-pocket-plugin` | Node पक्ष पर क्रेडिट स्नैपशॉट इकट्ठा करता है, ताकि App के दाएँ कॉलम में दिख सके |
| `dsh-pocket-app` | मोबाइल App, सिंक हुए क्रेडिट और कोटा दिखाता है |

## इंस्टॉल

```sh
dsh plugin --profile web add dsh-connect-credits -w
```

## dsh-pocket के साथ

यह प्लगइन स्वतंत्र रूप से काम करता है, dsh-pocket पर निर्भर नहीं। अगर [dsh-pocket-plugin](https://github.com/yekz/dsh-pocket-plugin) और [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) दोनों इंस्टॉल हों: यह रिपॉज़िटरी `GET /plugins/dsh-connect-credits/quota` और `window.__DCC_CREDITS__.goQuota` के ज़रिए कोटा फ़ील्ड खोलती है, और dsh-pocket-plugin अलग से Node पक्ष पर क्रेडिट स्नैपशॉट इकट्ठा करके App के दाएँ कॉलम में दिखाता है। तीनों रिपॉज़िटरी एक ही कोटा फ़ील्ड अनुबंध साझा करती हैं।

## सुरक्षा की बातें

क्रेडिट डेटा उन कनेक्टर रूट से आता है जहाँ उपयोगकर्ता पहले से लॉगिन है। यह प्लगइन खाता क्रेडेंशियल नहीं सहेजता और कोई नया बिना-प्रमाणीकरण एंडपॉइंट नहीं जोड़ता; क्रेडिट डेटा पर लॉग नहीं रखा जाता (थीम पैच के रीप्ले और विफलता चेतावनियों पर रन लॉग बनते हैं)।

## संबंधित रिपॉज़िटरी

| रिपॉज़िटरी | किसके लिए ज़िम्मेदार |
| --- | --- |
| [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) | डेस्कटॉप Tauri शेल और Android नेटिव शेल |
| [dsh-pocket-plugin](https://github.com/yekz/dsh-pocket-plugin) | DSH होस्ट प्लगइन: फ़ोन से सेटिंग पेज तक पहुँच, स्थानीय प्रॉक्सी, तीन कनेक्शन लाइनें |
| [dsh-pocket-relay](https://github.com/yekz/dsh-pocket-relay) | स्वयं होस्ट किया जाने वाला रिले सर्वर |
| dsh-connect-credits (यह रिपॉज़िटरी) | क्रेडिट और इंटरफ़ेस प्लगइन |

## लाइसेंस

[MITNC-1.0](https://github.com/the-shop/mitnc/blob/main/LICENSE)।