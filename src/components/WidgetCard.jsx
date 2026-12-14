import { BarChart3, X } from 'lucide-react'
import DonutChart from './charts/DonutChart'
import StackedBarChart from './charts/StackedBarChart'

export default function WidgetCard({ widget, onRemove }) {
  return (
    <article className="relative flex min-h-[200px] flex-col rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-start justify-between gap-2">
        <h3 className="text-sm font-bold text-slate-800">{widget.name}</h3>
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${widget.name}`}
          className="rounded p-0.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
        >
          <X className="size-4" />
        </button>
      </div>

      <div className="flex flex-1 items-center">
        {widget.type === 'donut' && widget.data && (
          <DonutChart
            segments={widget.data.segments}
            total={widget.data.total}
            totalLabel={widget.data.totalLabel}
          />
        )}

        {widget.type === 'stacked-bar' && widget.data && (
          <StackedBarChart
            segments={widget.data.segments}
            total={widget.data.total}
            totalLabel={widget.data.totalLabel}
          />
        )}

        {widget.type === 'empty' && (
          <div className="flex w-full flex-col items-center justify-center gap-2 py-6 text-slate-400">
            <BarChart3 className="size-10 stroke-[1.25]" />
            <p className="text-sm">{widget.text || 'No Graph data available!'}</p>
          </div>
        )}

        {widget.type === 'text' && (
          <p className="text-sm leading-relaxed text-slate-600">{widget.text}</p>
        )}
      </div>
    </article>
  )
}
