import SearchBox from '../ui/SearchBox'

// Header コンポーネント
// アプリ上部に固定表示される共通ナビゲーションエリア
const Header = () => {
  return (
    <header className="bg-slate-800 text-white px-6 py-4 flex items-center justify-between">
      {/* ロゴ */}
      <div className="text-xl font-semibold tracking-wide text-white">
        React Blog
      </div>

      {/* 検索ボックス */}
      <SearchBox />
    </header>
  )
}

export default Header
