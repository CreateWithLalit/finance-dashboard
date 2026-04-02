import {
    getTotalIncome,
    getTotalExpenses,
    getHighestSpendingCategory,
    getMonthlyComparison,
    getSavingsRate,
} from '../../utils/financeCalculations';
import { formatINR } from '../../utils/formatCurrency';
import {
    TrendingUp,
    TrendingDown,
    Wallet,
    ShoppingBag,
    PiggyBank,
    BarChart2,
    Lightbulb,
    PieChart,
    Info,
} from 'lucide-react';

// ----- Shared card style (light + dark) -----
const CARD = 'bg-white dark:bg-[#1A2820] border border-gray-200 dark:border-white/5 rounded-2xl shadow-lg hover:border-emerald-300 dark:hover:border-emerald-500/20 transition-all duration-300';

// ===== MAIN COMPONENT =====
const Insights = ({ role = 'admin', transactions = [] }) => {

    const totalIncome   = getTotalIncome(transactions);
    const totalExpenses = getTotalExpenses(transactions);
    const netBalance    = totalIncome - totalExpenses;
    const savingsRate   = getSavingsRate(transactions);
    const highestCat    = getHighestSpendingCategory(transactions);
    const monthly       = getMonthlyComparison(transactions);
    const barWidth      = Math.min(Math.max(savingsRate, 0), 100);

    const observation =
        savingsRate > 20
            ? "Great job! You're saving more than 20% of your income this month."
            : savingsRate > 0
            ? "You're saving some income. Try to increase it above 20% next month."
            : "Your expenses exceed your income this month. Review your spending habits.";

    // ----- Empty state -----
    if (transactions.length === 0) {
        return (
            <section className="flex flex-col items-center justify-center py-32 text-center space-y-4">
                <PieChart size={48} className="text-gray-300 dark:text-gray-700" strokeWidth={1.25} />
                <p className="text-base font-medium text-gray-400">Not enough data to show insights yet</p>
                <p className="text-sm text-gray-400">Add some transactions to get started</p>
            </section>
        );
    }

    return (
        <section className="space-y-6" aria-label="Insights">

            {/* ===== PAGE HEADER ===== */}
            <div>
                <h2 className="text-2xl font-bold text-[#064E3B] dark:text-white tracking-tight">Insights</h2>
                <p className="text-sm text-gray-500 mt-1">Smart observations from your financial data</p>
            </div>

            {/* RBAC: Viewer-only info banner */}
            {role !== 'admin' && (
                <div className="bg-yellow-500/5 border border-yellow-500/10 text-yellow-600 dark:text-yellow-400 text-xs rounded-xl px-4 py-2.5 flex items-center gap-2">
                    <Info size={14} strokeWidth={2} className="shrink-0" />
                    You are in Viewer mode. Data is read-only.
                </div>
            )}

            {/* ===== SUMMARY STRIP ===== */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

                <div className={`${CARD} p-4 flex items-center gap-4`}>
                    <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500 dark:text-emerald-400">
                        <TrendingUp size={18} strokeWidth={1.75} />
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 mb-0.5">Total Income</p>
                        <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                            +{formatINR(totalIncome)}
                        </p>
                    </div>
                </div>

                <div className={`${CARD} p-4 flex items-center gap-4`}>
                    <div className="p-2 rounded-xl bg-red-500/10 text-red-500 dark:text-red-400">
                        <TrendingDown size={18} strokeWidth={1.75} />
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 mb-0.5">Total Expenses</p>
                        <p className="text-lg font-bold text-red-500 dark:text-red-400">
                            -{formatINR(totalExpenses)}
                        </p>
                    </div>
                </div>

                <div className={`${CARD} p-4 flex items-center gap-4`}>
                    <div className={`p-2 rounded-xl ${netBalance >= 0 ? 'bg-emerald-500/10 text-emerald-500 dark:text-emerald-400' : 'bg-red-500/10 text-red-500 dark:text-red-400'}`}>
                        <Wallet size={18} strokeWidth={1.75} />
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 mb-0.5">Net Balance</p>
                        <p className={`text-lg font-bold ${netBalance >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'}`}>
                            {netBalance >= 0 ? '+' : '-'}{formatINR(Math.abs(netBalance))}
                        </p>
                    </div>
                </div>
            </div>

            {/* ===== MAIN INSIGHT CARDS ===== */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

                {/* Card 1 — Highest Spending Category */}
                <div className={`${CARD} p-6 flex flex-col gap-3`}>
                    <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 w-fit">
                        <ShoppingBag size={20} strokeWidth={1.75} />
                    </div>
                    <p className="text-sm text-gray-400">Highest Spending Category</p>
                    <p className="text-2xl font-bold text-[#064E3B] dark:text-white leading-tight">
                        {highestCat.category}
                    </p>
                    <p className="text-sm text-red-500 dark:text-red-400">
                        {formatINR(highestCat.amount)} spent
                    </p>
                    <p className="text-xs text-gray-400 mt-auto pt-2 border-t border-gray-100 dark:border-white/5">
                        Top expense area this month
                    </p>
                </div>

                {/* Card 2 — Savings Rate */}
                <div className={`${CARD} p-6 flex flex-col gap-3`}>
                    <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 w-fit">
                        <PiggyBank size={20} strokeWidth={1.75} />
                    </div>
                    <p className="text-sm text-gray-400">Savings Rate</p>
                    <p className={`text-4xl font-bold leading-tight ${savingsRate >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'}`}>
                        {savingsRate}%
                    </p>
                    <p className="text-sm text-gray-400">of income saved this month</p>
                    <div className="h-2 bg-gray-100 dark:bg-white/5 rounded-full overflow-hidden mt-1">
                        <div
                            className="h-2 bg-emerald-500 rounded-full transition-all duration-500"
                            style={{ width: `${barWidth}%` }}
                        />
                    </div>
                </div>

                {/* Card 3 — Monthly Comparison */}
                <div className={`${CARD} p-6 flex flex-col gap-3`}>
                    <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 w-fit">
                        <BarChart2 size={20} strokeWidth={1.75} />
                    </div>
                    <p className="text-sm text-gray-400">Monthly Comparison</p>

                    <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-400">This Month</span>
                        <span className="text-sm font-semibold text-[#064E3B] dark:text-white">
                            {formatINR(monthly.currentMonth)}
                        </span>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-400">Last Month</span>
                        <span className="text-sm text-gray-400">
                            {formatINR(monthly.previousMonth)}
                        </span>
                    </div>

                    <div className="border-t border-gray-100 dark:border-white/5 pt-2 mt-1">
                        {monthly.percentageChange === null ? (
                            <p className="text-xs text-gray-400">No previous data available</p>
                        ) : (
                            <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${
                                monthly.percentageChange >= 0
                                    ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10'
                                    : 'text-red-500 dark:text-red-400 bg-red-500/10'
                            }`}>
                                {monthly.percentageChange >= 0
                                    ? <TrendingUp size={12} strokeWidth={2} />
                                    : <TrendingDown size={12} strokeWidth={2} />
                                }
                                {monthly.percentageChange >= 0 ? '+' : ''}
                                {monthly.percentageChange.toFixed(1)}% vs last month
                            </span>
                        )}
                    </div>
                </div>
            </div>

            {/* ===== SMART OBSERVATION ===== */}
            <div className="bg-yellow-50 dark:bg-[#1A2820] border border-yellow-200 dark:border-yellow-500/10 rounded-2xl p-5 flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-yellow-500/10 text-yellow-500 dark:text-yellow-400 shrink-0 mt-0.5">
                    <Lightbulb size={18} strokeWidth={1.75} />
                </div>
                <div>
                    <p className="text-sm font-semibold text-gray-800 dark:text-white mb-1">Smart Observation</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{observation}</p>
                </div>
            </div>

        </section>
    );
};

export default Insights;
