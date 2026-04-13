import { useState } from 'react'

type UsePaginationProps = {
  totalItems: number   // 全件数（フィルタリング後の件数）
  itemsPerPage: number // 1ページあたりの表示件数
}

type UsePaginationReturn = {
  currentPage: number
  totalPages: number
  setPage: (page: number) => void
  startIndex: number
  endIndex: number
}

// usePagination カスタムフック
// ページネーションに必要なロジックをまとめたカスタムフック
//
// 学習ポイント: カスタムフック
// - use〇〇 という名前の関数がカスタムフック
// - 再利用したいロジックをコンポーネントから切り出すことでコードが整理される
// - 呼び出す側（ArticleListPage）はUIに集中でき、ページ計算を気にしなくてよい
//
// ページリセットの設計について:
// - フィルター変更時は ArticleListPage 側のイベントハンドラで setPage(1) を呼ぶ
// - もし currentPage が totalPages を超えた場合は effectivePage でクランプ（補正）する
const usePagination = ({ totalItems, itemsPerPage }: UsePaginationProps): UsePaginationReturn => {
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage))

  // currentPage が totalPages を超えている場合は最終ページに補正する
  const effectivePage = Math.min(currentPage, totalPages)

  const startIndex = (effectivePage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage

  return {
    currentPage: effectivePage,
    totalPages,
    setPage: setCurrentPage,
    startIndex,
    endIndex,
  }
}

export default usePagination
