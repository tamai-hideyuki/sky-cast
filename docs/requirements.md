# Requirements

## 原文（課題仕様）

# 仕様

### ホーム画面

- `東京` `兵庫` `大分` `北海道` をリストで表示する
- リストタップ時、天気画面へ遷移する

### 天気画面

- 画面表示時、 5 day weather forecast API（[https://openweathermap.org/forecast5#5days](https://openweathermap.org/forecast5#5days)）を呼び出し、リクエストパラメータは以下を適用する

| q | ホーム画面で選択された地域（ `Tokyo` `Hyogo` `Oita` `Hokkaido` ） |
| --- | --- |
| units | `metric` 固定 |
| lang | `ja` 固定 |
| APPID | 発行した API キー |

- 例）`http://api.openweathermap.orgdata/2.5/forecast?q=Tokyo&APPID=***&units=metric&lang=ja`

- 通信成功時、レスポンスの `list.weather.icon` `list.main.temp` `list.dt` をセットで 1 項目とし、リストで表示する
  - `list.dt` は日本のタイムゾーンに合わせて表示する
- 通信失敗時、5xx 画面を表示する
- SSR を使う場合、通信はサーバ、クライアントどちらで行ってもよい。

### 応用

- `東京` `兵庫` `大分` `北海道` で遷移した天気画面についてはクライアント側でキャッシュを行い、同地域への API リクエストを行う場合は代わりにキャッシュを表示する

---

## 解釈・補足（実装方針）

### API エンドポイント（補足）

原文中の例URLは表記が一部崩れているため、実装では OpenWeatherMap の正式なエンドポイントを使用しています。

- Base URL: `https://api.openweathermap.org/data/2.5/forecast`
- Example: `https://api.openweathermap.org/data/2.5/forecast?q=Tokyo&APPID=***&units=metric&lang=ja`

### 表示フィールドの補足

仕様では `list.weather.icon` と記載されているが、実際のレスポンスでは `weather` は配列のため、実装では以下として扱う。

- `list.weather[0].icon`
- `list.main.temp`
- `list.dt`（表示は `Asia/Tokyo` に変換）

### キャッシュ要件の満たし方（補足）

- 地域単位でキャッシュを保持し、同一地域への再遷移時は API を再リクエストせずキャッシュを表示する
- 例：TanStack Query を使う場合
  - `queryKey: ['weather', prefectureEn]`
  - `staleTime: Infinity`
