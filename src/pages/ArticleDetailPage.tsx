import { useParams } from 'react-router-dom'
import { articles } from '../data/articles'
import ArticleDetail from '../components/article/ArticleDetail'

// ArticleDetailPage コンポーネント
// URLパラメータ（:id）から記事を特定して詳細表示する
//
// 学習ポイント: useParams
// - React RouterのuseParamsフックでURLの動的な部分を取得できる
// - /articles/3 にアクセスすると id = "3"（文字列）が取得できる
// - データのIDは数値なので Number() で変換して比較する
const ArticleDetailPage = () => {
  // URLパラメータから id を取得（文字列で返ってくる）
  const { id } = useParams<{ id: string }>()

  // id に一致する記事をモックデータから探す
  const article = articles.find((a) => a.id === Number(id))

  // 記事が見つからない場合のフォールバック表示
  if (!article) {
    return (
      <p className="text-slate-400 text-sm py-12 text-center">
        記事が見つかりませんでした
      </p>
    )
  }

  return <ArticleDetail article={article} />
}

export default ArticleDetailPage
