# FinTrack — Personal Finance Dashboard

A modern, responsive personal finance dashboard built with **React**, **Vite**, and **Tailwind CSS v4**. Track income, expenses, and gain smart insights — all with a premium dark/light UI.

> Built as an internship assessment for **Zorvyn FinTech Pvt. Ltd.**

---

## ✨ Features

### Core
- **Dashboard Overview** — Summary cards (Total Balance, Income, Expenses) with dynamic computation from transaction data
- **Balance Trend Chart** — 6-month line chart (Recharts) showing balance over time
- **Spending Breakdown** — Interactive donut chart with hover tooltips and category legend
- **Transactions Table** — Full transaction list with Date, Description, Category, Type, and Amount columns
- **Add Transaction Modal** — Form with validation (Description, Amount, Type, Category, Date)
- **Insights Section** — Highest spending category, savings rate with progress bar, monthly comparison, smart observations
- **Role-Based UI (RBAC)** — Admin/Viewer toggle in navbar. Viewer sees read-only mode; Admin can add transactions
- **Search & Filters** — Real-time search by description, filter by type (Income/Expense), filter by category
- **CSV Export** — Download filtered transactions as a `.csv` file

### Enhancements
- **Dark/Light Mode** — Toggle with smooth transitions, persisted in `localStorage`
- **Data Persistence** — All transaction data saved to `localStorage` with graceful fallback for corrupted data
- **INR Currency** — Proper Indian number formatting (₹45,000) using `Intl.NumberFormat('en-IN')`
- **Mobile Responsive** — Bottom navigation bar on mobile, sidebar on desktop (`hidden lg:flex`), responsive grids
- **Animations** — Hover effects, card transitions, chart animations, backdrop blur on modals
- **Empty States** — Graceful handling when no data is available (Insights page)

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| React 19 | UI framework |
| Vite 8 | Build tool & dev server |
| Tailwind CSS v4 | Utility-first styling |
| Recharts | Charts (LineChart, PieChart) |
| Lucide React | Icon library |
| localStorage | Client-side data persistence |

---

## 📁 Project Structure

```
src/
├── App.jsx                          # Root — state management, routing, layout
├── main.jsx                         # Entry point
├── index.css                        # Tailwind imports
├── data/
│   └── transactions.js              # Default transaction dataset (INR)
├── utils/
│   ├── financeCalculations.js       # getTotalIncome, getTotalExpenses, getSavingsRate, etc.
│   └── formatCurrency.js            # formatINR() — shared currency formatter
└── components/
    ├── Layout/
    │   ├── Sidebar.jsx              # Desktop sidebar navigation
    │   └── Navbar.jsx               # Top navbar with RBAC toggle & theme switch
    ├── Dashboard/
    │   └── Dashboard.jsx            # Summary cards + Balance Trend + Spending Breakdown charts
    ├── Transactions/
    │   └── Transactions.jsx         # Transaction table, filters, search, Add modal, CSV export
    └── Insights/
        └── Insights.jsx             # Financial insights cards + smart observations
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/finance-dashboard.git
cd finance-dashboard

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

## 🎨 Design Decisions

- **Dark-first design** — Uses a deep emerald color palette (`#111B17`, `#1A2820`) with `#10B981` as the accent color
- **State lifted to App.jsx** — Transactions state lives in `App.jsx` and is passed as props to Dashboard, Transactions, and Insights. This avoids prop-drilling complexity while keeping the app simple enough to not need Context/Redux
- **localStorage with try/catch** — Gracefully handles corrupted data by falling back to defaults
- **formatINR utility** — Centralized currency formatting using `Intl.NumberFormat` ensures consistent ₹ display across all pages
- **Mobile-first responsive** — Bottom navigation on mobile (`flex lg:hidden`), sidebar on desktop (`hidden lg:flex`)

---

## 📄 License

This project was built for evaluation purposes as part of the Zorvyn FinTech internship assessment.
