import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { articles } from '../data/articles'
import { useFavoriteStore } from '../store/favoriteStore'
import usePagination from '../hooks/usePagination'
import ArticleList from '../components/article/ArticleList'
import Sidebar from '../components/layout/Sidebar'
import Pagination from '../components/ui/Pagination'

// 1ページあたりの表示件数
const ARTICLES_PER_PAGE = 6

const ArticleListPage = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false)

  const [searchParams] = useSearchParams()
  const searchQuery = searchParams.get('q') ?? ''

  const { favoriteIds, isFavorite } = useFavoriteStore()

  // ① お気に入りフィルタリング
  const favoritesFiltered = showFavoritesOnly
    ? articles.filter((a) => isFavorite(a.id))
    : articles

  // ② カテゴリフィルタリング
  const categoryFiltered = selectedCategory
    ? favoritesFiltered.filter((a) => a.category === selectedCategory)
    : favoritesFiltered

  // ③ 検索フィルタリング
  const displayArticles = searchQuery
    ? categoryFiltered.filter(
        (a) =>
          a.title.includes(searchQuery) ||
          a.content.includes(searchQuery) ||
          a.tags.some((tag) => tag.includes(searchQuery))
      )
    : categoryFiltered

  // ④ ページネーション
  // 学習ポイント: カスタムフックの呼び出し
  // - usePagination にフィルタリング後の件数を渡すとページ情報が返ってくる
  // - フィルター・検索変更時は各ハンドラで setPage(1) を呼びページをリセットする
  const pagination = usePagination({
    totalItems: displayArticles.length,
    itemsPerPage: ARTICLES_PER_PAGE,
  })

  // 現在ページの記事だけを切り出す
  const pagedArticles = displayArticles.slice(pagination.startIndex, pagination.endIndex)

  // フィルター変更ハンドラ（変更時にページを1にリセット）
  const handleSelectCategory = (category: string | null) => {
    setSelectedCategory(category)
    pagination.setPage(1)
  }

  const handleToggleFavorites = () => {
    setShowFavoritesOnly((prev) => !prev)
    pagination.setPage(1)
  }

  return (
    <div className="flex gap-6">
      <Sidebar
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
        showFavoritesOnly={showFavoritesOnly}
        onToggleFavorites={handleToggleFavorites}
      />

      <div className="flex-1 min-w-0">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-slate-800">記事一覧</h1>
          <p className="text-slate-500 text-sm mt-1">
            {displayArticles.length}件の記事
            {showFavoritesOnly && (
              <span className="ml-2 text-yellow-600">/ ★ お気に入り（{favoriteIds.length}件）</span>
            )}
            {selectedCategory && (
              <span className="ml-2 text-blue-600">/ {selectedCategory}</span>
            )}
            {searchQuery && (
              <span className="ml-2 text-slate-400">「{searchQuery}」で検索中</span>
            )}
          </p>
        </div>

        <ArticleList articles={pagedArticles} />

        <Pagination
          currentPage={pagination.currentPage}
          totalPages={pagination.totalPages}
          onPageChange={pagination.setPage}
        />
      </div>
    </div>
  )
}

export default ArticleListPage
