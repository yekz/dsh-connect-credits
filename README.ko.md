<h1 align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/icon.svg" alt="" width="34" height="34" valign="middle">
  dsh-connect-credits
</h1>

<p align="center">
  <a href="README.md">简体中文</a> ·
  <a href="README.en.md">English</a> ·
  <a href="README.ja.md">日本語</a> ·
  <b>한국어</b> ·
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

> **요약:** WorkBuddy / Trae / Qoder / Doubao / Qwen Work / MiniMax Code 커넥터와 `dsh-opencode-go`의 크레딧, 만료 예정 크레딧, 쿼터를 접이식 사이드바 패널 하나에 모아 주는 DeepSeek Harness(DSH) 플러그인입니다. 읽기 전용이며, 자격 증명을 저장하지 않고 로그인을 자동화하지 않으며 인증 없는 엔드포인트를 추가하지 않습니다. 설치: `dsh plugin --profile web add dsh-connect-credits -w`.

> 크레딧은 이미 여러 곳에 흩어져 있습니다. 아쉬운 건 못 받은 게 아니라, 채널도 계정도 너무 많아서 만료되는 줄도 모른다는 점입니다 🧺
>
> 독립적인 DSH 플러그인입니다. WorkBuddy, Trae, Qoder, Doubao, Qwen Work, MiniMax Code 등 커넥터 계정의 크레딧과 만료 예정 크레딧, 그리고 dsh-opencode-go의 5시간 / 주간 / 월간 세 구간 쿼터를 사이드바에 모아 한곳에서 볼 수 있게 합니다.

## 주요 기능

1️⃣ **크레딧이 여러 둥지에 흩어져 있고, 둥지마다 계정도 여럿** 🧺

커넥터 계정별 크레딧과 곧 만료되는 크레딧을 채널 → 계정 순으로 묶어 보여 줍니다. 합계와 만료 임박 금액이 한눈에 들어옵니다. 설치하지 않은 플러그인은 조용히 숨기고 빈 카드를 그리지 않습니다.

2️⃣ **만료되는 줄 모르는 것이 진짜 손해** 🥚

사이드바 패널이 계정마다 크레딧과 만료 예정 크레딧을 나열하고, 만료가 임박한 값은 주황색으로 표시합니다. 패널을 접으면 한 줄짜리 알약이 되고, 클릭하면 세부 내역이 열립니다.

3️⃣ **한도에 걸리기 전에 먼저 알려 줍니다** ⏳

패널은 커넥터 업스트림의 감지 결과를 그대로 읽습니다. 속도 제한, 혼잡, 대기, 소진 같은 상태를 복구까지 남은 시간과 함께 보여 줍니다. 모델 행에 알약이 붙는 것은 그 뒤의 모든 계정이 정말 쓸 수 없을 때뿐입니다.

4️⃣ **크레딧은 커넥터 체크인으로 쌓이는 것, 이 플러그인이 대신하지는 않습니다** 🔒

이미 커넥터가 노출한 라우트만 읽습니다. 직접 로그인하지 않고, 체크인을 흉내 내지 않고, 계정 자격 증명을 저장하지 않고, 인증 없는 엔드포인트를 추가하지 않고, 로그도 남기지 않습니다.

5️⃣ **휴대폰에서도 크레딧을 셀 수 있습니다** 📱

dsh-pocket-plugin과 dsh-pocket-app을 함께 설치하면 크레딧 스냅샷이 휴대폰 오른쪽 칼럼으로 자동 동기화됩니다. 이 플러그인은 단독으로 동작하며 dsh-pocket에 의존하지 않습니다.

6️⃣ **입력창 위에 이미지 띠 한 줄** 🖼️

현재 세션에서 만들어진 이미지가 입력창 위에 40px 썸네일 한 줄로 붙습니다. 클릭하면 페이지 안에서 크게 보고 좌우로 넘길 수 있으며, 한 번에 입력창으로 되돌릴 수도 있습니다. 이미지가 없으면 띠 전체가 자리를 차지하지 않습니다. 띠는 입력 카드 안쪽에 맞춰 테마 마스코트와 나란히 놓이고, 작업 목록과 자리가 겹치면 자동으로 올라갑니다. 썸네일을 뺀 나머지 영역의 터치는 아래 세션 목록으로 그대로 통과합니다.

7️⃣ **DSH 웹 UI, 특히 모바일 화면을 다듬었어요** ✨

입력창 알약은 바깥 테두리를 없애고, 좁은 화면에서는 도구 막대를 줄이고, 휴대폰에서는 단어 수를 숨기고, 크레딧 패널은 끌어서 옮길 수 있게 했습니다. 모델 목록 화면도 같은 방식으로 정리했습니다. 서비스 제공자 그룹 머리글에는 그 그룹의 크레딧을 바로 달고, 모델 행 끝에는 업스트림 프로모션에 맞춘 알약(`限时免费`, `夜间折扣`, `Free now`)을 붙이고, 선택된 행은 줄 전체를 강조하고, 모델 이름의 키워드는 자체 어휘 목록에 따라 강조합니다. 이 기능들은 기본 테마와 `dsh-claude-style` 모두에서 동작합니다. Claude 테마의 `data-dsh-claude-*` 속성도, 기본 테마의 `data-provider-id` / `data-model-id`도 인식합니다. Claude 테마 쪽 바인딩 속성은 업그레이드 후 패치가 스스로 복구합니다.

## 스크린샷

**① 크레딧 요약 바 · 채널과 계정을 한곳에서**

사이드바 아래쪽의 접이식 패널입니다. 합계 크레딧, 만료 예정 크레딧을 채널 → 계정 순으로 묶고, 계정마다 크레딧과 만료 임박 금액을 한 줄로 보여 줍니다. 접으면 한 줄짜리 알약만 남습니다.

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-credits-panel.webp" alt="데스크톱 사이드바의 크레딧 요약 바: 합계, 만료 임박, 채널별·계정별 세부 내역" width="100%">
</p>

**② 모델 목록 · 그룹별 크레딧, 프로모션 알약, 현재 행 강조**

서비스 제공자 그룹 머리글 오른쪽에 그 그룹의 크레딧 합계가 붙습니다. 모델 행 끝에는 업스트림 프로모션에 맞춘 알약이 붙고, 선택된 행은 줄 전체가 강조되어 무료나 할인 구간이 한눈에 보입니다.

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-model-list.webp" alt="모델 목록: WorkBuddy 그룹 크레딧, 기간 한정 무료와 야간 할인 알약, 현재 행 강조" width="320">
</p>

**③ 이미지 띠와 미리보기 · 입력창 위에서 바로 크게 보기**

세션에서 만들어진 이미지가 입력창 위에 썸네일 한 줄로 붙습니다. 클릭하면 페이지 안에서 크게 보고 좌우로 넘길 수 있습니다. `插入输入框`으로 입력창에 되돌리고 `关闭`로 닫습니다. 이미지가 없으면 띠 전체가 자리를 차지하지 않습니다.

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-image-strip.webp" alt="이미지 띠와 미리보기: 입력창 위 썸네일, 페이지 안 확대 미리보기, 입력창에 넣기 버튼" width="100%">
</p>

**휴대폰 · 오른쪽 칼럼 크레딧 영역**

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/mobile-credits-panel.jpg" alt="휴대폰 오른쪽 칼럼의 크레딧 영역" width="320">
</p>

## 이 플러그인이 하는 일

패키지 하나를 설치하면 사이드바 아래에 접이식 크레딧 패널이 생깁니다(접으면 한 줄짜리 알약). 펼치면 채널 → 계정 → 크레딧 / 만료 예정 순으로 묶여 보입니다.

- **데이터 출처**: WorkBuddy, Trae, Qoder, Doubao, Qwen Work, MiniMax Code의 크레딧 라우트, `channel-pack`의 채널 풀 잔액, 그리고 `dsh-opencode-go`의 세 구간 쿼터(`rolling` / `weekly` / `monthly`).
- **쿼터 필드**: `GET /plugins/dsh-connect-credits/quota`가 앱에 읽기 전용 쿼터를 제공하고, `window.__DCC_CREDITS__.goQuota`가 같은 모양의 데이터를 동기화합니다. 읽을 수 없으면 필드 자체가 빠지고, 받는 쪽은 그 절을 숨깁니다. 가짜 0은 그리지 않습니다.
- **설정 기준**: 키워드 강조 설정은 `$DSH_HOME/dsh-connect-credits/keywords.json`에 있고 모든 클라이언트가 한 벌을 공유합니다. localStorage는 기기별 캐시로만 쓰입니다.
- **세션 이미지 띠**: 세션 이벤트의 이미지 블록을 읽고 호스트의 `session.attachment`를 통해 바이트를 가져옵니다. 자체 HTTP 라우트는 열지 않습니다. `attachmentId`로 중복을 제거하고 최대 30장까지 다룹니다. 작업 목록과 띠가 겹치면 자동으로 올라가 피합니다. 띠는 썸네일 위의 클릭만 받고, 나머지 영역의 터치는 아래 세션 목록으로 통과합니다.

스타일 변경별 훅은 [docs/DETAIL.md](docs/DETAIL.md)에 정리되어 있습니다. 지원·의존 플러그인 목록은 다음 절에 있습니다.

## 플러그인 지원과 의존 관계

이 플러그인은 스스로 데이터를 만들지 않고 호스트 화면도 그리지 않습니다. 아래 플러그인들이 데이터나 화면 훅을 제공합니다. 의존이 빠지면 항상 조용히 물러납니다. 숨기고, 오류를 내지 않고, 빈 카드도 가짜 0도 그리지 않습니다.

**모델 목록의 세 가지 기능은 기본 테마와 `dsh-claude-style` 모두에서 동작합니다.** 프로모션 알약, 서비스 제공자 그룹 머리글의 크레딧, 모델 이름 키워드 강조는 각각 두 가지 DOM을 읽습니다. `dsh-claude-style`에서는 행 요소에 `data-dsh-claude-provider` / `data-dsh-claude-model`이 붙고(이 플러그인의 테마 패치가 실행 중에 채우며, 테마가 업그레이드되어도 스스로 복구합니다), 기본 테마에서는 행 안의 이름 노드가 `data-provider-id` / `data-model-id`를 가지며 그룹 머리글은 `[data-menu-group-heading]`이라 패치가 필요 없습니다. 두 DOM이 모두 없으면 그리지 않고, 빈 배지도 그리지 않습니다. **나머지 스타일 핵** (세션 통계 바의 단어 수 접기, 실행 중 점 색 바꾸기 등)은 여전히 `dsh-claude-style`이 켜져 있을 때만 주입됩니다. 테마를 바꾸면 주입된 스타일과 이전 회차의 알약 / 강조가 지워집니다.

### 크레딧과 쿼터 출처

| 플러그인 | 제공하는 것 | 이 플러그인이 읽는 것 |
| --- | --- | --- |
| `dsh-connect-workbuddy` | 계정 크레딧 | `GET /plugins/dsh-connect-workbuddy/usage`(`region=cn` 또는 `global`), 크레딧·만료 예정·프로모션·속도 제한 감지 포함 |
| `dsh-connect-trae` | 계정 크레딧 | `GET /plugins/dsh-connect-trae/usage`(`region=cn` 또는 `ai`), 해외판은 구독제라 크레딧 열에 `—` 표시 |
| `dsh-connect-qoder` | 계정 크레딧 | `GET /plugins/dsh-connect-qoder/usage`(`region=cn` 또는 `global`) |
| `dsh-connect-doubao` | 단일 계정 쿼터 | `GET /plugins/dsh-connect-doubao/quota`, `available`을 크레딧으로, `resetsAt`을 초기화 안내로 사용 |
| `dsh-qwenwork-connect` | 중국 / 해외 두 사이트 크레딧 | `GET /plugins/dsh-qwenwork-connect/status?site=cn\|intl`, `remaining`을 크레딧으로, `nickname`/`account`를 계정 이름으로 사용 |
| `dsh-connect-minimaxcode` | MiniMax Code 단일 계정 잔액 | `GET /plugins/dsh-connect-minimaxcode/status`; `credits.total`을 크레딧으로, `expiring`(3일 이내)을 만료 예정으로, 30일 기준과 `nextExpiryAtMs`를 만료 안내로 사용 |
| `dsh-opencode-go` | 세 구간 순환 쿼터 | `rolling` / `weekly` / `monthly`만 읽고 크레딧 풀과 더하지 않음. 한 구간이라도 없으면 블록 전체를 그리지 않음 |
| `our-free-model` | 무료 모델 채널 | `channel-pack` RPC로 채널 풀 잔액을 읽고 `ofm:<id>` 단위로 묶음 |

### 화면 스타일 훅

| 플러그인 | 의존 신호 | 이 플러그인의 변경 |
| --- | --- | --- |
| **`dsh-claude-style`** | `body[data-dsh-claude-style]` | 모델 행 프로모션 알약, 그룹 머리글 크레딧 배지, 모델 이름 키워드 강조, 세션 통계 바 단어 수 접기, 입력 영역 두 줄 간격, 실행 중 점을 테마 색으로 |
| `dsh-armory` | `.dsh-mcp-*` 노드 또는 진입 단계 키 | 오른쪽 아래 `.dsh-mcp-fab` 떠 있는 동그란 버튼을 없앰. `fab` 단계가 유일한 진입점이면 없애지 않음 |
| `dsh-task-progress` | `.dtp-overlay` | 작업 목록과 세션 이미지 띠가 겹칠 때 띠를 위로 올림 |
| `dsh-pocket` | `[data-mobile-nav="frame"]` | 휴대폰 프레임 전용 스타일, 데스크톱에서는 적용되지 않음 |
| `dsh-mobile-plugin` | 세션 이벤트의 이미지 블록 | 이미지 띠가 이 플러그인의 기준으로 첨부 바이트를 가져옴. 자체 라우트는 열지 않음 |

### 휴대폰 연동

| 플러그인 | 제공하는 것 |
| --- | --- |
| `dsh-pocket-plugin` | Node 쪽에서 크레딧 스냅샷을 모아 앱 오른쪽 칼럼에 제공 |
| `dsh-pocket-app` | 동기화된 크레딧과 쿼터를 보여 주는 휴대폰 앱 |

## 설치

```sh
dsh plugin --profile web add dsh-connect-credits -w
```

## dsh-pocket과 함께 쓰기

이 플러그인은 단독으로 동작하며 dsh-pocket에 의존하지 않습니다. [dsh-pocket-plugin](https://github.com/yekz/dsh-pocket-plugin)과 [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app)을 함께 설치한 경우: 이 저장소는 `GET /plugins/dsh-connect-credits/quota`와 `window.__DCC_CREDITS__.goQuota`로 쿼터 필드를 노출하고, dsh-pocket-plugin은 별도로 Node 쪽에서 크레딧 스냅샷을 모아 앱 오른쪽 칼럼에 제공합니다. 세 저장소는 같은 쿼터 필드 계약을 공유합니다.

## 보안 전제

크레딧 데이터는 사용자가 이미 로그인한 커넥터 라우트에서 가져옵니다. 이 플러그인은 계정 자격 증명을 저장하지 않고 인증 없는 엔드포인트를 추가하지 않습니다. 크레딧 데이터 경로에서는 로그를 남기지 않습니다(테마 패치의 재적용과 실패 경고는 실행 로그로 남습니다).

## 관련 저장소

| 저장소 | 맡은 일 |
| --- | --- |
| [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) | 데스크톱 Tauri 셸과 Android 네이티브 셸 |
| [dsh-pocket-plugin](https://github.com/yekz/dsh-pocket-plugin) | DSH 호스트 플러그인: 휴대폰 설정 페이지 접근, 로컬 프록시, 세 가지 연결 경로 |
| [dsh-pocket-relay](https://github.com/yekz/dsh-pocket-relay) | 직접 운영하는 중계 서버 |
| dsh-connect-credits(이 저장소) | 크레딧과 화면 플러그인 |

## 라이선스

[MITNC-1.0](https://github.com/the-shop/mitnc/blob/main/LICENSE).