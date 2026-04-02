import { useState, useEffect } from 'react';
import { LayoutDashboard, Receipt, TrendingUp } from 'lucide-react';
import Sidebar from './components/Layout/Sidebar';
import Navbar from './components/Layout/Navbar';
import Dashboard from './components/Dashboard/Dashboard';
import Transactions from './components/Transactions/Transactions';
import Insights from './components/Insights/Insights';
import defaultTransactions from './data/transactions';

// Page title map
const PAGE_TITLES = {
  dashboard:    'Dashboard',
  transactions: 'Transactions',
  insights:     'Insights',
};

// Mobile bottom nav items
const NAV_ITEMS = [
  { id: 'dashboard',    label: 'Dashboard',    Icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', Icon: Receipt         },
  { id: 'insights',     label: 'Insights',     Icon: TrendingUp      },
];

function App() {
  const [activePage, setActivePage] = useState('dashboard');

  // RBAC: role state
  const [role, setRole] = useState('admin');

  // Theme: dark by default, persisted in localStorage
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('fintrack-theme');
    return saved ? saved === 'dark' : true;
  });

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      localStorage.setItem('fintrack-theme', next ? 'dark' : 'light');
      return next;
    });
  };

  // Transactions: persisted in localStorage with try/catch for corrupted data
  // One-time migration: clear old USD data so new INR defaults load
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem('fintrack-transactions');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Detect old USD data (salary was 5000 USD, now 45000 INR)
        const isOldData = Array.isArray(parsed) && parsed.some(t => t.id === 1 && t.amount === 5000);
        if (isOldData) {
          localStorage.removeItem('fintrack-transactions');
          return defaultTransactions;
        }
        return parsed;
      }
      return defaultTransactions;
    } catch {
      return defaultTransactions;
    }
  });

  // Sync transactions to localStorage on every change
  useEffect(() => {
    localStorage.setItem('fintrack-transactions', JSON.stringify(transactions));
  }, [transactions]);

  const renderPage = () => {
    if (activePage === 'transactions')
      return (
        <Transactions
          role={role}
          transactions={transactions}
          setTransactions={setTransactions}
        />
      );
    if (activePage === 'insights')
      return <Insights role={role} transactions={transactions} />;
    return <Dashboard role={role} isDark={isDark} transactions={transactions} />;
  };

  return (
    // 'dark' class on root enables all dark: Tailwind variants
    <div className={`${isDark ? 'dark' : ''} transition-colors duration-300`}>
      <div className="flex bg-[#F0FDF4] dark:bg-[#111B17] min-h-screen">

        {/* Sidebar: hidden on mobile, visible on lg+ */}
        <Sidebar activePage={activePage} onNavigate={setActivePage} />

        {/* Main: no left margin on mobile, ml-60 only on lg+ where sidebar is visible */}
        <div className="flex flex-col flex-1 min-w-0 lg:ml-60">
          <Navbar
            pageTitle={PAGE_TITLES[activePage] || 'Dashboard'}
            role={role}
            setRole={setRole}
            isDark={isDark}
            toggleTheme={toggleTheme}
          />

          {/* Extra bottom padding on mobile so content isn't hidden behind the bottom nav */}
          <main className="flex-1 px-4 sm:px-6 lg:px-8 pt-24 pb-24 lg:pb-8 overflow-auto">
            {renderPage()}
          </main>
        </div>
      </div>

      {/* ===== MOBILE BOTTOM NAVIGATION BAR =====
           Visible only on mobile (flex lg:hidden), fixed to bottom of screen */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-20 flex lg:hidden bg-white/95 dark:bg-[#111B17]/95 backdrop-blur-md border-t border-gray-200 dark:border-white/8 shadow-[0_-4px_24px_rgba(0,0,0,0.08)] dark:shadow-[0_-4px_24px_rgba(0,0,0,0.3)]"
        aria-label="Mobile navigation"
      >
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const isActive = activePage === id;
          return (
            <button
              key={id}
              onClick={() => setActivePage(id)}
              className={`flex-1 flex flex-col items-center justify-center gap-1 py-3 transition-all duration-200 ${
                isActive
                  ? 'text-emerald-500 dark:text-emerald-400'
                  : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'
              }`}
              aria-label={`Navigate to ${label}`}
              aria-current={isActive ? 'page' : undefined}
            >
              {/* Active indicator bar at top */}
              <span className={`absolute top-0 h-0.5 w-10 rounded-full transition-all duration-200 ${
                isActive ? 'bg-emerald-500 dark:bg-emerald-400' : 'bg-transparent'
              }`} />
              <Icon
                size={20}
                strokeWidth={isActive ? 2 : 1.75}
                className="transition-transform duration-200"
                style={{ transform: isActive ? 'scale(1.1)' : 'scale(1)' }}
              />
              <span className={`text-[10px] font-medium tracking-wide ${
                isActive ? 'font-semibold' : ''
              }`}>
                {label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

export default App;
