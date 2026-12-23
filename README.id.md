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
  <b>Bahasa Indonesia</b> ·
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

> **Bahasa Indonesia:** Plugin DeepSeek Harness (DSH) yang mengumpulkan kredit, kredit yang akan kedaluwarsa, dan kuota dari konektor WorkBuddy / Trae / Qoder / Doubao / Qwen Work / MiniMax Code serta `dsh-opencode-go` ke satu panel yang bisa dilipat di bilah samping. Hanya baca: tanpa menyimpan kredensial, tanpa otomasi login, tanpa endpoint tanpa autentikasi. Pasang dengan `dsh plugin --profile web add dsh-connect-credits -w`.

> Telur yang menumpuk bukan soal tidak kebagian — masalahnya, telur tersebar di terlalu banyak akun dan kanal, sampai kedaluwarsa pun tidak terasa 🧺
>
> Plugin DSH yang berdiri sendiri. Kredit dan kredit yang hampir kedaluwarsa dari akun konektor WorkBuddy, Trae, Qoder, Doubao, Qwen Work, dan MiniMax Code, ditambah kuota tiga jendela dsh-opencode-go (5 jam / mingguan / bulanan), dikumpulkan ke bilah samping — semuanya terlihat di satu tempat.

## Sorotan fitur

1️⃣ **Telur tersebar di beberapa sarang, dan tiap sarang berisi lebih dari satu akun** 🧺

Kredit dan kredit yang akan kedaluwarsa dari setiap akun konektor ditampilkan berkelompok menurut kanal → akun, jadi total dan yang mendekati kedaluwarsa langsung terlihat. Plugin yang tidak terpasang disembunyikan tanpa suara, tanpa kartu kosong.

2️⃣ **Baru sadar setelah kedaluwarsa — itu baru benar-benar rugi** 🥚

Panel di bilah samping mendaftar kredit dan kredit yang akan kedaluwarsa per akun, dengan angka yang mendekati kedaluwarsa ditandai oranye. Saat dilipat, panel menjadi satu baris berbentuk pil; sekali klik untuk melihat rinciannya.

3️⃣ **Sarang yang kena batas laju memberi tanda lebih awal** ⏳

Panel membaca langsung hasil pemeriksaan konektor di hulu: batas laju, kemacetan, antrean, kuota habis — lengkap dengan hitungan mundur pemulihan. Baris model baru diberi kapsul kalau memang tidak ada akun yang bisa dipakai.

4️⃣ **Telurnya datang dari check-in konektor, plugin ini tidak mengerjakannya untuk Anda** 🔒

Hanya membaca rute yang sudah tersedia dari konektor: tidak login sendiri, tidak meniru check-in, tidak menyimpan kredensial akun, tidak menambah endpoint tanpa autentikasi, dan tidak menulis log.

5️⃣ **Menghitung telur juga bisa dari ponsel** 📱

Kalau dsh-pocket-plugin dan dsh-pocket-app terpasang, snapshot kredit otomatis tersinkron ke kolom kanan ponsel. Plugin ini bekerja mandiri dan tidak bergantung pada dsh-pocket.

6️⃣ **Satu lajur gambar tambahan di atas kotak input** 🖼️

Gambar yang dihasilkan sesi saat ini menempel di atas kotak input sebagai satu baris thumbnail 40 px; klik untuk membuka tampilan besar di dalam halaman, geser kiri-kanan, dan satu klik untuk mengembalikannya ke kotak input. Kalau tidak ada gambar, seluruh lajur tidak memakan tempat. Lajur ini rata dengan tepi dalam kartu input dan sejajar dengan maskot tema; saat bertabrakan dengan daftar tugas, lajur otomatis naik, dan sentuhan di luar thumbnail diteruskan ke daftar sesi di bawahnya.

7️⃣ **UI web DSH dipoles, terutama di ponsel** ✨

Pil di kotak input tanpa bingkai luar, bilah alat lebih ringkas di layar sempit, jumlah kata disembunyikan di ponsel, panel kredit bisa digeser. Layar daftar model juga dirapikan: header grup penyedia langsung membawa kredit grup itu, ujung baris model diberi pil promosi (`限时免费`, `夜间折扣`, `Free now`), baris yang sedang dipilih disorot penuh, dan kata kunci nama model disorot menurut daftar kata sendiri. Semuanya berlaku di tema bawaan maupun `dsh-claude-style`: plugin mengenali atribut `data-dsh-claude-*` milik tema Claude dan juga `data-provider-id` / `data-model-id` milik tema bawaan. Atribut pengikat tema Claude pulih sendiri lewat patch setelah tema diperbarui.

## Tangkapan layar

**① Panel kredit · kanal dan akun dalam satu tampilan**

Panel yang bisa dilipat di bagian bawah bilah samping: total kredit, kredit yang akan kedaluwarsa, dikelompokkan per kanal → akun, dengan satu baris per akun berisi kredit dan yang akan kedaluwarsa. Saat dilipat, tinggal satu baris berbentuk pil.

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-credits-panel.webp" alt="Panel kredit di bilah samping desktop: total, yang akan kedaluwarsa, dan rincian per kanal dan akun" width="100%">
</p>

**② Daftar model · kredit per grup, pil promosi, dan baris aktif disorot**

Di sebelah kanan header grup penyedia ada total kredit grup itu; ujung baris model diberi pil sesuai promosi di hulu, dan baris yang sedang dipilih disorot penuh — sekali lihat langsung ketahuan mana yang gratis atau sedang diskon.

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-model-list.webp" alt="Daftar model: kredit grup WorkBuddy, pil promosi, dan baris aktif yang disorot" width="320">
</p>

**③ Lajur gambar dan pratinjau · gambar besar langsung di atas kotak input**

Gambar dari sesi menempel di atas kotak input dalam satu baris thumbnail; klik untuk membuka tampilan besar di halaman itu juga, geser kiri-kanan, `插入输入框` (sisipkan ke kotak input) mengembalikan gambar dengan sekali klik, dan `关闭` (tutup) keluar dari pratinjau. Kalau tidak ada gambar, seluruh lajur tidak memakan tempat.

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-image-strip.webp" alt="Lajur gambar dan pratinjau: thumbnail di atas kotak input, pratinjau besar di halaman, dan tombol sisipkan ke kotak input" width="100%">
</p>

**Ponsel · area kredit di kolom kanan**

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/mobile-credits-panel.jpg" alt="Area kredit di kolom kanan ponsel" width="320">
</p>

## Apa yang ditangani plugin ini

Pasang satu paket, dan bilah samping mendapat panel kredit yang bisa dilipat di bagian bawah (saat dilipat berupa satu baris pil). Saat dibuka, tampil berkelompok menurut kanal → akun → kredit / akan kedaluwarsa.

- **Sumber data**: rute kredit WorkBuddy, Trae, Qoder, Doubao, Qwen Work, dan MiniMax Code, saldo pool kanal dari `channel-pack`, serta kuota tiga jendela `dsh-opencode-go` (`rolling` / `weekly` / `monthly`).
- **Field kuota**: `GET /plugins/dsh-connect-credits/quota` memberi app kuota hanya-baca; `window.__DCC_CREDITS__.goQuota` menyinkronkan data berbentuk sama. Kalau tidak terbaca, seluruh field hilang, pihak yang mengonsumsi menyembunyikan bagian itu dan tidak menggambar 0 palsu.
- **Sumber konfigurasi**: konfigurasi penyorotan kata kunci ada di `$DSH_HOME/dsh-connect-credits/keywords.json` dan dipakai bersama semua klien. localStorage hanya menjadi cache lokal.
- **Lajur gambar sesi**: membaca blok gambar di event sesi dan mengambil byte-nya lewat `session.attachment` milik host, tanpa membuka rute HTTP sendiri. Diduplikasi berdasarkan `attachmentId`, maksimal 30 gambar; kalau daftar tugas bertabrakan dengan lajur, lajur naik sendiri. Lajur hanya menerima klik pada thumbnail, sisanya meneruskan sentuhan ke daftar sesi di bawahnya.

Detail hook setiap perubahan gaya ada di [docs/DETAIL.md](docs/DETAIL.md). Daftar plugin yang didukung dan dibutuhkan ada di bagian berikutnya.

## Plugin yang didukung dan dependensi

Plugin ini tidak menghasilkan data sendiri dan tidak menggambar antarmuka host. Plugin di bawah ini menyediakan data atau hook antarmuka. Kalau dependensi tidak ada, aturannya selalu degradasi: sembunyikan tanpa suara, jangan melempar error, jangan menggambar kartu kosong, jangan menggambar 0 palsu.

**Tiga kemampuan daftar model berlaku di tema bawaan maupun `dsh-claude-style`.** Pil promosi, kredit di header grup penyedia, dan penyorotan kata kunci pada nama model masing-masing mengenali dua DOM: elemen baris `dsh-claude-style` membawa `data-dsh-claude-provider` / `data-dsh-claude-model` (ditambahkan saat runtime oleh patch tema plugin ini dan pulih sendiri setelah tema diperbarui); di tema bawaan, node nama di dalam baris sudah membawa `data-provider-id` / `data-model-id`, dan header grup berupa `[data-menu-group-heading]`, tanpa perlu patch. Kalau kedua DOM tidak ada, tidak ada yang digambar, termasuk badge kosong. **Hack gaya lainnya** (jumlah kata bilah statistik sesi yang dilipat, warna titik proses, dan sebagainya) tetap hanya disuntikkan saat `dsh-claude-style` aktif. Saat tema berganti, gaya yang sudah disuntikkan serta pil/penyorotan dari putaran sebelumnya dibersihkan.

### Sumber kredit dan kuota

| Plugin | Menyediakan | Yang dibaca plugin ini |
| --- | --- | --- |
| `dsh-connect-workbuddy` | Kredit akun | `GET /plugins/dsh-connect-workbuddy/usage` (`region=cn` atau `global`), termasuk kredit, kedaluwarsa, promosi, dan pemeriksaan batas laju |
| `dsh-connect-trae` | Kredit akun | `GET /plugins/dsh-connect-trae/usage` (`region=cn` atau `ai`); versi internasional berbasis langganan dan kolom kredit menampilkan `—` |
| `dsh-connect-qoder` | Kredit akun | `GET /plugins/dsh-connect-qoder/usage` (`region=cn` atau `global`) |
| `dsh-connect-doubao` | Kuota satu akun | `GET /plugins/dsh-connect-doubao/quota`; `available` dihitung sebagai kredit, `resetsAt` masuk ke pemberitahuan reset |
| `dsh-qwenwork-connect` | Kredit situs dalam dan internasional | `GET /plugins/dsh-qwenwork-connect/status?site=cn\|intl`; `remaining` dihitung sebagai kredit, `nickname`/`account` jadi nama akun |
| `dsh-connect-minimaxcode` | Saldo akun tunggal MiniMax Code | `GET /plugins/dsh-connect-minimaxcode/status`; `credits.total` dihitung sebagai kredit, `expiring` (dalam 3 hari) sebagai kredit yang akan kedaluwarsa, angka 30 hari dan `nextExpiryAtMs` jadi petunjuk |
| `dsh-opencode-go` | Kuota tiga jendela bergilir | hanya membaca `rolling` / `weekly` / `monthly`, tidak dijumlahkan dengan pool kredit; kalau satu jendela hilang, seluruh blok tidak digambar |
| `our-free-model` | Kanal model gratis | membaca saldo pool kanal lewat RPC `channel-pack`, dikelompokkan per `ofm:<id>` |

### Hook gaya antarmuka

| Plugin | Sinyal dependensi | Perubahan dari plugin ini |
| --- | --- | --- |
| **`dsh-claude-style`** | `body[data-dsh-claude-style]` | pil promosi di baris model, badge kredit di header grup, penyorotan kata kunci nama model, jumlah kata bilah statistik sesi dilipat, jarak dua baris area input, warna titik proses mengikuti tema |
| `dsh-armory` | node `.dsh-mcp-*` atau kunci tingkat masuk | mencabut tombol melayang `.dsh-mcp-fab` di kanan bawah; kalau tingkat `fab` satu-satunya jalan masuk, tombol dibiarkan |
| `dsh-task-progress` | `.dtp-overlay` | menaikkan lajur gambar saat bertabrakan dengan daftar tugas |
| `dsh-pocket` | `[data-mobile-nav="frame"]` | gaya khusus kerangka ponsel, tidak berlaku di desktop |
| `dsh-mobile-plugin` | blok gambar di event sesi | lajur gambar mengambil byte lampiran menurut acuannya, tanpa membuka rute sendiri |

### Kerja sama dengan ponsel

| Plugin | Menyediakan |
| --- | --- |
| `dsh-pocket-plugin` | mengagregasi snapshot kredit di sisi Node untuk kolom kanan app |
| `dsh-pocket-app` | app ponsel yang menampilkan kredit dan kuota hasil sinkronisasi |

## Instalasi

```sh
dsh plugin --profile web add dsh-connect-credits -w
```

## Berjalan bersama dsh-pocket

Plugin ini bekerja mandiri dan tidak bergantung pada dsh-pocket. Kalau [dsh-pocket-plugin](https://github.com/yekz/dsh-pocket-plugin) dan [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) juga terpasang: repo ini menyediakan field kuota lewat `GET /plugins/dsh-connect-credits/quota` dan `window.__DCC_CREDITS__.goQuota`, dan dsh-pocket-plugin juga mengagregasi snapshot kredit di sisi Node untuk kolom kanan app. Ketiga repo memakai satu kontrak field kuota yang sama.

## Prasyarat keamanan

Data kredit berasal dari rute konektor tempat pengguna sudah login. Plugin ini tidak menyimpan kredensial akun dan tidak menambah endpoint tanpa autentikasi; jalur data kredit tidak menulis log (pemutaran ulang dan peringatan kegagalan patch tema tetap menghasilkan log runtime).

## Repositori terkait

| Repositori | Bertanggung jawab atas |
| --- | --- |
| [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) | shell Tauri desktop dan shell native Android |
| [dsh-pocket-plugin](https://github.com/yekz/dsh-pocket-plugin) | plugin host DSH: halaman pengaturan akses ponsel, proxy lokal, tiga jalur koneksi |
| [dsh-pocket-relay](https://github.com/yekz/dsh-pocket-relay) | server relay milik sendiri |
| dsh-connect-credits (repo ini) | plugin kredit dan antarmuka |

## Lisensi

[MITNC-1.0](https://github.com/the-shop/mitnc/blob/main/LICENSE).