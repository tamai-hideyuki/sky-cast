# 天気予報アプリの開発

### 開発言語： TypeScript
![TypeScript](https://img.shields.io/badge/-TypeScript-3178C6?logo=typescript&logoColor=white)


## 実行方法

### 1.リポジトリをクローンする
```
git clone https://github.com/tamai-hideyuki/sky-cast.git

cd sky-cast
```

### 2.依存パッケージをインストールする
```
npm install
```

### 3.環境変数を設定する
```
cp .env.example .env
.env ファイルを開き、VITE_OPENWEATHERMAP_API_KEY に OpenWeatherMap の API キーを設定する
```

### 4.開発サーバーを起動する
```
npm run dev
```

### 5.表示されたURLにブラウザでアクセスする

---

## 要件・仕様、それぞれ確認後の技術選定の洗い出し

### 1.ビルドツール
|選択肢|メリット|デメリット|
|---|---|---|
|Vite|高速HMR、エコシステム的に成熟、shadcn/ui公式対応|現時点でのディファクトなし|
|Turbopack(Next.js)|速度重視かつNext.js使うなら|Next.js前提になる|
|Webpack|実績が豊富かつ、あらゆるケースに対応できる|設定が冗長で、速度面が気になる、2026年現在では少し古い印象もある|
|Rspack|Webpack互換でRust製の高速なやつ|エコシステムがまだ薄い|

### 2.フレームワーク・メタフレームワーク
|選択肢|メリット|デメリット|
|---|---|---|
|Vite + React (SPA)	|軽量、シンプル、この課題くらいの規模には最適|SSRに非対応（要件上問題はない）|
|Next.js (App Router)|SSR/ISR対応、APIルートでキーの隠蔽が可能|この規模にはオーバーかも、設定や概念が多い|
|Remix|loader/actionの設計が綺麗、SSR標準|採用実績がNext.jsに劣る|
|Astro|軽量、部分ハイドレーション|インタラクティブなSPA用途には不向き|

### 3.状態管理
|選択肢|メリット|デメリット|
|---|---|---|
|React useState/useContext|依存ゼロ、この規模なら十分|大規模化すると破綻するが、今回は問題なし|
|Zustand|軽量、ボイラープレートが少ない|4地域のキャッシュ程度なら過剰かも|
|Jotai|atomic設計と相性良、最小限のAPI|学習コスト高め、こちらも過剰実装になりそう|
|Redux Toolkit|大規模向けデファクト|この規模では明らかなオーバーキル|
|TanStack Query (React Query)|フェッチ+キャッシュ+ローディング+エラー一括管理|依存が増える。ただこのアプリの要件（API呼び出し+キャッシュ）に最も直接的にフィットするものでもある|
- TanStack Queryを使うと、useWeatherForecast hookの実装が大幅に簡略化でき、キャッシュ要件も staleTime: Infinity で満たせるので検討価値は高いものと考えた。

### 4.データフェッチ
|選択肢|メリット|デメリット|
|---|---|---|
|fetch (標準API)|依存ゼロ、ブラウザ標準|インターセプター等は自前実装になる|
|axios|レスポンスの自動パース、インターセプター|バンドルサイズ増、fetchで十分な場面|
|ky|fetchベースの薄いラッパー、リトライを内蔵|知名度低そう。。。|


### 5.ルーティング
|選択肢|メリット|デメリット|
|---|---|---|
|React Router v7|デファクト、ブラウザバック対応|依存の追加|
|TanStack Router|型安全ルーティング、検索パラメータ型付き|学習コスト高そう、この規模では恩恵が薄いか|
|自前でuseStateする|依存ゼロ|URL非対応、ブラウザバック不可、操作性の評価に影響する|


### 6.CSSアプローチ
|選択肢|メリット|デメリット|
|---|---|---|
|Tailwind CSS|shadcn/ui必須、ユーティリティで高速、一貫性|HTMLが冗長になる|
|CSS Modules|スコープ付きCSS、標準的|shadcn/uiと併用不可（Tailwind前提）|
|styled-components|CSS-in-JS、動的スタイル容易|ランタイムコスト、shadcn/uiと流派が違う|
|vanilla-extract|型安全CSS、ゼロランタイム|shadcn/uiと併用困難|


### 7.テスト
|選択肢|メリット|デメリット|
|---|---|---|
|Vitest|Viteと統合、Jest互換API、高速|...特になし|
|Jest|実績が多い|Vite環境ではVitest推奨、設定が煩雑|
|React Testing Library|コンポーネントテストのデファクト|学習コストが軽微で存在|
|Playwright|E2Eテスト、ブラウザ実動作確認|セットアップ重い、この規模ではROI低いかも|
|Storybook interaction tests|Storybook上でテスト完結|カバレッジ計測が難しいが、１００％がいいわけでもないので場合によっては採用|


### 8.リンター・フォーマッター
|選択肢|メリット|デメリット|
|---|---|---|
|ESLint + Prettier|デファクト、情報豊富|設定ファイルが2つ、競合設定の調整が必要|
|Biome|Rust製高速、リント+フォーマット一体|プラグインエコシステムがESLintに劣る|
|ESLint v9 (flat config) のみ|Prettier不要でフォーマットもESLintで|スタイルルールの管理が煩雑|


### 9.APIキー管理
|選択肢|メリット|デメリット|
|---|---|---|
|.env + クライアント直接|最もシンプル|キーがブラウザに露出する|
|Next.js API Routes / サーバ中間層|キーの秘匿性|Next.js前提、構成が複雑化|



### 選定中の思考の流れ
- 要件の制約を整理する
  - 画面2つ（ホーム画面・天気画面） + エラー画面、4地域固定、APIは1本
  - TypeScriptを選定、npmで動くこと、UIフレームワーク指定なし

- 規模感から大枠を絞っていく
  - SSRは任意（サーバーorクライアントどっちで行ってもいい）、画面遷移も単純でいい → SPAで十分。
  - Next.js / Remix / Astro は「この規模に対して何を解決してくれるか」を考えると、追加される複雑さに見合わないと考えた。
    - → Vite + React (SPA) を選ぶ。

- Viteが決まると連鎖的に決まるもの
  - Vitest: Viteと同じ設定・変換パイプラインを共有。Jestを選ぶ理由がないため
  - Tailwind: この後のshadcn/ui選定で必須になるが、Viteとの統合も公式サポートのため

- 「見た目の品質」をどう担保するか
  - デザイナー不在・デザインカンプなしの前提なので → 自前CSSだと見た目の品質が個人スキル依存になる。
  - UIライブラリの選択肢:
    - MUI → 重い、スタイル上書きが煩雑
    - shadcn/ui → コピーベースでカスタマイズ自由、使うコンポーネントだけ追加、Radix UIベースでアクセシビリティも付いてくる
- → shadcn/ui に決める → Tailwind必須が確定する → CSS Modules / styled-components は選択肢から消える。

- 操作性の評価からルーティングが決まる
  - 評価観点に「操作性」がある → ブラウザバック非対応はよろしくない → useState での画面切替は除外。
  - TanStack Router は型安全だけど、パスが / と /:city の2本だけなので恩恵がほぼない。
    - → React Router v7に決める。（実績・情報量で安牌）。

- リンターは「設定コスト vs エコシステム」の判断
  - ESLint + Prettier: 確実だが設定ファイル2つ、競合回避の設定が面倒
  - Biome: 1ツールで完結、高速、ただしESLintプラグイン（react-hooks, jsx-a11y等）が使えない
- どちらも成立する
- 本課題は個人開発かつ小規模であり、厳密なルール設計よりも、実装に集中できる開発体験を優先したいため、設定が簡潔な Biome を採用した。

- 最後に残る最大の分岐として、データフェッチ+キャッシュ戦略につい考える。
- fetch + useState (Map) の場合:
>useWeatherForecast hook内でcache Map管理
>- → ローディング状態も自前のuseState
>- → エラー判定も自前のtry-catch
>- → コード量は増えるが、依存ゼロで「何をやっているか」が全て見えるものを作れる。

- TanStack Query の場合:
>useQuery({ queryKey: ['weather', city], queryFn, staleTime: Infinity })
>- → キャッシュ・ローディング・エラーが1行で宣言的に解決する
>- → 4地域のキャッシュに対してQueryClientの導入は重いような気もする

- 応用要件において、「同一地域への再リクエスト時はキャッシュを表示する」と明記されているため、キャッシュ戦略が設計の主題になると判断した。
- そのため、汎用状態管理ではなく「データ取得とキャッシュに特化した」TanStack Queryを採用した。

### 結論として、

### 技術選定の結論

本課題では、要件の規模と評価観点を踏まえて、以下の構成を採用しました。
- **ビルドツール / UI**: Vite + React (SPA)
  - 画面数が少なく、SSRが必須ではないため、最小構成で実装できるSPAが最適と判断
  - Next.js 等のメタフレームワークは、本課題に対して、解決する課題に比して構成が複雑になるため採用しませんでした。

- **UI / スタイル**: shadcn/ui + Tailwind CSS
  - デザインカンプやデザイナー不在の前提なので、見た目の品質を一定以上に担保できると判断した。
  - shadcn/ui は必要なコンポーネントのみを導入でき、Radix UI ベースでアクセシビリティも確保できる点を評価した。

- **ルーティング**: React Router v7
  - 評価観点に操作性が含まれているため、ブラウザバックに対応できるルーティングを採用した。
  - 画面遷移が単純なため、型安全ルーティング等の高度な機能は不要と判断した。

- **リンター / フォーマッター**: Biome
  - ESLint + Prettier も検討したが、本課題は個人開発かつ小規模であるため、
    厳密なルール設計よりも実装に集中できる開発体験を優先し、設定が簡潔な Biome を採用した。

- **データフェッチ / キャッシュ**: TanStack Query
  - 応用要件において「同一地域への再リクエスト時はキャッシュを表示する」と明記されており、
    キャッシュ戦略が設計の主題になると判断した。
  - そのため、汎用的な状態管理ではなく、データ取得とキャッシュに特化した TanStack Query を採用し、
    `staleTime: Infinity` によって要件を満たす構成とした。

- **テスト**: Vitest + React Testing Library  
  - Vite 環境との親和性を考慮し、Vitest を採用。
  - UIの振る舞いをユーザー視点で検証するため、React Testing Library を使用。

- **UIカタログ**: Storybook  
  - コンポーネントの責務分離と見た目の確認を目的として導入。
  - 本課題では atoms / molecules レベルのコンポーネントを中心に管理。

- **コンポーネント設計**: Atomic Design を参考にした構成  
  - atoms / molecules レベルで UI コンポーネントを分離。
  - 本課題の規模に合わせ、厳密な分類は行わず可読性を優先。

- **HTTP クライアント**: fetch（標準 API）  
  - TanStack Query の queryFn 内で使用。

- **APIキー管理**: .env + クライアント直接  
  - OpenWeatherMap API は公開キーでの利用を前提としており、
    本課題ではキーの秘匿よりも構成のシンプルさを優先した。

- **ルーティング**: React Router v7（ライブラリモード）
  - 本課題はSPA構成で十分と判断し、BrowserRouter を用いた従来のルーティング方式を採用。
  - フレームワークモード（Remix統合）については、SSRやloader/actionが必須ではないため採用しませんでした。



## 初期セットアップ案

```bash
# 1. Vite + React + TypeScript でプロジェクトを作成
npm create vite@latest . -- --template react-ts
# Ignore files and continue：　既存ファイルを残したまま、Viteのテンプレートファイルが追加のため
# Use rolldown-vite (Experimental)?:　No rolldown-viteはまだ実験的(Experimental)な段階なので、安定版のViteを使う方が安全と判断
# Install with npm and start now?　: Yes npm install が実行されて依存パッケージがインストールされる

# 2. 主要ライブラリ追加
npm install react-router-dom @tanstack/react-query
# React RouterとTanStack Queryを、それぞれインストール

# 3. Tailwind CSS v4 追加
npm install -D tailwindcss @tailwindcss/vite
# TailwindCSSとそのViteプラグインを、それぞれインストール

# 4. shadcn/ui 初期化
npx shadcn@latest init
# shadcn/uiの初期設定を行う

# 5. shadcn/ui で使うコンポーネント追加
npx shadcn@latest add card button skeleton alert
# shadcn/uiのCard、Button、Skeleton、Alertコンポーネントを追加

# 6. Storybook 初期化
npx storybook@latest init
# storybook@10.2.3 パッケージを npx で一時的にダウンロードして実行することを許可
# これはStorybookのインストール自体ではなく、Storybookの初期設定スクリプト(storybook init)を実行するためのもの
# この後、実際のStorybook関連パッケージがプロジェクトにインストール
# 今回はお天気アプリなのでStorybookのドキュメントやテスト機能までは不要かもしれないと考え、Minimalを選択

# 選定方針と一貫性を持たせるためにMinimalを選択。
# テストの主戦場を Vitest + RTL に定めているので、 Storybook側にも testing addonを入れると、責務の境界が曖昧になると考えました。
# Docs addonについても、この規模で自動ドキュメント生成が必要な場面はなく、Storybook上で各コンポーネントの見た目を確認できれば目的は達成できると考えました。

# 7. Biome 初期化
npm install -D @biomejs/biome
# Biome（リンター/フォーマッター）をインストール
npx biome init
# biome.json を生成

# 8. Vitest + React Testing Library
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom
# Vitest と React Testing Library 関連のパッケージをインストール

# 9. .env 作成
touch ".env"
```

