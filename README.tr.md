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
  <a href="README.ur.md">اردو</a> ·
  <a href="README.id.md">Bahasa Indonesia</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <b>Türkçe</b>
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

> **Özet:** WorkBuddy / Trae / Qoder / Doubao / Qwen Work / MiniMax Code bağlayıcılarından ve `dsh-opencode-go`'dan gelen kredi, süresi yaklaşan kredi ve kota bilgilerini daraltılabilir bir kenar çubuğu panelinde toplayan bir DeepSeek Harness (DSH) eklentisi. Salt okunur: kimlik bilgisi saklanmaz, oturum açma otomatikleştirilmez, kimlik doğrulaması istemeyen uç nokta eklenmez. Kurulum: `dsh plugin --profile web add dsh-connect-credits -w`.

> Krediler birden çok yuvaya dağılmış, her yuvada da birden fazla hesap var. Asıl can sıkıcı olan bir şeyi kaçırmak değil; o kadar çok kanal ve hesap var ki süresi dolduğunda haberin bile olmuyor 🧺
>
> Bağımsız bir DSH eklentisi. WorkBuddy, Trae, Qoder, Doubao, Qwen Work, MiniMax Code gibi bağlayıcı hesaplarının kredilerini ve süresi yaklaşan kredilerini, `dsh-opencode-go`'nun 5 saatlik / haftalık / aylık üç penceresini tek yerde görebilmeniz için kenar çubuğunda toplar.

## Öne çıkanlar

1️⃣ **Krediler birkaç yuvaya dağılmış, üstelik her yuvada birden fazla hesap var** 🧺

Her bağlayıcı hesabının kredileri ve süresi yaklaşan kredileri kanal → hesap sırasıyla gruplanır; toplam ile süresi yaklaşan tutar bir bakışta görünür. Kurulu olmayan eklentiler sessizce gizlenir, boş kart çizilmez.

2️⃣ **Asıl kayıp, süresi dolduğunda haberin olmaması** 🥚

Kenar çubuğu paneli her hesap için kredileri ve süresi yaklaşan kredileri listeler; yaklaşan değerler turuncu gösterilir. Panel daraltıldığında tek satırlık bir kapsüle dönüşür, tıklayınca ayrıntılar açılır.

3️⃣ **Yuvaya hız sınırı gelmeden önce bir uyarı** ⏳

Panel, bağlayıcının üst akış yoklamalarının sonucunu doğrudan okur: hız sınırı, yoğunluk, kuyruk, tükenme — her biri kalan süre sayacıyla. Bir model satırına kapsül ancak arkasındaki tüm hesaplar gerçekten kullanılamazsa takılır.

4️⃣ **Krediler bağlayıcı check-in'leriyle birikir; bu eklenti o işi sizin yerinize yapmaz** 🔒

Yalnızca bağlayıcıların zaten açık ettiği rotaları okur: kendi oturum açmaz, check-in taklidi yapmaz, hesap kimlik bilgisi saklamaz, kimlik doğrulaması istemeyen uç nokta eklemez, günlük tutmaz.

5️⃣ **Telefonda da kredi sayımı** 📱

dsh-pocket-plugin ile dsh-pocket-app birlikte kuruluysa kredi anlık görüntüsü telefonun sağ sütununa otomatik eşitlenir. Bu eklenti tek başına çalışır, dsh-pocket'a bağımlı değildir.

6️⃣ **Giriş kutusunun üstünde bir görsel şeridi** 🖼️

Geçerli oturumda üretilen görseller giriş kutusunun üstünde 40px'lik küçük resimlerden oluşan tek sıra hâlinde durur. Tıklayınca sayfa içinde büyük görünür, sağa sola geçilir, tek tıkla giriş kutusuna geri konur. Görsel yoksa şerit hiç yer kaplamaz. Şerit giriş kartının iç kenarına hizalanır ve temanın maskotuyla yan yana durur; görev listesiyle çakıştığında kendiliğinden yukarı kayar. Küçük resimlerin dışındaki şerit bölgesinde dokunma, altındaki oturum listesine geçer.

7️⃣ **DSH web arayüzü, özellikle mobilde iyileştirildi** ✨

Giriş kutusu kapsülünün dış çerçevesi kalkar, dar ekranda araç çubuğu sadeleşir, telefonda sözcük sayısı gizlenir, kredi paneli sürüklenebilir. Model listesi ekranı da aynı şekilde toparlandı: sağlayıcı grup başlığı o grubun kredisini taşır, model satırlarının sonuna üst akış kampanyasına göre kapsül eklenir (`限时免费`, `夜间折扣`, `Free now`), seçili satırın tamamı vurgulanır, model adındaki anahtar sözcükler kendi sözlüğünüze göre vurgulanır. Bunlar hem varsayılan temada hem `dsh-claude-style` altında çalışır: Claude temasının `data-dsh-claude-*` niteliklerini de, varsayılan temanın `data-provider-id` / `data-model-id` niteliklerini de tanır. Claude temasındaki bağlama niteliklerini yama, yükseltmeden sonra kendisi onarır.

## Ekran görüntüleri

**① Kredi özeti · tüm kanallar ve hesaplar tek yerde**

Kenar çubuğunun altında daraltılabilir bir panel: toplam kredi, süresi yaklaşan kredi, kanal → hesap sırasıyla gruplanır; her hesap için bir satırda kredi ve yaklaşan süre. Panel daraltıldığında geriye tek satırlık kapsül kalır.

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-credits-panel.webp" alt="Masaüstü kenar çubuğundaki kredi özeti: toplam, yaklaşan süre ve kanal ile hesap bazında döküm" width="100%">
</p>

**② Model listesi · grup başına kredi, kampanya kapsülleri ve geçerli satır vurgusu**

Sağlayıcı grup başlığının sağında o grubun kredi toplamı yer alır; model satırlarının sonunda üst akış kampanyasına göre kapsül bulunur, seçili satır baştan sona vurgulanır — hangi kademelerin ücretsiz ya da indirimli olduğu bir bakışta anlaşılır.

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-model-list.webp" alt="Model listesi: WorkBuddy grup kredisi, süreli ücretsiz ve gece indirimi kapsülleri, geçerli satır vurgusu" width="320">
</p>

**③ Görsel şeridi ve önizleme · giriş kutusunun üstünde doğrudan büyük görünüm**

Oturumda üretilen görseller giriş kutusunun üstünde küçük resim sırası olarak durur; tıklayınca sayfa içinde büyük görünür ve sağa sola geçilir. `插入输入框` görseli giriş kutusuna geri koyar, `关闭` önizlemeyi kapatır. Görsel yoksa şerit hiç yer kaplamaz.

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-image-strip.webp" alt="Görsel şeridi ve önizleme: giriş kutusunun üstünde küçük resimler, sayfa içinde büyük önizleme ve giriş kutusuna ekle düğmesi" width="100%">
</p>

**Telefon · sağ sütundaki kredi alanı**

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/mobile-credits-panel.jpg" alt="Telefonun sağ sütunundaki kredi alanı" width="320">
</p>

## Bu eklenti ne yapar

Tek bir paket kurun, kenar çubuğunun altında daraltılabilir bir kredi paneli belirir (daraltıldığında tek satırlık kapsül). Açtığınızda kanal → hesap → kredi / süresi yaklaşan sırasıyla gruplanmış olarak görürsünüz.

- **Veri kaynakları**: WorkBuddy, Trae, Qoder, Doubao, Qwen Work, MiniMax Code kredi rotaları, `channel-pack` kanal havuzu bakiyesi ve `dsh-opencode-go`'nun üç pencereli kotası (`rolling` / `weekly` / `monthly`).
- **Kota alanı**: `GET /plugins/dsh-connect-credits/quota` uygulamaya salt okunur kota verir; `window.__DCC_CREDITS__.goQuota` aynı biçimdeki veriyi eşitler. Okunamadığında alan tamamen eksik olur, tüketen taraf o bölümü gizler; sahte 0 çizilmez.
- **Yapılandırmanın kaynağı**: anahtar sözcük vurgusu ayarları `$DSH_HOME/dsh-connect-credits/keywords.json` dosyasındadır ve tüm istemciler tek bir kopyayı paylaşır. localStorage yalnızca cihaz başına önbellektir.
- **Oturum görsel şeridi**: oturum olaylarındaki görsel bloklarını okur, baytları ana makinenin `session.attachment`'ı üzerinden alır — kendi HTTP rotasını açmaz. `attachmentId` ile tekrarlar ayıklanır, üst sınır 30 görseldir. Görev listesiyle çakıştığında şerit kendiliğinden yukarı kayar. Şerit yalnızca küçük resimlerdeki tıklamaları alır; geri kalan alanda dokunma altındaki oturum listesine geçer.

Her stil değişikliğinin kancaları [docs/DETAIL.md](docs/DETAIL.md) içinde. Desteklenen ve gerekli eklentilerin listesi bir sonraki bölümde.

## Eklenti desteği ve bağımlılıklar

Bu eklenti kendi başına veri üretmez ve ana makinenin arayüzünü çizmez. Aşağıdaki eklentiler veriyi ya da arayüz kancalarını sağlar. Bağımlılık eksikse her zaman sessizce geri çekilir: gizler, hata vermez, boş kart da sahte 0 da çizmez.

**Model listesindeki üç yetenek hem varsayılan temada hem `dsh-claude-style` altında çalışır.** Kampanya kapsülleri, sağlayıcı grup başlığındaki krediler ve model adı anahtar sözcük vurgusu iki ayrı DOM'u tanır: `dsh-claude-style` satırlarında `data-dsh-claude-provider` / `data-dsh-claude-model` bulunur (bu eklentinin tema yaması çalışma anında ekler, tema yükseltmesinden sonra kendini onarır); varsayılan temada satır içindeki ad düğümü `data-provider-id` / `data-model-id` taşır, grup başlığı da `[data-menu-group-heading]` olduğundan yamaya gerek kalmaz. İki DOM da yoksa hiçbir şey çizilmez, boş rozet de çizilmez. **Diğer stil hack'leri** (oturum istatistik çubuğundaki sözcük sayısını toplamak, çalışma noktasının rengini değiştirmek vb.) hâlâ yalnızca `dsh-claude-style` etkinken enjekte edilir. Tema değiştiğinde enjekte edilmiş stiller ve önceki turun kapsülleri / vurguları temizlenir.

### Kredi ve kota kaynakları

| Eklenti | Sağladığı | Bu eklentinin okuduğu |
| --- | --- | --- |
| `dsh-connect-workbuddy` | Hesap kredileri | `GET /plugins/dsh-connect-workbuddy/usage` (`region=cn` veya `global`); kredi, yaklaşan süre, kampanya ve hız sınırı yoklamaları dahil |
| `dsh-connect-trae` | Hesap kredileri | `GET /plugins/dsh-connect-trae/usage` (`region=cn` veya `ai`); uluslararası sürüm aboneliğe dayalı olduğundan kredi sütununda `—` görünür |
| `dsh-connect-qoder` | Hesap kredileri | `GET /plugins/dsh-connect-qoder/usage` (`region=cn` veya `global`) |
| `dsh-connect-doubao` | Tek hesap kotası | `GET /plugins/dsh-connect-doubao/quota`; `available` kredi sayılır, `resetsAt` sıfırlama ipucuna girer |
| `dsh-qwenwork-connect` | Yurt içi / yurt dışı iki site kredisi | `GET /plugins/dsh-qwenwork-connect/status?site=cn\|intl`; `remaining` kredi sayılır, `nickname`/`account` hesap adı olur |
| `dsh-connect-minimaxcode` | MiniMax Code tek hesap bakiyesi | `GET /plugins/dsh-connect-minimaxcode/status`; `credits.total` kredi, `expiring` (3 gün içinde) süresi yaklaşan kredi sayılır; 30 günlük değer ve `nextExpiryAtMs` bitiş ipucunu besler |
| `dsh-opencode-go` | Üç pencereli dönen kota | Yalnızca `rolling` / `weekly` / `monthly` okunur, kredi havuzuna eklenmez; bir pencere eksikse blok hiç çizilmez |
| `our-free-model` | Ücretsiz model kanalları | Kanal havuzu bakiyesini `channel-pack` RPC üzerinden okur, `ofm:<id>` bazında gruplar |

### Arayüz stili kancaları

| Eklenti | Bağımlılık sinyali | Bu eklentinin değişikliği |
| --- | --- | --- |
| **`dsh-claude-style`** | `body[data-dsh-claude-style]` | Model satırı kampanya kapsülleri, grup başlığı kredi rozetleri, model adı anahtar sözcük vurgusu, oturum istatistik çubuğunda sözcük sayısının toplanması, giriş alanında iki satır aralığı, çalışma noktasının tema rengine boyanması |
| `dsh-armory` | `.dsh-mcp-*` düğümü ya da giriş kademesi anahtarı | Sağ alttaki `.dsh-mcp-fab` yüzen yuvarlak düğmeyi kaldırır; `fab` kademesi tek giriş noktasıysa kaldırmaz |
| `dsh-task-progress` | `.dtp-overlay` | Görev listesi ile oturum görsel şeridi çakıştığında şeridi yukarı kaldırır |
| `dsh-pocket` | `[data-mobile-nav="frame"]` | Yalnızca telefon çerçevesine özel stiller; masaüstünde etkisi yok |
| `dsh-mobile-plugin` | Oturum olaylarındaki görsel blokları | Görsel şeridi ek baytları bu eklentinin ölçütüyle alır, kendi rotasını açmaz |

### Telefon tarafıyla birlikte çalışma

| Eklenti | Sağladığı |
| --- | --- |
| `dsh-pocket-plugin` | Kredi anlık görüntüsünü Node tarafında toplayıp uygulamanın sağ sütununa verir |
| `dsh-pocket-app` | Eşitlenen kredileri ve kotayı gösteren telefon uygulaması |

## Kurulum

```sh
dsh plugin --profile web add dsh-connect-credits -w
```

## dsh-pocket ile birlikte çalışma

Bu eklenti tek başına çalışır, dsh-pocket'a bağımlı değildir. [dsh-pocket-plugin](https://github.com/yekz/dsh-pocket-plugin) ve [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) de kuruluysa: bu depo kota alanlarını `GET /plugins/dsh-connect-credits/quota` ve `window.__DCC_CREDITS__.goQuota` üzerinden açık eder, dsh-pocket-plugin ise ayrıca Node tarafında kredi anlık görüntüsünü toplayıp uygulamanın sağ sütununa verir. Üç depo aynı kota alanı sözleşmesini paylaşır.

## Güvenlik varsayımları

Kredi verileri, kullanıcının zaten oturum açtığı bağlayıcı rotalarından gelir. Bu eklenti hesap kimlik bilgisi saklamaz ve kimlik doğrulaması istemeyen uç nokta eklemez; kredi veri yolunda günlük tutulmaz (tema yamasının yeniden uygulanması ve hata uyarıları çalışma günlüğü üretir).

## İlgili depolar

| Depo | Sorumluluğu |
| --- | --- |
| [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) | Masaüstü Tauri kabuğu ve Android yerel kabuğu |
| [dsh-pocket-plugin](https://github.com/yekz/dsh-pocket-plugin) | DSH ana makine eklentisi: telefondan ayar sayfası erişimi, yerel vekil, üç bağlantı yolu |
| [dsh-pocket-relay](https://github.com/yekz/dsh-pocket-relay) | Kendi barındırdığınız aktarma sunucusu |
| dsh-connect-credits (bu depo) | Kredi ve arayüz eklentisi |

## Lisans

[MITNC-1.0](https://github.com/the-shop/mitnc/blob/main/LICENSE).