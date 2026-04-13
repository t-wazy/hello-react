import type { Article } from '../../types'
import ArticleCard from './ArticleCard'

type ArticleListProps = {
  articles: Article[]
}

// ArticleList コンポーネント
// 記事の配列を受け取り、ArticleCard を並べて表示する
//
// 学習ポイント: リストレンダリング
// - map() で配列の各要素に対して ArticleCard を生成する
// - key props は必須。Reactが要素の変化を追跡するために使う
// - key にはデータの一意な値（ここでは article.id）を指定する
const ArticleList = ({ articles }: ArticleListProps) => {
  // 記事が0件の場合のフォールバック表示
  if (articles.length === 0) {
    return (
      <p className="text-slate-400 text-sm py-12 text-center">
        記事が見つかりませんでした
      </p>
    )
  }

  return (
    // 3カラムのグリッドレイアウト
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {articles.map((article) => (
        // key は各要素を一意に識別するために必須
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  )
}

export default ArticleList
