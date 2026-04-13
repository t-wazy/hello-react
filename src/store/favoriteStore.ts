import { create } from 'zustand'

// お気に入りストアの型定義
type FavoriteStore = {
  favoriteIds: number[]                    // お気に入り記事のID一覧
  addFavorite: (id: number) => void        // お気に入りに追加
  removeFavorite: (id: number) => void     // お気に入りから削除
  isFavorite: (id: number) => boolean      // お気に入り済みかどうか
}

// Zustand ストアの作成
//
// 学習ポイント: Zustand
// - create() でストアを定義する。引数のコールバックが state と action を返す
// - set() で state を更新する（Reactの setState に相当）
// - get() で現在の state を読み取る（コンポーネント外から state を参照するときに使う）
// - useXxxStore という名前でエクスポートするのが慣例
// - どのコンポーネントからでも import するだけでグローバル state を使える
export const useFavoriteStore = create<FavoriteStore>((set, get) => ({
  // 初期状態：お気に入りは空
  favoriteIds: [],

  // お気に入りに追加
  // スプレッド構文で既存のIDを保ちつつ新しいIDを末尾に追加
  addFavorite: (id) =>
    set((state) => ({ favoriteIds: [...state.favoriteIds, id] })),

  // お気に入りから削除
  // filter() で対象のIDだけを除いた新しい配列をセット
  removeFavorite: (id) =>
    set((state) => ({ favoriteIds: state.favoriteIds.filter((fid) => fid !== id) })),

  // お気に入り済みかどうかを返す
  isFavorite: (id) => get().favoriteIds.includes(id),
}))
