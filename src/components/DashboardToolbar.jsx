import { Clock3, MoreVertical, Plus, RefreshCw } from 'lucide-react'
import { useDashboardStore } from '../store/useDashboardStore'

export default function DashboardToolbar() {
  const openDrawer = useDashboardStore((state) => state.openDrawer)
  const refreshDashboard = useDashboardStore((state) => state.refreshDashboard)

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-lg font-bold text-slate-900 sm:text-xl">CNAPP Dashboard</h1>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => openDrawer()}
          className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
        >
          Add Widget
          <Plus className="size-4" />
        </button>

        <button
          type="button"
          onClick={refreshDashboard}
          aria-label="Refresh dashboard"
          className="rounded-md border border-slate-300 bg-white p-1.5 text-slate-600 shadow-sm transition hover:bg-slate-50"
        >
          <RefreshCw className="size-4" />
        </button>

        <button
          type="button"
          aria-label="More options"
          className="rounded-md border border-slate-300 bg-white p-1.5 text-slate-600 shadow-sm transition hover:bg-slate-50"
        >
          <MoreVertical className="size-4" />
        </button>

        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-md border-2 border-[#1A237E] bg-white px-3 py-1.5 text-sm font-semibold text-[#1A237E]"
        >
          <Clock3 className="size-4" />
          Last 2 days
          <span className="text-xs">▾</span>
        </button>
      </div>
    </div>
  )
}
