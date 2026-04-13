# hello-react

React 初学者向けのサンプルアプリ。記事一覧・記事詳細・カテゴリフィルター・検索・お気に入り・ページネーションを段階的に実装しながら React の主要概念を学ぶプロジェクト。

## 身につく概念・スキル

### React 基礎
- **コンポーネント** ── UI を部品に分割する考え方と PascalCase の命名規則
- **JSX** ── JavaScript の中に HTML ライクな記法で UI を書く構文
- **props** ── 親から子へデータを渡す仕組み。関数型 props によるイベント通知
- **children** ── タグの内側の JSX を受け取る特殊な props
- **リストレンダリング** ── `map()` で配列を JSX に変換する。`key` props の必要性

### 状態管理
- **useState** ── コンポーネントに状態を持たせる。更新関数で再レンダリングが起きる仕組み
- **状態の引き上げ** ── 複数コンポーネントが共有する状態は共通の親が持つ原則
- **Zustand** ── グローバル状態管理。props のバケツリレーなしにどこからでも状態を共有する

### React Router
- **SPA のルーティング** ── ページリロードなしに URL と表示コンポーネントを対応づける
- **動的ルーティング** ── `/articles/:id` のような URL パラメータの定義
- **useParams** ── URL パラメータを取得するフック
- **useSearchParams** ── URL クエリパラメータ（`?q=`）を読み書きするフック
- **Link** ── SPA 内のページ遷移コンポーネント

### Hooks
- **useRef** ── 再レンダリングを起こさずに値を保持するフック。IME 対応フラグに活用
- **カスタムフック** ── `use〇〇` という名前でロジックを再利用可能な単位に切り出す

### TypeScript
- **型定義（type）** ── データ構造を型として定義してコンパイル時にエラーを検出する
- **ユニオン型** ── `string | null` のように複数の型を許容する
- **import type** ── 型のみをインポートする構文（`verbatimModuleSyntax` 対応）
- **型の絞り込み** ── ガード節の後に TypeScript が型を自動的に確定させる仕組み

### TailwindCSS
- **Flexbox / Grid** ── `flex`・`grid` クラスによるレイアウト
- **レスポンシブ** ── `sm:`・`lg:` プレフィックスで画面幅に応じてスタイルを切り替える
- **状態修飾子** ── `hover:`・`focus:`・`disabled:` による状態別スタイル

## 技術スタック

- React 19 + TypeScript 6
- Vite 8
- React Router 7
- Zustand 5
- TailwindCSS 4
- Docker（Node.js 22 / Alpine Linux）

## 起動方法

Docker Desktop がインストールされていること。

```bash
# docker/ ディレクトリに移動
cd docker

# ビルドして起動
docker compose up --build
```

ブラウザで `http://localhost:3100` にアクセスする。

2回目以降はビルド不要：

```bash
cd docker
docker compose up
```

## パッケージを追加するとき

Docker コンテナの `node_modules` はホストと独立しているため、パッケージ追加後はコンテナの再ビルドが必要。

```bash
# 1. ホストでインストール（package.json を更新）
npm install <パッケージ名>

# 2. コンテナを再ビルド
cd docker
docker compose down
docker compose up --build
```

## ディレクトリ構成

```
hello-react/
├── docker/
│   ├── Dockerfile
│   └── docker-compose.yml
├── src/
│   ├── components/      # UI コンポーネント
│   ├── pages/           # ページコンポーネント
│   ├── hooks/           # カスタムフック
│   ├── store/           # Zustand ストア
│   ├── data/            # モックデータ
│   └── types/           # 型定義
├── index.html
├── vite.config.ts
└── package.json
```
