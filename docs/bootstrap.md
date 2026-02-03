# Bootstrap

このドキュメントは、本プロジェクトをゼロから再現するための初期構築手順を記録しました。

## 前提

- Node.js / npm がインストール済みであること

## 初期セットアップの流れ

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
