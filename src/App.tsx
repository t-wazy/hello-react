import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import ArticleListPage from './pages/ArticleListPage'
import ArticleDetailPage from './pages/ArticleDetailPage'

// App コンポーネント
// BrowserRouter でアプリ全体を包み、URLに応じて表示するページを切り替える
//
// 学習ポイント: React Router の基本設定
// - BrowserRouter: ブラウザのURL履歴（History API）を使ったルーティングを有効にする
// - Routes: 複数の Route をまとめるコンテナ
// - Route: path（URL）と element（表示するコンポーネント）を対応づける
// - :id の部分は「URLパラメータ」で、実際の値は ArticleDetailPage 内で useParams で取得する
const App = () => {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<ArticleListPage />} />
          <Route path="/articles/:id" element={<ArticleDetailPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App
