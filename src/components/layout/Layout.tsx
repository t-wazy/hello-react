import type { ReactNode } from 'react'
import Header from './Header'
import Footer from './Footer'

// Layout コンポーネントの props の型定義
// children = このコンポーネントの内側に入るJSX（各ページのコンテンツ）
type LayoutProps = {
  children: ReactNode
}

// Layout コンポーネント
// Header・Footer を組み合わせた共通レイアウト
// サイドバーはページごとに異なるため、各ページが自身で持つ
const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* 上部ナビゲーション */}
      <Header />

      {/* メインコンテンツエリア */}
      <div className="flex-1 max-w-6xl mx-auto w-full px-6 py-8">
        {children}
      </div>

      {/* 下部フッター */}
      <Footer />
    </div>
  )
}

export default Layout
