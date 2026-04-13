// アプリ全体で使う共通の型定義

// 記事の型
export type Article = {
  id: number
  title: string
  summary: string      // 一覧表示用の概要（100文字程度）
  content: string      // 詳細ページ用の本文
  category: string     // カテゴリ名（1記事につき1つ）
  tags: string[]       // タグ一覧（1記事に複数付与可能）
  author: string       // 著者名
  publishedAt: string  // 投稿日（例: "2026-03-15"）
  thumbnailUrl: string // サムネイル画像URL
}
