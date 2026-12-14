export default function StackedBarChart({ segments, total, totalLabel }) {
  const sum = segments.reduce((acc, segment) => acc + segment.value, 0) || 1

  return (
    <div className="flex h-full flex-col justify-center gap-4">
      <p className="text-sm font-semibold text-slate-800">
        {total}{' '}
        <span className="font-medium text-slate-500">{totalLabel}</span>
      </p>

      <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-100">
        {segments.map((segment) => (
          <div
            key={segment.label}
            className="h-full"
            style={{
              width: `${(segment.value / sum) * 100}%`,
              backgroundColor: segment.color,
            }}
            title={`${segment.label}: ${segment.value}`}
          />
        ))}
      </div>

      <ul className="flex flex-wrap gap-x-4 gap-y-2">
        {segments.map((segment) => (
          <li key={segment.label} className="flex items-center gap-1.5 text-xs text-slate-600">
            <span
              className="size-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: segment.color }}
            />
            <span>
              {segment.label} ({segment.value})
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
