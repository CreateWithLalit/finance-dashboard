import { useState } from 'react';
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';
import { getTotalIncome, getTotalExpenses } from '../../utils/financeCalculations';
import { formatINR } from '../../utils/formatCurrency';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
} from 'recharts';

// ----- Theme constants -----
const THEME = {
    accent:      '#10B981',
    accentLight: '#34D399',
    chartColors: ['#10B981', '#34D399', '#6EE7B7', '#0D9488', '#14B8A6'],
};


const defaultBalanceTrendData = [
    { month: 'Jan', balance: 450000 },
    { month: 'Feb', balance: 485000 },
    { month: 'Mar', balance: 470000 },
    { month: 'Apr', balance: 520000 },
    { month: 'May', balance: 555000 },
    { month: 'Jun', balance: 590000 },
];

const defaultSpendingBreakdownData = [
    { name: 'Bills',         value: 8500  },
    { name: 'Food',          value: 6200  },
    { name: 'Shopping',      value: 4500  },
    { name: 'Transport',     value: 2800  },
    { name: 'Entertainment', value: 1500  },
];

// ----- SummaryCard -----
const SummaryCard = ({ label, value, badge, positive, icon: Icon }) => {
    return (
        <div
            className="bg-white dark:bg-[#1A2820] border border-gray-200 dark:border-white/5 rounded-2xl p-6 shadow-lg hover:shadow-emerald-100 dark:hover:shadow-emerald-900/20 hover:border-emerald-300 dark:hover:border-emerald-500/20 transition-all duration-300 group"
            role="article"
            aria-label={`Summary card: ${label}`}
        >
            <div className="flex items-center justify-between mb-5">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 group-hover:bg-emerald-500/15 transition-colors duration-300">
                    <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                        positive
                            ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10'
                            : 'text-red-500 dark:text-red-400 bg-red-500/10'
                    }`}
                >
                    {badge}
                </span>
            </div>
            <p className="text-2xl font-bold text-[#064E3B] dark:text-white tracking-tight mb-1">{value}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
        </div>
    );
};

// ----- BalanceTrendChart -----
const BalanceTrendChart = ({ isDark }) => {
    const data = defaultBalanceTrendData;
    const gridColor = isDark ? '#1F3329' : '#D1FAE5';

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-white dark:bg-[#0F1F18] border border-emerald-200 dark:border-emerald-500/20 rounded-xl px-4 py-2 shadow-lg">
                    <p className="text-xs text-gray-400 mb-1">{label}</p>
                    <p className="text-sm font-bold text-emerald-500 dark:text-emerald-400">
                        {formatINR(payload[0].value)}
                    </p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="bg-white dark:bg-[#1A2820] border border-gray-200 dark:border-white/5 rounded-2xl p-6 shadow-lg hover:border-emerald-300 dark:hover:border-emerald-500/20 transition-all duration-300">
            <h3 className="text-base font-semibold text-[#064E3B] dark:text-white mb-1">Balance Trend</h3>
            <p className="text-xs text-gray-400 mb-6">Last 6 months overview</p>
            <div style={{ width: '100%', minHeight: '220px' }}>
                <ResponsiveContainer width="100%" height={220}>
                <LineChart data={data} margin={{ left: 8, right: 8, top: 4, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                    <XAxis
                        dataKey="month"
                        tick={{ fill: '#6B7280', fontSize: 12 }}
                        axisLine={false}
                        tickLine={false}
                    />
                    <YAxis
                        tick={{ fill: '#6B7280', fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                        tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Line
                        type="monotone"
                        dataKey="balance"
                        stroke={THEME.accent}
                        strokeWidth={2.5}
                        dot={{ fill: THEME.accent, r: 4, strokeWidth: 0 }}
                        activeDot={{ r: 6, fill: THEME.accentLight, strokeWidth: 0 }}
                    />
                </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

// ----- SpendingBreakdownChart -----
const SpendingBreakdownChart = ({ isDark }) => {
    const data = defaultSpendingBreakdownData;
    const [activeIndex, setActiveIndex] = useState(null);
    const total   = data.reduce((s, d) => s + d.value, 0);
    const active  = activeIndex !== null ? data[activeIndex] : null;
    const percent = active ? ((active.value / total) * 100).toFixed(1) : null;

    return (
        <div className="bg-white dark:bg-[#1A2820] border border-gray-200 dark:border-white/5 rounded-2xl p-6 shadow-lg hover:border-emerald-300 dark:hover:border-emerald-500/20 transition-all duration-300 flex flex-col items-center">
            <div className="w-full mb-4">
                <h3 className="text-base font-semibold text-[#064E3B] dark:text-white mb-1">Spending Breakdown</h3>
                <p className="text-xs text-gray-400">By category this month</p>
            </div>

            {/* Square container for perfect circle — minHeight wrapper must NOT go inside here
                 because ResponsiveContainer height="100%" needs the parent's explicit height */}
            <div className="relative" style={{ width: '220px', height: '220px', flexShrink: 0 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%" cy="50%"
                            innerRadius={65} outerRadius={100}
                            paddingAngle={3}
                            dataKey="value"
                            labelLine={false}
                            onMouseEnter={(_, index) => setActiveIndex(index)}
                            onMouseLeave={() => setActiveIndex(null)}
                        >
                            {data.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={THEME.chartColors[index % THEME.chartColors.length]}
                                    opacity={activeIndex === null || activeIndex === index ? 1 : 0.4}
                                    stroke="none"
                                    style={{ cursor: 'pointer', transition: 'opacity 200ms ease' }}
                                />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>

                {/* Fixed center label */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <p style={{
                        color: active ? THEME.chartColors[activeIndex % THEME.chartColors.length] : '#9CA3AF',
                        fontSize: '11px', margin: 0, marginBottom: '4px',
                        transition: 'color 200ms ease', whiteSpace: 'nowrap',
                    }}>
                        {active ? active.name : 'Total'}
                    </p>
                    {/* Rupee amount — white in dark mode, deep green in light mode */}
                    <p style={{ color: active ? THEME.chartColors[activeIndex % THEME.chartColors.length] : (isDark ? '#ffffff' : '#064E3B'), fontSize: '18px', fontWeight: 700, margin: 0, letterSpacing: '-0.02em' }}>
                        {formatINR(active ? active.value : total)}
                    </p>
                    {percent && (
                        <p style={{ color: '#6B7280', fontSize: '11px', marginTop: '3px' }}>{percent}%</p>
                    )}
                </div>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-1.5 mt-4">
                {data.map((entry, index) => (
                    <div key={entry.name} className="flex items-center gap-1.5">
                        <span style={{
                            width: '8px', height: '8px', borderRadius: '50%',
                            backgroundColor: THEME.chartColors[index % THEME.chartColors.length],
                            display: 'inline-block', flexShrink: 0,
                        }} />
                        <span className="text-xs text-gray-500 dark:text-gray-400">{entry.name}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

// ----- Main Dashboard Component -----
const Dashboard = ({
    role         = 'admin',
    isDark       = true,
    transactions = [],
}) => {
    const totalIncome   = getTotalIncome(transactions);
    const totalExpenses = getTotalExpenses(transactions);
    const totalBalance  = totalIncome - totalExpenses;

    const summaryCards = [
        { label: 'Total Balance',  value: formatINR(totalBalance),  badge: '+2.5%', positive: true,  icon: Wallet      },
        { label: 'Total Income',   value: formatINR(totalIncome),   badge: '+4.1%', positive: true,  icon: TrendingUp  },
        { label: 'Total Expenses', value: formatINR(totalExpenses), badge: '-0.8%', positive: false, icon: TrendingDown },
    ];

    return (
        <section className="space-y-8" aria-label="Financial Dashboard">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-[#064E3B] dark:text-white tracking-tight">Overview</h2>
                <p className="text-sm text-gray-500 mt-1">Your financial summary at a glance</p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {summaryCards.map((card) => (
                    <SummaryCard key={card.label} {...card} />
                ))}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <BalanceTrendChart isDark={isDark} />
                <SpendingBreakdownChart isDark={isDark} />
            </div>
        </section>
    );
};

export default Dashboard;