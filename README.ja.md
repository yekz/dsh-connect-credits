<h1 align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/icon.svg" alt="" width="34" height="34" valign="middle">
  dsh-connect-credits
</h1>

<p align="center">
  <a href="README.md">简体中文</a> ·
  <a href="README.en.md">English</a> ·
  <b>日本語</b> ·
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

> **概要：** WorkBuddy / Trae / Qoder / Doubao / Qwen Work / MiniMax Code の各コネクタと `dsh-opencode-go` が持つクレジット、期限間近のクレジット、クォータを、折りたたみ式のサイドバーパネルに集約する DeepSeek Harness（DSH）プラグインです。読み取り専用で、認証情報の保存、ログインの自動化、認証不要エンドポイントの追加はいずれも行いません。インストールは `dsh plugin --profile web add dsh-connect-credits -w`。

> 卵はもう、いくつもの巣に散らばっています。それ自体はまだいい。つらいのは、あちこちのチャネルでたくさんのアカウント分を集めたせいで、期限切れに気づかないことのほうです 🧺
>
> 独立した DSH プラグインです。WorkBuddy、Trae、Qoder、Doubao、Qwen Work、MiniMax Code などの接続アカウントが持つクレジットと期限間近のクレジット、そして dsh-opencode-go の 5 時間 / 週次 / 月次という三つの枠をサイドバーに集め、一箇所で見渡せるようにします。

## 主な機能

1️⃣ **卵がいくつもの巣に散らばり、しかも一つの巣にアカウントが複数ある** 🧺

コネクタのアカウントごとに、クレジットと期限間近のクレジットをチャネル → アカウントの順でグループ表示します。合計と、あと少しで切れる分がひと目で分かります。インストールしていないプラグインは静かに隠れ、空のカードは描きません。

2️⃣ **期限切れに気づかないことこそ、本当の損** 🥚

サイドバーパネルはアカウントごとにクレジットと期限間近のクレジットを並べ、期限が迫った数値はオレンジで示します。パネルを畳むと一行のピルになり、クリックすれば内訳が開きます。

3️⃣ **制限がかかる前に、先に一声** ⏳

パネルはコネクタ上流の検知結果をそのまま読みます。レート制限、混雑、待機列、枯渇といった状態を、復旧までのカウントダウン付きで表示します。モデル行にカプセルが付くのは、その行の全アカウントが本当に使えないときだけです。

4️⃣ **卵はコネクタのチェックインで貯まるもの。ここは代行しません** 🔒

読むのはコネクタがすでに公開しているルートだけです。自分でログインせず、チェックインを模倣せず、アカウントの認証情報を保存せず、認証不要のエンドポイントを追加せず、ログも残しません。

5️⃣ **スマホからも卵を数えられる** 📱

dsh-pocket-plugin と dsh-pocket-app の両方が入っていれば、クレジットのスナップショットがスマホ右カラムへ自動で同期されます。本プラグインは単体で動作し、dsh-pocket には依存しません。

6️⃣ **入力欄の上に、画像の帯を一本** 🖼️

いまのセッションで生成された画像が、入力欄の上に 40px のサムネイル一列で並びます。クリックすればページ内で大きく表示し、左右にページを送れ、ワンクリックで入力欄に戻せます。画像がなければ帯ごと場所を取りません。帯は入力カードの内側に揃えてテーマのマスコットと横に並び、タスクリストと重なるときは自動でせり上がります。サムネイル以外の帯部分のタッチは、下のセッションリストへそのまま抜けます。

7️⃣ **DSH の Web UI、特にスマホ表示を磨きました** ✨

入力欄のカプセルは外枠を外し、狭い画面ではツールバーを簡素にし、スマホでは語数を隠し、クレジットパネルはドラッグできるようにしました。モデル一覧の画面も同じように片付けています。サービス提供元のグループ見出しにはそのグループのクレジットを直接出し、モデル行の末尾には上流のプロモーションに応じたカプセル（`限时免费`、`夜间折扣`、`Free now`）を付け、選択中の行は行全体をハイライトし、モデル名のキーワードは独自の語彙リストに沿ってハイライトします。これらはデフォルトテーマでも `dsh-claude-style` でも効きます。Claude テーマの `data-dsh-claude-*` 属性にも、デフォルトテーマの `data-provider-id` / `data-model-id` にも対応します。Claude テーマ側のバインディング属性は、アップグレード後にパッチが自動で直します。

## スクリーンショット

**① クレジット集約バー · チャネルとアカウントを一箇所で**

サイドバー下部の折りたたみ式パネル。合計クレジット、期限間近のクレジットを、チャネル → アカウントの順にグループ化し、アカウントごとにクレジットと期限間近の額を一行で示します。畳むと一行のピルだけが残ります。

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-credits-panel.webp" alt="デスクトップのサイドバーにあるクレジット集約バー：合計、期限間近、チャネル別・アカウント別の内訳" width="100%">
</p>

**② モデル一覧 · グループ別クレジット、プロモーションのカプセル、選択行のハイライト**

サービス提供元のグループ見出しの右側に、そのグループのクレジット合計。モデル行の末尾には上流のプロモーションに応じたカプセルが付き、選択中の行は行全体がハイライトされます。無料枠や割引枠がひと目で分かります。

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-model-list.webp" alt="モデル一覧：WorkBuddy のグループクレジット、期間限定無料と夜間割引のカプセル、選択行のハイライト" width="320">
</p>

**③ 画像の帯とプレビュー · 入力欄の上でそのまま大きく見る**

セッションで生成された画像が入力欄の上にサムネイル一列で並びます。クリックするとページ内で大きく表示し、左右にページを送れます。`插入输入框` で入力欄に戻し、`关闭` で閉じます。画像がなければ帯ごと場所を取りません。

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-image-strip.webp" alt="画像の帯とプレビュー：入力欄の上のサムネイル、ページ内の拡大プレビュー、入力欄に挿入するボタン" width="100%">
</p>

**スマホ · 右カラムのクレジット表示**

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/mobile-credits-panel.jpg" alt="スマホ右カラムのクレジット表示" width="320">
</p>

## このプラグインが担うこと

パッケージを一つ入れるだけで、サイドバーの下に折りたたみ式のクレジットパネルが増えます（畳むと一行のピル）。開けば、チャネル → アカウント → クレジット / 期限間近という順のグループ表示になります。

- **データの出どころ**：WorkBuddy、Trae、Qoder、Doubao、Qwen Work、MiniMax Code のクレジット用ルート、`channel-pack` のチャネルプール残高、そして `dsh-opencode-go` の三窓クォータ（`rolling` / `weekly` / `monthly`）。
- **クォータのフィールド**：`GET /plugins/dsh-connect-credits/quota` がアプリ向けに読み取り専用のクォータを返し、`window.__DCC_CREDITS__.goQuota` が同じ形のデータを同期します。読めないときはフィールドごと欠落し、受け側はその節を隠します。偽の 0 は描きません。
- **設定の正**：キーワードハイライトの設定は `$DSH_HOME/dsh-connect-credits/keywords.json` にあり、全クライアントで一つを共有します。localStorage は端末ごとのキャッシュにすぎません。
- **セッションの画像の帯**：セッションイベントの画像ブロックを読み、ホストの `session.attachment` 経由でバイト列を取得します。自前の HTTP ルートは開きません。`attachmentId` で重複を除き、上限は 30 枚。タスクリストと帯が重なるときは自動でせり上がって避けます。帯がクリックを受けるのはサムネイルの上だけで、それ以外の領域のタッチは下のセッションリストへ抜けます。

スタイル変更ごとのフックは [docs/DETAIL.md](docs/DETAIL.md) にまとめています。対応・依存するプラグインの一覧は次の節です。

## プラグインの対応と依存関係

本プラグイン自身はデータを作らず、ホストの画面も描きません。以下のプラグインがデータや画面のフックを提供します。依存が欠けている場合は必ず穏やかに降ります。静かに隠し、エラーを出さず、空のカードも偽の 0 も描きません。

**モデル一覧の三つの機能は、デフォルトテーマでも `dsh-claude-style` でも効きます。** プロモーションのカプセル、サービス提供元グループ見出しのクレジット、モデル名キーワードのハイライトは、それぞれ二つの DOM を見ます。`dsh-claude-style` では行要素に `data-dsh-claude-provider` / `data-dsh-claude-model` が付き（本プラグインのテーマパッチが実行時に補い、テーマ更新後も自己修復します）、デフォルトテーマでは行内の名前ノードが `data-provider-id` / `data-model-id` を持ち、グループ見出しは `[data-menu-group-heading]` なのでパッチは不要です。どちらの DOM もなければ描かず、空のバッジも出しません。**その他のスタイル hack**（セッション統計バーの語数を畳む、実行中のドットを色替えするなど）は、いまも `dsh-claude-style` が有効なときだけ注入されます。テーマを切り替えると、注入済みのスタイルと前回のカプセル / ハイライトは消去されます。

### クレジットとクォータの出どころ

| プラグイン | 提供するもの | 本プラグインが読むもの |
| --- | --- | --- |
| `dsh-connect-workbuddy` | アカウントのクレジット | `GET /plugins/dsh-connect-workbuddy/usage`（`region=cn` または `global`）。クレジット、期限間近、プロモーション、レート制限の検知を含む |
| `dsh-connect-trae` | アカウントのクレジット | `GET /plugins/dsh-connect-trae/usage`（`region=cn` または `ai`）。海外版はサブスク制なので、クレジット列は `—` |
| `dsh-connect-qoder` | アカウントのクレジット | `GET /plugins/dsh-connect-qoder/usage`（`region=cn` または `global`） |
| `dsh-connect-doubao` | 単一アカウントのクォータ | `GET /plugins/dsh-connect-doubao/quota`。`available` をクレジットとして、`resetsAt` をリセット通知として使う |
| `dsh-qwenwork-connect` | 中国版 / 海外版の二サイトのクレジット | `GET /plugins/dsh-qwenwork-connect/status?site=cn\|intl`。`remaining` をクレジット、`nickname`/`account` をアカウント名に使う |
| `dsh-connect-minimaxcode` | MiniMax Code の単一アカウント残高 | `GET /plugins/dsh-connect-minimaxcode/status`。`credits.total` をクレジット、`expiring`（3 日以内）を期限間近、30 日口径と `nextExpiryAtMs` を期限のヒントに使う |
| `dsh-opencode-go` | 三つの窓の循環クォータ | `rolling` / `weekly` / `monthly` だけを読み、クレジットプールとは合算しない。一つでも欠けたらブロックごと描かない |
| `our-free-model` | 無料モデルのチャネル | `channel-pack` RPC 経由でチャネルプール残高を読み、`ofm:<id>` 単位でグループ化する |

### 画面スタイルのフック

| プラグイン | 依存するシグナル | 本プラグインの変更 |
| --- | --- | --- |
| **`dsh-claude-style`** | `body[data-dsh-claude-style]` | モデル行のプロモーションカプセル、グループ見出しのクレジットバッジ、モデル名キーワードのハイライト、セッション統計バーの語数畳み、入力エリアの二行の間隔、実行中ドットのテーマ色化 |
| `dsh-armory` | `.dsh-mcp-*` ノード、または入口の段位キー | 右下の `.dsh-mcp-fab` 浮遊ボタンを消す。`fab` 段が唯一の入口のときは消さない |
| `dsh-task-progress` | `.dtp-overlay` | タスクリストとセッション画像の帯が重なるとき、帯を上に持ち上げる |
| `dsh-pocket` | `[data-mobile-nav="frame"]` | スマホ枠専用のスタイル。デスクトップでは効かない |
| `dsh-mobile-plugin` | セッションイベントの画像ブロック | 画像の帯はこのプラグインの作法で添付バイトを取る。自前のルートは開かない |

### スマホとの連携

| プラグイン | 提供するもの |
| --- | --- |
| `dsh-pocket-plugin` | Node 側でクレジットのスナップショットを集約し、アプリ右カラムに渡す |
| `dsh-pocket-app` | スマホアプリ。同期されたクレジットとクォータを表示する |

## インストール

```sh
dsh plugin --profile web add dsh-connect-credits -w
```

## dsh-pocket との連携

本プラグインは単体で動作し、dsh-pocket に依存しません。[dsh-pocket-plugin](https://github.com/yekz/dsh-pocket-plugin) と [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) も入っている場合：本リポジトリは `GET /plugins/dsh-connect-credits/quota` と `window.__DCC_CREDITS__.goQuota` でクォータのフィールドを公開し、dsh-pocket-plugin は別途 Node 側でクレジットのスナップショットを集約してアプリ右カラムに渡します。三つのリポジトリは同じクォータフィールドの契約を共有します。

## セキュリティ上の前提

クレジットのデータは、ユーザーがすでにログインしているコネクタのルートから取得します。本プラグインはアカウントの認証情報を保存せず、認証不要のエンドポイントも追加しません。クレジットのデータ経路ではログを残しません（テーマパッチの再生と失敗の警告については実行ログが出ます）。

## 関連リポジトリ

| リポジトリ | 担うもの |
| --- | --- |
| [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) | デスクトップの Tauri シェルと Android ネイティブシェル |
| [dsh-pocket-plugin](https://github.com/yekz/dsh-pocket-plugin) | DSH ホストプラグイン：スマホからの設定ページアクセス、ローカルプロキシ、三本の接続経路 |
| [dsh-pocket-relay](https://github.com/yekz/dsh-pocket-relay) | セルフホストの中継サーバー |
| dsh-connect-credits（本リポジトリ） | クレジットと画面のプラグイン |

## ライセンス

[MITNC-1.0](https://github.com/the-shop/mitnc/blob/main/LICENSE)。