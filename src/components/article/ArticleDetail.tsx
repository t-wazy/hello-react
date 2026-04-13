import { Link } from 'react-router-dom'
import type { Article } from '../../types'
import Badge from '../ui/Badge'
import FavoriteButton from '../favorite/FavoriteButton'

type ArticleDetailProps = {
  article: Article
}

// ArticleDetail コンポーネント
// 記事1件の全内容を表示する
const ArticleDetail = ({ article }: ArticleDetailProps) => {
  return (
    <div className="max-w-2xl">
      {/* 一覧に戻るナビゲーション */}
      <Link
        to="/"
        className="inline-flex items-center text-slate-500 hover:text-blue-700 text-sm mb-6 transition-colors"
      >
        ← 一覧に戻る
      </Link>

      {/* サムネイル画像 */}
      <img
        src={article.thumbnailUrl}
        alt={article.title}
        className="w-full h-64 object-cover rounded-lg mb-6"
      />

      {/* カテゴリと投稿日 */}
      <div className="flex items-center gap-3 mb-3">
        <Badge label={article.category} />
        <span className="text-slate-400 text-sm">{article.publishedAt}</span>
      </div>

      {/* タイトル */}
      <h1 className="text-2xl font-semibold text-slate-800 leading-snug mb-2">
        {article.title}
      </h1>

      {/* 著者 + お気に入りボタン */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-slate-500 text-sm">by {article.author}</p>
        <FavoriteButton articleId={article.id} />
      </div>

      {/* 本文（改行を <br> に変換して表示） */}
      <div className="text-slate-700 leading-relaxed space-y-4">
        {article.content.split('\n\n').map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      {/* タグ一覧 */}
      <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-slate-200">
        {article.tags.map((tag) => (
          <span
            key={tag}
            className="bg-slate-100 text-slate-600 text-xs px-3 py-1 rounded-full"
          >
            #{tag}
          </span>
        ))}
      </div>
    </div>
  )
}

export default ArticleDetail
