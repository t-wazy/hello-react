import { useFavoriteStore } from '../../store/favoriteStore'

type FavoriteButtonProps = {
  articleId: number
}

// FavoriteButton コンポーネント
// お気に入り登録・解除を行うボタン
//
// 学習ポイント: Zustand の使い方
// - useFavoriteStore() を呼ぶだけでグローバル state にアクセスできる
// - props のバケツリレーなしに、どこからでも同じ state を参照・更新できる
// - isFavorite が変わると、このコンポーネントだけが再レンダリングされる
const FavoriteButton = ({ articleId }: FavoriteButtonProps) => {
  // ストアから state と action を取り出す
  const { isFavorite, addFavorite, removeFavorite } = useFavoriteStore()

  const favorited = isFavorite(articleId)

  const handleClick = () => {
    if (favorited) {
      removeFavorite(articleId)
    } else {
      addFavorite(articleId)
    }
  }

  return (
    <button
      onClick={handleClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
        favorited
          ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
      }`}
    >
      {/* お気に入り状態でアイコンと文言を切り替え */}
      <span>{favorited ? '★' : '☆'}</span>
      <span>{favorited ? 'お気に入り済み' : 'お気に入りに追加'}</span>
    </button>
  )
}

export default FavoriteButton
