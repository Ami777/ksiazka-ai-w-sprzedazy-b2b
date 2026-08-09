export default function StatElement({
  value,
  label,
  accentColor = "#ad5189",
}: {
  value: string
  label: string
  accentColor?: string
}) {
  return (
    <div className="text-center">
      <div className="text-3xl font-bold mb-1" style={{ color: accentColor }}>
        {value}
      </div>
      <div className="text-sm text-gray-600">{label}</div>
    </div>
  )
}

