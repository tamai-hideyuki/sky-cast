# Architecture

このドキュメントは、本アプリの構成（責務分離・データフロー・主要設計）を説明します。

---

## 全体構成

本アプリは以下の3層に責務を分けています。

- **UI層（表示・操作）**
  - 画面コンポーネント、UIコンポーネント（shadcn/uiベース）
- **状態/データ取得層（取得・キャッシュ・エラー状態）**
  - TanStack Query による取得・キャッシュ・ローディング・エラーの統合管理
- **外部API層（OpenWeatherMap）**
  - fetch によるHTTPリクエスト
  - Zod によるレスポンス検証（ランタイム保証）

---

## 画面構成とルーティング

ルート定義は `src/App.tsx` に記述しています。

- `/`：ホーム画面（`HomePage`）
  - `東京 / 兵庫 / 大分 / 北海道` をリスト表示
  - タップで天気画面に遷移
- `/:prefectureEn`：天気画面（`WeatherPage` + `WeatherPageView`）
  - 画面表示時に 5 day weather forecast API を呼び出す
  - 成功時は `icon / temp / dt` を1項目としてリスト表示
  - 許可リスト外のパラメータはAPIを呼ばずに汎用エラー画面を表示
  - 5xxエラー時はサーバーエラー画面、それ以外のエラーは汎用エラー画面を表示

天気画面は Container/View パターンで分離しています。
- `WeatherPage`（Container）：ルートパラメータの検証、API呼び出し、エラー種別の判定
- `WeatherPageView`（View）：状態（`loading / error / success`）に応じた描画のみ

---

## データフロー（天気画面）

天気画面は「表示に必要なデータを取得し、状態に応じてUIを切り替える」ことに責務を限定しています。

1. 画面表示
2. `WeatherPage` がルートパラメータ `prefectureEn` を許可リスト（`PREFECTURES`）で検証
3. `useWeatherForecast(prefectureEn)` を呼び出す
4. TanStack Query が `queryFn` を実行し、OpenWeatherMap API を fetch
5. レスポンスを Zod で検証
6. `WeatherPageView` が `loading / success / error` の状態に応じて描画を切り替える

---

## キャッシュ戦略（応用要件）

応用要件「同一地域への再リクエスト時はキャッシュを表示する」を満たすため、TanStack Query のキャッシュを利用しています。

- キャッシュ単位：地域（prefectureEn）
  - `queryKey: ['weather', prefectureEn]`
- 再フェッチ抑止
  - `staleTime: Infinity`（`src/main.tsx` の `QueryClient` で設定）

---

## APIレスポンス検証（Zod）

外部APIは型安全が保証されないため、Zodによるランタイム検証を行っています。

- 検証失敗時は例外扱いとしてエラー状態に遷移させる
- UI側には「検証済みのデータ型」だけを渡す
- アイコンコードは `/^\d{2}[dn]$/` で形式を検証する

---

## エラーハンドリング方針

- API通信が失敗した場合、エラー種別に応じて画面を切り替える
  - 5xxエラー：サーバーエラー画面（`variant: "server"`）
  - それ以外（4xx、ネットワークエラー等）：汎用エラー画面（`variant: "generic"`）
- 許可リスト外のルートパラメータはAPIを呼ばずに汎用エラー画面を表示する
- エラー判定は `WeatherPage`（Container）で行い、表示は `WeatherPageView`（View）に委譲する
- ユーザーが復帰できる導線（「ホームに戻る」リンク）を提供する

---

## ディレクトリ構成

- `src/pages/`：画面コンポーネント（`HomePage`, `WeatherPage`, `WeatherPageView`）
- `src/components/ui/`：UIコンポーネント（shadcn/ui が生成した Card, Button, Skeleton, Alert）
- `src/hooks/`：カスタムフック（`useWeatherForecast`）
- `src/lib/`：APIクライアント（`api.ts`）、日付フォーマット（`date.ts`）、ユーティリティ（`utils.ts`）
- `src/constants/`：定数定義（`prefecture.ts`）

---

## 補足：APIキー管理

APPID は `.env` で管理し、リポジトリには含めていません。
ただしブラウザ経由で参照可能になるため、必要に応じてキーの再発行/ローテーションを行う前提としています。
