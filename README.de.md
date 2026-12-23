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
  <b>Deutsch</b> ·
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

> **Deutsch:** Ein Plugin für DeepSeek Harness (DSH), das Credits, bald ablaufende Credits und Kontingente der Connectoren WorkBuddy / Trae / Qoder / Doubao / Qwen Work / MiniMax Code sowie von `dsh-opencode-go` in einem einklappbaren Panel in der Seitenleiste bündelt. Nur lesend: keine gespeicherten Zugangsdaten, keine Login-Automatisierung, keine unauthentifizierten Endpunkte. Installation mit `dsh plugin --profile web add dsh-connect-credits -w`.

> Zu viele Eier gesammelt? Das Ärgerlichste ist nicht, keins zu bekommen, sondern dass sie über so viele Konten und Kanäle verteilt sind, dass man ihr Ablaufen gar nicht mehr merkt 🧺
>
> Ein eigenständiges DSH-Plugin. Es bündelt die Credits und die bald ablaufenden Credits der Connector-Konten von WorkBuddy, Trae, Qoder, Doubao, Qwen Work und MiniMax Code sowie das Kontingent von dsh-opencode-go in drei Fenstern (5 Stunden / Woche / Monat) in der Seitenleiste — alles auf einen Blick.

## Funktionen im Überblick

1️⃣ **Die Eier liegen in mehreren Nestern — und in jedem Nest steckt mehr als ein Konto** 🧺

Credits und demnächst ablaufende Credits der einzelnen Connector-Konten werden nach Kanal → Konto gruppiert angezeigt; Summe und baldiges Ablaufen sind auf einen Blick zu sehen. Nicht installierte Plugins werden still ausgeblendet, leere Karten gibt es nicht.

2️⃣ **Den Ablauf erst mitzubekommen, wenn es zu spät ist — das ist der echte Verlust** 🥚

Das Panel in der Seitenleiste listet pro Konto die Credits und die bald ablaufenden Credits auf; knapp werdende Werte sind orange markiert. Zugeklappt bleibt eine Zeile als Pille übrig, ein Klick öffnet die Details.

3️⃣ **Ein Nest, das gedrosselt wird, warnt vorher** ⏳

Das Panel liest direkt die Prüfergebnisse der Upstream-Connectoren: Rate-Limit, Stau, Warteschlange, ausgeschöpft — mit Countdown bis zur Erholung. Die Modellzeile bekommt die Kapsel nur, wenn wirklich kein Konto nutzbar ist.

4️⃣ **Die Eier sammelt der Check-in des Connectors, nicht dieses Plugin** 🔒

Es liest ausschließlich die Routen, die der Connector bereits exponiert: kein eigener Login, kein simulierter Check-in, keine gespeicherten Zugangsdaten, keine neuen unauthentifizierten Endpunkte, keine Logs.

5️⃣ **Eier zählen geht auch am Handy** 📱

Sind dsh-pocket-plugin und dsh-pocket-app zusätzlich installiert, wird der Credit-Snapshot automatisch in die rechte Spalte der mobilen App übertragen. Das Plugin arbeitet eigenständig und hängt nicht von dsh-pocket ab.

6️⃣ **Eine zusätzliche Bildleiste über dem Eingabefeld** 🖼️

Bilder, die in der aktuellen Sitzung entstehen, liegen über dem Eingabefeld als Reihe von 40-px-Miniaturen; ein Klick öffnet die große Ansicht direkt auf der Seite, mit Blättern nach links und rechts, und ein weiterer Klick setzt das Bild zurück ins Eingabefeld. Ohne Bilder belegt die Leiste keinen Platz. Sie richtet sich an der Innenkante der Eingabekarte aus und steht neben dem Maskottchen des Themes; kollidiert sie mit der Aufgabenliste, rückt sie automatisch nach oben. Berührungen außerhalb der Miniaturen gehen an die Sitzungsliste darunter durch.

7️⃣ **DSH-Web-Oberfläche verbessert, besonders auf dem Handy** ✨

Die Pillen am Eingabefeld verlieren ihren Außenrahmen, die Werkzeugleiste wird auf schmalen Bildschirmen schlanker, der Wortzähler verschwindet auf dem Handy, und das Credit-Panel lässt sich ziehen. Auch die Modellliste ist aufgeräumt: Der Gruppenkopf eines Anbieters trägt direkt die Credits der Gruppe, am Ende der Modellzeilen hängen je nach Upstream-Aktion Pillen (`限时免费`, `夜间折扣`, `Free now`), die aktuell gewählte Zeile ist vollständig hervorgehoben, und Schlüsselwörter im Modellnamen werden anhand einer eigenen Wortliste markiert. All das wirkt im Standard-Theme und unter `dsh-claude-style`: erkannt werden die Attribute `data-dsh-claude-*` des Claude-Themes ebenso wie `data-provider-id` / `data-model-id` des Standard-Themes. Die Bindungsattribute des Claude-Themes reparieren sich nach einem Theme-Upgrade über den Patch selbst.

## Screenshots

**① Credit-Übersicht · Kanäle und Konten auf einen Blick**

Unten in der Seitenleiste ein einklappbares Panel: Gesamt-Credits, bald ablaufende Credits, gruppiert nach Kanal → Konto, mit einer Zeile pro Konto für Credits und Ablaufendes. Zugeklappt bleibt nur eine Zeile als Pille.

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-credits-panel.webp" alt="Credit-Panel in der Desktop-Seitenleiste: Summe, Ablaufendes und Details nach Kanal und Konto" width="100%">
</p>

**② Modellliste · Credits je Gruppe, Aktions-Pillen und hervorgehobene aktuelle Zeile**

Rechts neben dem Gruppenkopf eines Anbieters steht die Credit-Summe der Gruppe; am Ende der Modellzeilen hängen Pillen je nach Upstream-Aktion, und die aktuell gewählte Zeile ist vollständig hervorgehoben — so ist sofort zu sehen, welche Tarife kostenlos oder reduziert sind.

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-model-list.webp" alt="Modellliste: Credits der WorkBuddy-Gruppe, Aktions-Pillen und hervorgehobene aktuelle Zeile" width="320">
</p>

**③ Bildleiste und Vorschau · die große Ansicht direkt über dem Eingabefeld**

Bilder aus der Sitzung liegen über dem Eingabefeld in einer Reihe von Miniaturen; ein Klick öffnet die große Ansicht auf der Seite, mit Blättern nach links und rechts, `插入输入框` (ins Eingabefeld einfügen) setzt das Bild mit einem Klick zurück ins Eingabefeld, `关闭` (schließen) beendet die Vorschau. Ohne Bilder belegt die Leiste keinen Platz.

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-image-strip.webp" alt="Bildleiste und Vorschau: Miniaturen über dem Eingabefeld, große Vorschau auf der Seite und Schaltfläche zum Einfügen ins Eingabefeld" width="100%">
</p>

**Mobile App · Credit-Bereich in der rechten Spalte**

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/mobile-credits-panel.jpg" alt="Credit-Bereich in der rechten Spalte der mobilen App" width="320">
</p>

## Was das Plugin übernimmt

Ein Paket installiert, und unten in der Seitenleiste kommt ein einklappbares Credit-Panel hinzu (zugeklappt eine Zeile als Pille). Aufgeklappt zeigt es die Daten gruppiert nach Kanal → Konto → Credits / bald ablaufend.

- **Datenquellen**: die Credit-Routen von WorkBuddy, Trae, Qoder, Doubao, Qwen Work und MiniMax Code, das Guthaben des Kanal-Pools von `channel-pack` sowie das Kontingent von `dsh-opencode-go` in drei Fenstern (`rolling` / `weekly` / `monthly`).
- **Kontingentfelder**: `GET /plugins/dsh-connect-credits/quota` liefert der App ein schreibgeschütztes Kontingent; `window.__DCC_CREDITS__.goQuota` führt dieselben Daten in gleicher Form. Ist nichts lesbar, fehlt das ganze Feld, die Gegenseite blendet den Abschnitt aus und zeichnet keine falsche 0.
- **Konfigurationsquelle**: Die Konfiguration für die Keyword-Hervorhebung liegt in `$DSH_HOME/dsh-connect-credits/keywords.json` und wird von allen Clients geteilt. localStorage dient nur als lokaler Cache.
- **Bildleiste der Sitzung**: liest die Bildblöcke aus den Sitzungsereignissen und holt die Bytes über das `session.attachment` des Hosts — ohne eigene HTTP-Route. Dedupliziert nach `attachmentId`, höchstens 30 Bilder; kollidiert die Aufgabenliste mit der Leiste, rückt die Leiste von selbst nach oben. Die Leiste nimmt nur Klicks auf den Miniaturen an, der Rest lässt Berührungen an die Sitzungsliste darunter durch.

Die Hooks der einzelnen Stiländerungen stehen in [docs/DETAIL.md](docs/DETAIL.md). Die Liste der unterstützten und benötigten Plugins folgt im nächsten Abschnitt.

## Unterstützte Plugins und Abhängigkeiten

Dieses Plugin erzeugt selbst keine Daten und zeichnet keine Host-Oberfläche. Die folgenden Plugins liefern Daten oder Oberflächen-Hooks. Fehlt eine Abhängigkeit, wird grundsätzlich degradiert: still ausblenden, keinen Fehler werfen, keine leeren Karten, keine falsche 0.

**Die drei Funktionen der Modellliste wirken im Standard-Theme und unter `dsh-claude-style`.** Aktions-Pillen, Credits im Anbieter-Gruppenkopf und Keyword-Hervorhebung in Modellnamen kennen je zwei DOMs: Die Zeilenelemente von `dsh-claude-style` tragen `data-dsh-claude-provider` / `data-dsh-claude-model` (zur Laufzeit vom Theme-Patch dieses Plugins ergänzt und nach einem Theme-Upgrade selbstheilend); im Standard-Theme bringen die Namensknoten der Zeile `data-provider-id` / `data-model-id` mit, und der Gruppenkopf ist `[data-menu-group-heading]` — dort ist kein Patch nötig. Fehlen beide DOMs, wird nichts gezeichnet, auch kein leeres Badge. **Die übrigen Style-Hacks** (eingeklappter Wortzähler der Sitzungsstatistik, umgefärbter Laufpunkt usw.) werden weiterhin nur injiziert, wenn `dsh-claude-style` aktiv ist. Beim Theme-Wechsel werden bereits injizierte Styles sowie die Pillen und Hervorhebungen der letzten Runde geleert.

### Quellen für Credits und Kontingente

| Plugin | Liefert | Was dieses Plugin liest |
| --- | --- | --- |
| `dsh-connect-workbuddy` | Konto-Credits | `GET /plugins/dsh-connect-workbuddy/usage` (`region=cn` oder `global`), inkl. Credits, Ablaufendem, Aktionen und Rate-Limit-Prüfung |
| `dsh-connect-trae` | Konto-Credits | `GET /plugins/dsh-connect-trae/usage` (`region=cn` oder `ai`); die internationale Variante läuft im Abo-Modell, in der Credit-Spalte steht `—` |
| `dsh-connect-qoder` | Konto-Credits | `GET /plugins/dsh-connect-qoder/usage` (`region=cn` oder `global`) |
| `dsh-connect-doubao` | Kontingent eines Kontos | `GET /plugins/dsh-connect-doubao/quota`; `available` gilt als Credits, `resetsAt` geht in den Reset-Hinweis |
| `dsh-qwenwork-connect` | Credits für CN- und Intl-Site | `GET /plugins/dsh-qwenwork-connect/status?site=cn\|intl`; `remaining` gilt als Credits, `nickname`/`account` als Kontoname |
| `dsh-connect-minimaxcode` | Guthaben eines einzelnen MiniMax Code-Kontos | `GET /plugins/dsh-connect-minimaxcode/status`; `credits.total` gilt als Guthaben, `expiring` (innerhalb von 3 Tagen) als verfallendes Guthaben, die 30-Tage-Zahl und `nextExpiryAtMs` speisen den Ablaufhinweis |
| `dsh-opencode-go` | Kontingent in drei rotierenden Fenstern | liest nur `rolling` / `weekly` / `monthly` und addiert es nicht auf den Credit-Pool; fehlt ein Fenster, wird der ganze Block nicht gezeichnet |
| `our-free-model` | Kanäle für kostenlose Modelle | liest das Guthaben des Kanal-Pools über `channel-pack`-RPC, gruppiert nach `ofm:<id>` |

### Style-Hooks der Oberfläche

| Plugin | Abhängiges Signal | Änderung dieses Plugins |
| --- | --- | --- |
| **`dsh-claude-style`** | `body[data-dsh-claude-style]` | Aktions-Pillen in Modellzeilen, Credit-Badge im Gruppenkopf, Keyword-Hervorhebung in Modellnamen, eingeklappter Wortzähler der Sitzungsstatistik, Zeilenabstand im Eingabebereich, Laufpunkt in Themenfarbe |
| `dsh-armory` | `.dsh-mcp-*`-Knoten oder Einstiegsstufe | entzieht den schwebenden Knopf `.dsh-mcp-fab` unten rechts; ist `fab` der einzige Einstieg, bleibt er |
| `dsh-task-progress` | `.dtp-overlay` | hebt die Bildleiste an, wenn die Aufgabenliste kollidiert |
| `dsh-pocket` | `[data-mobile-nav="frame"]` | Styles nur für den Mobil-Rahmen, am Desktop wirkungslos |
| `dsh-mobile-plugin` | Bildblöcke in den Sitzungsereignissen | die Bildleiste holt die Anhangsbytes nach dessen Vorgaben, ohne eigene Route |

### Zusammenspiel mit dem Handy

| Plugin | Liefert |
| --- | --- |
| `dsh-pocket-plugin` | aggregiert den Credit-Snapshot auf der Node-Seite für die rechte Spalte der App |
| `dsh-pocket-app` | die mobile App, die den übertragenen Credit- und Kontingentstand anzeigt |

## Installation

```sh
dsh plugin --profile web add dsh-connect-credits -w
```

## Zusammenspiel mit dsh-pocket

Das Plugin arbeitet eigenständig und braucht dsh-pocket nicht. Sind [dsh-pocket-plugin](https://github.com/yekz/dsh-pocket-plugin) und [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) zusätzlich installiert: Dieses Repo stellt die Kontingentfelder über `GET /plugins/dsh-connect-credits/quota` und `window.__DCC_CREDITS__.goQuota` bereit, dsh-pocket-plugin aggregiert zusätzlich auf der Node-Seite einen Credit-Snapshot für die rechte Spalte der App. Alle drei Repos teilen denselben Feldvertrag für das Kontingent.

## Sicherheitsgrundlage

Die Credit-Daten stammen aus den Routen der Connectoren, bei denen der Nutzer bereits angemeldet ist. Das Plugin speichert keine Zugangsdaten und fügt keine unauthentifizierten Endpunkte hinzu; die Credit-Datenebene schreibt keine Logs (Replay und Fehlerwarnungen des Theme-Patches erzeugen Laufzeitlogs).

## Verwandte Repositories

| Repository | Zuständig für |
| --- | --- |
| [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) | Desktop-Tauri-Shell und native Android-Shell |
| [dsh-pocket-plugin](https://github.com/yekz/dsh-pocket-plugin) | DSH-Host-Plugin: Einstellungsseite für den Mobilzugriff, lokaler Proxy, drei Verbindungswege |
| [dsh-pocket-relay](https://github.com/yekz/dsh-pocket-relay) | selbst betriebener Relay-Server |
| dsh-connect-credits (dieses Repo) | Plugin für Credits und Oberfläche |

## Lizenz

[MITNC-1.0](https://github.com/the-shop/mitnc/blob/main/LICENSE).