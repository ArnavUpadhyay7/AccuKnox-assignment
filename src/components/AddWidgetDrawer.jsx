import { useEffect } from 'react'
import { X } from 'lucide-react'
import { useDashboardStore } from '../store/useDashboardStore'

export default function AddWidgetDrawer() {
  const isDrawerOpen = useDashboardStore((state) => state.isDrawerOpen)
  const categoriesMeta = useDashboardStore((state) => state.categoriesMeta)
  const catalog = useDashboardStore((state) => state.catalog)
  const activeTabId = useDashboardStore((state) => state.activeTabId)
  const draftSelections = useDashboardStore((state) => state.draftSelections)
  const newWidgetName = useDashboardStore((state) => state.newWidgetName)
  const newWidgetText = useDashboardStore((state) => state.newWidgetText)
  const setActiveTabId = useDashboardStore((state) => state.setActiveTabId)
  const toggleDraftWidget = useDashboardStore((state) => state.toggleDraftWidget)
  const setNewWidgetName = useDashboardStore((state) => state.setNewWidgetName)
  const setNewWidgetText = useDashboardStore((state) => state.setNewWidgetText)
  const closeDrawer = useDashboardStore((state) => state.closeDrawer)
  const confirmDrawer = useDashboardStore((state) => state.confirmDrawer)

  const activeMeta = categoriesMeta.find((category) => category.id === activeTabId)
  const tabWidgets = catalog[activeTabId] || []
  const selectedIds = draftSelections[activeTabId] || []

  useEffect(() => {
    if (!isDrawerOpen) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeDrawer()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isDrawerOpen, closeDrawer])

  if (!isDrawerOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        aria-label="Close overlay"
        className="absolute inset-0 bg-slate-900/35"
        onClick={closeDrawer}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-widget-title"
        className="relative flex h-full w-full max-w-md flex-col bg-white shadow-2xl sm:max-w-lg"
      >
        <div className="flex items-center justify-between bg-[#0B1F66] px-5 py-4 text-white">
          <h2 id="add-widget-title" className="text-base font-semibold">
            Add Widget
          </h2>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close add widget panel"
            className="rounded p-1 hover:bg-white/10"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-5 pt-5 pb-4">
          <p className="mb-4 text-sm text-slate-700">
            Personalise your dashboard by adding the following widget
          </p>

          <div className="mb-4 flex gap-5 border-b border-slate-200">
            {categoriesMeta.map((category) => {
              const isActive = category.id === activeTabId
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveTabId(category.id)}
                  className={`pb-2 text-sm font-semibold transition ${
                    isActive
                      ? 'border-b-2 border-[#0B1F66] text-[#0B1F66]'
                      : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  {category.tabLabel}
                </button>
              )
            })}
          </div>

          <div className="mb-6 space-y-3">
            {tabWidgets.length ? (
              tabWidgets.map((widget) => {
                const checked = selectedIds.includes(widget.id)
                return (
                  <label
                    key={widget.id}
                    className="flex cursor-pointer items-center gap-3 rounded-md border border-slate-200 px-3 py-3 transition hover:bg-slate-50"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleDraftWidget(activeTabId, widget.id)}
                      className="size-4 accent-[#0B1F66]"
                    />
                    <span className="text-sm font-medium text-slate-700">{widget.name}</span>
                  </label>
                )
              })
            ) : (
              <p className="rounded-md border border-dashed border-slate-200 px-3 py-6 text-center text-sm text-slate-400">
                No widgets in this category yet. Create one below.
              </p>
            )}
          </div>

          <div className="mt-auto space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
            <h3 className="text-sm font-semibold text-slate-800">Create new widget</h3>
            <div>
              <label htmlFor="widget-name" className="mb-1 block text-xs font-medium text-slate-500">
                Widget name
              </label>
              <input
                id="widget-name"
                type="text"
                value={newWidgetName}
                onChange={(event) => setNewWidgetName(event.target.value)}
                placeholder="Enter widget name"
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#0B1F66] focus:ring-1 focus:ring-[#0B1F66]"
              />
            </div>
            <div>
              <label htmlFor="widget-text" className="mb-1 block text-xs font-medium text-slate-500">
                Widget text
              </label>
              <textarea
                id="widget-text"
                rows={3}
                value={newWidgetText}
                onChange={(event) => setNewWidgetText(event.target.value)}
                placeholder="Enter widget text"
                className="w-full resize-none rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#0B1F66] focus:ring-1 focus:ring-[#0B1F66]"
              />
            </div>
            <p className="text-xs text-slate-400">
              New widgets are added to the selected tab ({activeMeta?.tabLabel}) on Confirm.
            </p>
          </div>
        </div>

        <div className="flex justify-end gap-3 border-t border-slate-200 px-5 py-4">
          <button
            type="button"
            onClick={closeDrawer}
            className="rounded-md border border-[#0B1F66] px-5 py-2 text-sm font-semibold text-[#0B1F66] transition hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={confirmDrawer}
            className="rounded-md bg-[#0B1F66] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#09184f]"
          >
            Confirm
          </button>
        </div>
      </aside>
    </div>
  )
}
