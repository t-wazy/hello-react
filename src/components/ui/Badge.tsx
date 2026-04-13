// Badge コンポーネント
// カテゴリ名などを小さなタグ形式で表示する汎用UIパーツ

type BadgeProps = {
  label: string
}

const Badge = ({ label }: BadgeProps) => {
  return (
    <span className="inline-block bg-blue-100 text-blue-700 text-xs font-medium px-2.5 py-1 rounded-full">
      {label}
    </span>
  )
}

export default Badge
