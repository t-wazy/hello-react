import { useState, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'

// SearchBox コンポーネント
// 検索キーワードをURLパラメータ（?q=）に反映する
//
// 学習ポイント: IME（日本語入力）対応
// - 日本語のような変換が必要な言語はIMEで「変換中」状態（コンポジション）が発生する
// - Reactの onChange はコンポジション中にも発火するため、変換確定前に検索が走ってしまう
// - onCompositionStart / onCompositionEnd でコンポジション中かどうかを追跡し、
//   確定後（onCompositionEnd）にだけURLを更新することで正しく動作する
// - inputの表示用ローカルstate（inputValue）とURL反映を分離するのがポイント
const SearchBox = () => {
  const [searchParams, setSearchParams] = useSearchParams()

  // 入力欄に表示するローカルの値（IME変換中の文字もここに入る）
  const [inputValue, setInputValue] = useState(searchParams.get('q') ?? '')

  // IMEコンポジション中かどうかを追跡するフラグ（useRef = 再レンダリングを起こさない変数）
  const isComposing = useRef(false)

  // URLパラメータを更新する共通処理
  const updateSearchParams = (value: string) => {
    if (value) {
      setSearchParams({ q: value })
    } else {
      setSearchParams({})
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    // ローカルstateは常に更新（入力欄にリアルタイム表示）
    setInputValue(value)
    // コンポジション中でなければURLも即時更新（英数字入力はここで反映）
    if (!isComposing.current) {
      updateSearchParams(value)
    }
  }

  const handleCompositionStart = () => {
    // IME変換開始：コンポジション中フラグを立てる
    isComposing.current = true
  }

  const handleCompositionEnd = (e: React.CompositionEvent<HTMLInputElement>) => {
    // IME変換確定：フラグを下ろしてURLを更新する
    isComposing.current = false
    updateSearchParams(e.currentTarget.value)
  }

  return (
    <input
      type="text"
      value={inputValue}
      onChange={handleChange}
      onCompositionStart={handleCompositionStart}
      onCompositionEnd={handleCompositionEnd}
      placeholder="記事を検索..."
      className="bg-slate-700 text-white placeholder-slate-400 text-sm px-4 py-2 rounded-md w-64 focus:outline-none focus:ring-2 focus:ring-blue-400"
    />
  )
}

export default SearchBox
