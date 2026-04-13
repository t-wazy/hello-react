import { Link } from 'react-router-dom'
import type { Article } from '../../types'
import Badge from '../ui/Badge'

// ArticleCard コンポーネントの props の型定義
// 学習ポイント: 親から渡すデータの構造を型で明示する
type ArticleCardProps = {
  article: Article
}

// ArticleCard コンポーネント
// 記事1件をカード形式で表示する
// Link コンポーネントで記事詳細ページへ遷移する
//
// 学習ポイント: Link コンポーネント
// - <a href="..."> の代わりに使う React Router のコンポーネント
// - ページリロードなしに SPA 内で画面遷移できる
const ArticleCard = ({ article }: ArticleCardProps) => {
  return (
    <Link
      to={`/articles/${article.id}`}
      className="block bg-white rounded-lg border border-slate-200 overflow-hidden hover:shadow-md transition-shadow"
    >
      {/* サムネイル画像 */}
      <img
        src={article.thumbnailUrl}
        alt={article.title}
        className="w-full h-44 object-cover"
      />

      {/* カード本文 */}
      <div className="p-5">
        {/* カテゴリバッジと投稿日 */}
        <div className="flex items-center justify-between mb-3">
          <Badge label={article.category} />
          <span className="text-slate-400 text-xs">{article.publishedAt}</span>
        </div>

        {/* タイトル */}
        <h2 className="text-slate-800 font-semibold text-base leading-snug mb-2 line-clamp-2">
          {article.title}
        </h2>

        {/* 概要 */}
        <p className="text-slate-500 text-sm leading-relaxed line-clamp-3">
          {article.summary}
        </p>
      </div>
    </Link>
  )
}

export default ArticleCard
