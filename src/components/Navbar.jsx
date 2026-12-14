import { Bell, ChevronDown, Search } from 'lucide-react'
import { useDashboardStore } from '../store/useDashboardStore'

export default function Navbar() {
  const searchQuery = useDashboardStore((state) => state.searchQuery)
  const setSearchQuery = useDashboardStore((state) => state.setSearchQuery)

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-14 max-w-[1400px] items-center gap-4 px-4 sm:px-6">
        <nav className="shrink-0 text-sm text-slate-400">
          <span>Home</span>
          <span className="mx-1.5">&gt;</span>
          <span className="font-semibold text-[#1A237E]">Dashboard V2</span>
        </nav>

        <div className="relative mx-auto w-full max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search anything..."
            aria-label="Search widgets"
            className="w-full rounded-md border border-slate-200 bg-[#EEF3F8] py-2 pr-3 pl-9 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-[#1A237E]/focus:ring-1 focus:ring-[#1A237E]"
          />
        </div>

        <div className="hidden items-center gap-3 sm:flex">
          <button
            type="button"
            className="flex items-center gap-1 rounded-md px-2 py-1 text-sm text-slate-500 hover:bg-slate-50"
          >
            <span>Account</span>
            <ChevronDown className="size-4" />
          </button>
          <button
            type="button"
            aria-label="Notifications"
            className="rounded-md p-1.5 text-slate-500 hover:bg-slate-50"
          >
            <Bell className="size-4" />
          </button>
          <div className="flex size-8 items-center justify-center rounded-full bg-[#1A237E] text-xs font-semibold text-white">
            AK
          </div>
        </div>
      </div>
    </header>
  )
}
