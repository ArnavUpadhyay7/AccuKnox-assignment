# AccuKnox Frontend Assignment — CNAPP Dashboard

Dynamic CNAPP-style dashboard built with **React**, **Vite**, **Tailwind CSS**, and **Zustand**. Categories and widgets are driven from JSON; widgets can be added, removed, toggled via the Add Widget panel, and searched locally.

## Features

- JSON-driven categories & widgets (`src/data/dashboard.json`)
- Add / remove widgets per category (CSPM, CWPP, Registry Scan / Image, Ticket)
- Add Widget side panel with category tabs + checkboxes (uncheck to remove on Confirm)
- Create widget with **name** + **text** from the panel
- Cross icon on each widget to remove immediately
- Global search across all widgets
- Local state management with Zustand
- UI aligned with the assignment reference (donut charts, stacked bars, empty states)

## Prerequisites

- Node.js 18+ (recommended)
- npm

## Run locally

```bash
# install dependencies
npm install

# start development server
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

### Other scripts

```bash
npm run build    # production build
npm run preview  # preview production build
npm run lint     # lint with oxlint
```

## Project structure

```
src/
  data/dashboard.json          # source of truth for categories & widgets
  store/useDashboardStore.js   # Zustand store (add / remove / search / drawer)
  components/
    Navbar.jsx
    DashboardToolbar.jsx
    CategorySection.jsx
    WidgetCard.jsx
    AddWidgetPlaceholder.jsx
    AddWidgetDrawer.jsx
    charts/
      DonutChart.jsx
      StackedBarChart.jsx
  App.jsx
```

## How to use

1. **Search** — type in the top search bar to filter widgets by name or text.
2. **Remove** — click the **X** on a widget card.
3. **Add / manage** — click **Add Widget +** (toolbar or empty card):
   - Switch tabs (CSPM / CWPP / Image / Ticket)
   - Uncheck widgets to remove them from that category
   - Fill **Widget name** and **Widget text**, then **Confirm** to create a new widget in the active tab
4. **Refresh** — resets the dashboard to the original JSON data.
