// Sidebar コンポーネント
// カテゴリ一覧とお気に入りフィルターを表示する
//
// 学習ポイント: props のバケツリレー
// - selectedCategory・showFavoritesOnly は ArticleListPage で管理している state
// - Sidebar はそれを props として受け取り、表示と通知だけを担当する

// カテゴリの一覧（モックデータと対応）
const CATEGORIES = ['React', 'Hooks', 'Router', 'Zustand', 'TypeScript']

type SidebarProps = {
  selectedCategory: string | null
  onSelectCategory: (category: string | null) => void
  showFavoritesOnly: boolean
  onToggleFavorites: () => void
}

const Sidebar = ({
  selectedCategory,
  onSelectCategory,
  showFavoritesOnly,
  onToggleFavorites,
}: SidebarProps) => {
  return (
    <aside className="w-52 shrink-0 space-y-4">
      {/* お気に入りフィルター */}
      <div className="bg-white rounded-lg border border-slate-200 p-4">
        <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
          絞り込み
        </h2>
        <button
          onClick={onToggleFavorites}
          className={`w-full text-left text-sm px-3 py-2 rounded-md transition-colors ${
            showFavoritesOnly
              ? 'bg-yellow-50 text-yellow-700 font-medium'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          ★ お気に入りのみ
        </button>
      </div>

      {/* カテゴリフィルター */}
      <div className="bg-white rounded-lg border border-slate-200 p-4">
        <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
          カテゴリ
        </h2>
        <ul className="space-y-1">
          <li>
            <button
              onClick={() => onSelectCategory(null)}
              className={`w-full text-left text-sm px-3 py-2 rounded-md transition-colors ${
                selectedCategory === null
                  ? 'bg-blue-50 text-blue-700 font-medium'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              すべて
            </button>
          </li>
          {CATEGORIES.map((category) => (
            <li key={category}>
              <button
                onClick={() => onSelectCategory(category)}
                className={`w-full text-left text-sm px-3 py-2 rounded-md transition-colors ${
                  selectedCategory === category
                    ? 'bg-blue-50 text-blue-700 font-medium'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {category}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}

export default Sidebar
