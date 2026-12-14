import { Plus } from 'lucide-react'

export default function AddWidgetPlaceholder({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex min-h-[200px] w-full items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
    >
      <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-500">
        <Plus className="size-4" />
        Add Widget
      </span>
    </button>
  )
}
