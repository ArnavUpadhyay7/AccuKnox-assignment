import { useMemo } from 'react'
import AddWidgetDrawer from './components/AddWidgetDrawer'
import CategorySection from './components/CategorySection'
import DashboardToolbar from './components/DashboardToolbar'
import Navbar from './components/Navbar'
import { useDashboardStore } from './store/useDashboardStore'

function filterWidgets(widgets, searchQuery) {
  const query = searchQuery.trim().toLowerCase()
  if (!query) return widgets

  return widgets.filter(
    (widget) =>
      widget.name.toLowerCase().includes(query) ||
      widget.text?.toLowerCase().includes(query),
  )
}

export default function App() {
  const categoriesMeta = useDashboardStore((state) => state.categoriesMeta)
  const catalog = useDashboardStore((state) => state.catalog)
  const activeIds = useDashboardStore((state) => state.activeIds)
  const searchQuery = useDashboardStore((state) => state.searchQuery)

  const categories = useMemo(
    () =>
      categoriesMeta.map((meta) => ({
        ...meta,
        widgets: (catalog[meta.id] || []).filter((widget) =>
          (activeIds[meta.id] || []).includes(widget.id),
        ),
      })),
    [categoriesMeta, catalog, activeIds],
  )

  const visibleCategories = categories
    .map((category) => ({
      ...category,
      widgets: filterWidgets(category.widgets, searchQuery),
    }))
    .filter((category) => {
      if (searchQuery.trim()) {
        return category.widgets.length > 0
      }
      return category.id !== 'ticket' || category.widgets.length > 0
    })

  const hasSearchResults = visibleCategories.some((category) => category.widgets.length > 0)

  return (
    <div className="min-h-screen bg-[#F0F5FA] text-slate-900">
      <Navbar />

      <main className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6">
        <DashboardToolbar />

        {searchQuery.trim() && !hasSearchResults ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <p className="text-sm font-medium text-slate-600">
              No widgets found for &ldquo;{searchQuery.trim()}&rdquo;
            </p>
          </div>
        ) : (
          visibleCategories.map((category) => (
            <CategorySection
              key={category.id}
              category={category}
              widgets={category.widgets}
            />
          ))
        )}
      </main>

      <AddWidgetDrawer />
    </div>
  )
}
