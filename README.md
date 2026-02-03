# 天気予報アプリの開発を行いました。


### 開発言語： TypeScript
![TypeScript](https://img.shields.io/badge/-TypeScript-3178C6?logo=typescript&logoColor=white)

### フレームワーク・タイブラリ
![React](https://img.shields.io/badge/-React-61DAFB?logo=react&logoColor=black)
![React Router](https://img.shields.io/badge/-React_Router-CA4245?logo=reactrouter&logoColor=white)
![TanStack Query](https://img.shields.io/badge/-TanStack_Query-FF4154?logo=reactquery&logoColor=white)
### ビルド・スタイル
![Vite](https://img.shields.io/badge/-Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/-Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
### テスト・品質
![Vitest](https://img.shields.io/badge/-Vitest-6E9F18?logo=vitest&logoColor=white)
![Testing Library](https://img.shields.io/badge/-Testing_Library-E33332?logo=testinglibrary&logoColor=white)
![Storybook](https://img.shields.io/badge/-Storybook-FF4785?logo=storybook&logoColor=white)
![ESLint](https://img.shields.io/badge/-ESLint-4B32C3?logo=eslint&logoColor=white)
### その他
![Zod](https://img.shields.io/badge/-Zod-3E67B1?logo=zod&logoColor=white)

## 実行方法

### 1.リポジトリをクローンする
```
git clone https://github.com/tamai-hideyuki/sky-cast.git
```

### 2.ファイル内へ移動する
```
cd sky-cast
```

### 3.依存パッケージをインストールする
```
npm install
```

### 4.環境変数を設定する
```
cp .env.example .env

.env ファイルを開き、VITE_OPENWEATHERMAP_API_KEY に OpenWeatherMap の API キーを設定する
```
※ APIキーは https://openweathermap.org/api から無料アカウントを作成して取得できます

### 5.開発サーバーを起動する
```
npm run dev
```

### 6.表示されたURLにブラウザでアクセスする
```
例：http://localhost:5176/
```

---
## 利用可能なスクリプト

| コマンド | 説明 |
|---|---|
| `npm run dev` | 開発サーバーを起動する |
| `npm run build` | TypeScriptの型チェックとプロダクションビルドを実行する |
| `npm run preview` | ビルド済みファイルをローカルで確認する |
| `npm test` | テストを実行する |
| `npm run lint` | ESLintによる静的解析を実行する |
| `npm run storybook` | Storybookを起動する（http://localhost:6006） |
| `npm run build-storybook` | Storybookの静的ビルドを出力する |


---

## ドキュメント

| ドキュメント | 内容 |
|---|---|
| [要件・仕様](docs/requirements.md) | 課題仕様の原文と実装方針の補足 |
| [技術選定](docs/decision-log.md) | 技術選定の検討過程と結論 |
| [アーキテクチャ](docs/architecture.md) | 責務分離・データフロー・ディレクトリ構成 |
| [初期構築手順](docs/bootstrap.md) | プロジェクトをゼロから再現する手順 |
