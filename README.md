# FactWise — People Dashboard

A robust, scalable employee management dashboard built with **React** and **AG Grid** (client-side rendering), designed to handle large datasets efficiently with a clean, professional UI.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![AG Grid](https://img.shields.io/badge/AG_Grid-Community-1976D2)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)

---

## ✨ Features

### AG Grid (Core)
- **Sortable Columns** — Click any header to sort ascending/descending
- **Column Filters** — Per-column text, number, set, and date filters
- **Quick Search** — Global search across all fields from the header
- **Pagination** — Configurable page sizes (5 / 10 / 20)
- **Column Resizing** — Drag column borders to resize
- **CSV Export** — One-click export of visible data
- **Custom Cell Renderers** — 5 custom renderers for rich data visualization:
  - Employee name with avatar initials & email
  - Color-coded department badges
  - Performance rating bars
  - Skill tag pills
  - Active/Inactive status indicators

### Dashboard
- **KPI Summary Cards** — Total employees, active count, average salary, performance, and projects
- **Department Overview** — Sidebar with visual breakdown bar and click-to-filter
- **Employee Detail Modal** — Click any row for a comprehensive employee profile
- **Responsive Layout** — Works across desktop and tablet screens

### Design & UX
- **Modern UI** — Inter font, custom color system, glassmorphism header
- **Micro-animations** — Fade-in cards, hover effects, smooth transitions
- **Component-based Architecture** — Clean separation of concerns

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Installation

```bash
# Clone the repository
git clone https://github.com/<your-username>/factwise_assignment.git
cd factwise_assignment

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be running at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.jsx                  # Top navigation bar with search
│   ├── StatsCards.jsx              # KPI summary cards
│   ├── DepartmentBreakdown.jsx     # Department sidebar with filter
│   ├── EmployeeGrid.jsx           # Main AG Grid table
│   ├── EmployeeDetailModal.jsx    # Row-click detail modal
│   └── renderers/
│       ├── index.js               # Barrel exports
│       ├── EmployeeNameRenderer.jsx
│       ├── DepartmentRenderer.jsx
│       ├── StatusRenderer.jsx
│       ├── PerformanceRenderer.jsx
│       └── SkillsRenderer.jsx
├── data/
│   └── employees.json             # Sample dataset (20 employees)
├── utils/
│   └── helpers.js                 # Formatting & utility functions
├── App.jsx                        # Root component
├── main.jsx                       # Entry point
└── index.css                      # Global styles & AG Grid overrides
```

---

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 19** | UI Framework |
| **AG Grid Community** | High-performance data grid |
| **Tailwind CSS v4** | Utility-first styling |
| **Vite 6** | Build tool & dev server |

---

## 📊 Dataset

The dashboard uses a sample dataset of **20 employees** spanning 5 departments (Engineering, Marketing, Sales, HR, Finance) across 7 locations. The dataset includes fields like salary, performance rating, skills, hire date, and manager hierarchy.

---

## 📝 License

This project was created as part of a FactWise frontend assignment.
