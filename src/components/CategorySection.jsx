import { useDashboardStore } from '../store/useDashboardStore'
import AddWidgetPlaceholder from './AddWidgetPlaceholder'
import WidgetCard from './WidgetCard'

export default function CategorySection({ category, widgets }) {
  const openDrawer = useDashboardStore((state) => state.openDrawer)
  const removeWidget = useDashboardStore((state) => state.removeWidget)

  if (widgets.length === 0 && category.id === 'ticket') {
    return null
  }

  return (
    <section className="mb-7">
      <h2 className="mb-3 text-sm font-bold text-slate-800">{category.name}</h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {widgets.map((widget) => (
          <WidgetCard
            key={widget.id}
            widget={widget}
            onRemove={() => removeWidget(category.id, widget.id)}
          />
        ))}

        <AddWidgetPlaceholder onClick={() => openDrawer(category.id)} />
      </div>
    </section>
  )
}
