import { create } from 'zustand'
import dashboardData from '../data/dashboard.json'

function buildInitialState() {
  const data = structuredClone(dashboardData)
  const catalog = {}
  const activeIds = {}

  data.categories.forEach((category) => {
    catalog[category.id] = category.widgets
    activeIds[category.id] = category.widgets.map((widget) => widget.id)
  })

  return {
    categoriesMeta: data.categories.map(({ id, name, tabLabel }) => ({
      id,
      name,
      tabLabel,
    })),
    catalog,
    activeIds,
  }
}

const initial = buildInitialState()

export const useDashboardStore = create((set, get) => ({
  categoriesMeta: initial.categoriesMeta,
  catalog: initial.catalog,
  activeIds: initial.activeIds,
  searchQuery: '',
  isDrawerOpen: false,
  activeTabId: 'cspm',
  draftSelections: {},
  newWidgetName: '',
  newWidgetText: '',

  setSearchQuery: (searchQuery) => set({ searchQuery }),

  openDrawer: (tabId) => {
    const { categoriesMeta, activeIds } = get()

    set({
      isDrawerOpen: true,
      activeTabId: tabId || categoriesMeta[0]?.id || 'cspm',
      draftSelections: structuredClone(activeIds),
      newWidgetName: '',
      newWidgetText: '',
    })
  },

  closeDrawer: () =>
    set({
      isDrawerOpen: false,
      newWidgetName: '',
      newWidgetText: '',
    }),

  setActiveTabId: (activeTabId) => set({ activeTabId }),

  setNewWidgetName: (newWidgetName) => set({ newWidgetName }),

  setNewWidgetText: (newWidgetText) => set({ newWidgetText }),

  toggleDraftWidget: (categoryId, widgetId) => {
    const current = get().draftSelections[categoryId] || []
    const next = current.includes(widgetId)
      ? current.filter((id) => id !== widgetId)
      : [...current, widgetId]

    set({
      draftSelections: {
        ...get().draftSelections,
        [categoryId]: next,
      },
    })
  },

  removeWidget: (categoryId, widgetId) => {
    const activeIds = { ...get().activeIds }
    activeIds[categoryId] = (activeIds[categoryId] || []).filter((id) => id !== widgetId)
    set({ activeIds })
  },

  confirmDrawer: () => {
    const {
      catalog,
      draftSelections,
      activeTabId,
      newWidgetName,
      newWidgetText,
    } = get()

    let nextCatalog = catalog
    let nextDraft = { ...draftSelections }

    const trimmedName = newWidgetName.trim()
    const trimmedText = newWidgetText.trim()

    if (trimmedName) {
      const newWidget = {
        id: `widget-${crypto.randomUUID()}`,
        name: trimmedName,
        text: trimmedText || 'Random text for this widget.',
        type: 'text',
      }

      nextCatalog = {
        ...catalog,
        [activeTabId]: [...(catalog[activeTabId] || []), newWidget],
      }

      nextDraft = {
        ...nextDraft,
        [activeTabId]: [...(nextDraft[activeTabId] || []), newWidget.id],
      }
    }

    set({
      catalog: nextCatalog,
      activeIds: nextDraft,
      isDrawerOpen: false,
      newWidgetName: '',
      newWidgetText: '',
    })
  },

  refreshDashboard: () => {
    const next = buildInitialState()
    set({
      categoriesMeta: next.categoriesMeta,
      catalog: next.catalog,
      activeIds: next.activeIds,
      searchQuery: '',
    })
  },
}))
