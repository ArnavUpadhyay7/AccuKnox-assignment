function polarToCartesian(cx, cy, radius, angleInDegrees) {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180
  return {
    x: cx + radius * Math.cos(angleInRadians),
    y: cy + radius * Math.sin(angleInRadians),
  }
}

function describeArc(cx, cy, radius, startAngle, endAngle) {
  const sweep = endAngle - startAngle

  if (sweep >= 359.99) {
    const mid = startAngle + 180
    const firstHalf = describeArc(cx, cy, radius, startAngle, mid)
    const secondHalf = describeArc(cx, cy, radius, mid, startAngle + 359.99)
    return `${firstHalf} ${secondHalf.replace(/^M[\d.\s-]+/, '')}`
  }

  const start = polarToCartesian(cx, cy, radius, endAngle)
  const end = polarToCartesian(cx, cy, radius, startAngle)
  const largeArcFlag = sweep <= 180 ? '0' : '1'

  return [
    'M',
    start.x,
    start.y,
    'A',
    radius,
    radius,
    0,
    largeArcFlag,
    0,
    end.x,
    end.y,
  ].join(' ')
}

export default function DonutChart({ segments, total, totalLabel = 'Total' }) {
  const size = 120
  const strokeWidth = 22
  const radius = (size - strokeWidth) / 2
  const cx = size / 2
  const cy = size / 2

  const sum = segments.reduce((acc, segment) => acc + segment.value, 0) || 1

  const arcs = segments.reduce((acc, segment) => {
    const startAngle = acc.angle
    const sweep = (segment.value / sum) * 360
    const endAngle = startAngle + Math.max(sweep, 0.5)

    return {
      angle: startAngle + sweep,
      items: [
        ...acc.items,
        {
          ...segment,
          path: describeArc(cx, cy, radius, startAngle, Math.min(endAngle, startAngle + 359.99)),
        },
      ],
    }
  }, { angle: 0, items: [] }).items

  return (
    <div className="flex items-center gap-5">
      <div className="relative shrink-0">
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          {arcs.map((arc) => (
            <path
              key={arc.label}
              d={arc.path}
              fill="none"
              stroke={arc.color}
              strokeWidth={strokeWidth}
              strokeLinecap="butt"
            />
          ))}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-lg font-bold leading-none text-slate-800">{total}</span>
          <span className="mt-0.5 text-[11px] text-slate-500">{totalLabel}</span>
        </div>
      </div>

      <ul className="flex flex-col gap-2">
        {segments.map((segment) => (
          <li key={segment.label} className="flex items-center gap-2 text-xs text-slate-600">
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
