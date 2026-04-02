import { useState, useRef, useEffect } from 'react';
import {
    Search,
    Plus,
    ArrowUpRight,
    ArrowDownLeft,
    Receipt,
    ChevronDown,
    X,
    Download,
} from 'lucide-react';
import { formatINR } from '../../utils/formatCurrency';



// ----- Category badge color map -----
const CATEGORY_COLORS = {
    Income: { bg: 'bg-emerald-500/10', text: 'text-emerald-600 dark:text-emerald-400' },
    Entertainment: { bg: 'bg-purple-500/10', text: 'text-purple-600 dark:text-purple-400' },
    Food: { bg: 'bg-amber-500/10', text: 'text-amber-600 dark:text-amber-400' },
    Transport: { bg: 'bg-blue-500/10', text: 'text-blue-600 dark:text-blue-400' },
    Bills: { bg: 'bg-orange-500/10', text: 'text-orange-600 dark:text-orange-400' },
    Shopping: { bg: 'bg-pink-500/10', text: 'text-pink-600 dark:text-pink-400' },
};

// ----- Helper: Format date -----
const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

// ===== CUSTOM DROPDOWN =====
const CustomDropdown = ({ value, onChange, options }) => {
    const [isOpen, setIsOpen] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const handler = (e) => {
            if (ref.current && !ref.current.contains(e.target)) setIsOpen(false);
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    const selected = options.find((o) => o.value === value);

    return (
        <div className="relative" ref={ref}>
            <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 dark:text-gray-300 bg-white dark:bg-[#1A2820] border border-gray-200 dark:border-white/10 rounded-xl hover:border-emerald-400 dark:hover:border-emerald-500/30 transition-all duration-200 whitespace-nowrap"
            >
                {selected?.label}
                <ChevronDown
                    size={14}
                    className="text-gray-400 transition-transform duration-200"
                    style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                />
            </button>

            {isOpen && (
                <div className="absolute left-0 top-full mt-2 z-50 min-w-[160px] bg-white dark:bg-[#1A2820] border border-gray-200 dark:border-white/10 rounded-xl shadow-xl overflow-hidden">
                    {options.map((opt) => (
                        <div
                            key={opt.value}
                            onClick={() => { onChange(opt.value); setIsOpen(false); }}
                            className={`px-4 py-2.5 text-sm cursor-pointer transition-colors duration-150 ${opt.value === value
                                    ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/5'
                                    : 'text-gray-600 dark:text-gray-300 hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400'
                                }`}
                        >
                            {opt.label}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

// ===== MAIN COMPONENT =====
const Transactions = ({ role = 'admin', transactions = [], setTransactions }) => {
    const [search, setSearch] = useState('');
    const [typeFilter, setTypeFilter] = useState('all');
    const [catFilter, setCatFilter] = useState('all');

    const filtered = transactions.filter((t) => {
        const matchSearch = t.description.toLowerCase().includes(search.toLowerCase());
        const matchType = typeFilter === 'all' || t.type === typeFilter;
        const matchCat = catFilter === 'all' || t.category.toLowerCase() === catFilter.toLowerCase();
        return matchSearch && matchType && matchCat;
    });

    const totalIncome = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

    // ----- Modal state -----
    const [isModalOpen, setIsModalOpen] = useState(false);

    const getToday = () => new Date().toISOString().split('T')[0];

    const defaultForm = {
        description: '',
        amount: '',
        type: 'expense',
        category: 'Food',
        date: getToday(),
    };

    const [formData, setFormData] = useState(defaultForm);
    const [errors, setErrors] = useState({});

    const resetForm = () => {
        setFormData({ ...defaultForm, date: getToday() });
        setErrors({});
    };

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => { setIsModalOpen(false); resetForm(); };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = {};
        if (!formData.description.trim()) newErrors.description = 'Description is required';
        if (!formData.amount || parseFloat(formData.amount) <= 0) newErrors.amount = 'Amount must be greater than 0';

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        const newTransaction = {
            id: Date.now(),
            date: formData.date,
            description: formData.description.trim(),
            category: formData.type === 'income' ? 'Income' : formData.category,
            type: formData.type,
            amount: parseFloat(formData.amount),
        };
        setTransactions((prev) => [newTransaction, ...prev]);
        closeModal();
    };

    const updateField = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
    };

    // Shared input class
    const INPUT_CLS = 'w-full bg-white dark:bg-[#0A0F0D] border border-gray-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-gray-800 dark:text-white text-sm focus:outline-none focus:border-emerald-500 dark:focus:border-emerald-500/50 transition-colors duration-200';

    // ----- CSV Export (Excel) -----
    const exportCSV = () => {
        const formatDateCSV = (dateStr) => {
            const d = new Date(dateStr);
            return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
        };

        const headers = ['Date', 'Description', 'Category', 'Type', 'Amount (₹)'];
        const rows = filtered.map(t => [
            formatDateCSV(t.date),
            `"${t.description}"`,
            t.category,
            t.type.charAt(0).toUpperCase() + t.type.slice(1),
            t.amount,
        ]);
        const BOM = '\uFEFF';
        const csv = BOM + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `fintrack-transactions-${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <section className="space-y-6" aria-label="Transactions">

            {/* ===== PAGE HEADER ===== */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2.5">
                        <h2 className="text-2xl font-bold text-[#064E3B] dark:text-white tracking-tight">Transactions</h2>
                        {/* RBAC: Viewer-only badge */}
                        {role !== 'admin' && (
                            <span className="text-xs font-medium text-yellow-600 dark:text-yellow-400 bg-yellow-500/10 rounded-full px-2.5 py-1">
                                Read Only
                            </span>
                        )}
                    </div>
                    <p className="text-sm text-gray-500 mt-1">Manage and track your financial activity</p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    {/* Search */}
                    <div className="relative">
                        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                        <input
                            id="transaction-search"
                            name="transaction-search"
                            type="text"
                            placeholder="Search transactions..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="pl-9 pr-3 py-2 text-sm text-gray-700 dark:text-gray-200 bg-white dark:bg-[#1A2820] border border-gray-200 dark:border-white/10 rounded-xl outline-none focus:border-emerald-400 dark:focus:border-emerald-500/50 transition-colors duration-200 w-[210px]"
                            style={{ fontSize: '13px' }}
                        />
                    </div>

                    <CustomDropdown
                        value={typeFilter}
                        onChange={setTypeFilter}
                        options={[
                            { value: 'all', label: 'All Types' },
                            { value: 'income', label: 'Income' },
                            { value: 'expense', label: 'Expense' },
                        ]}
                    />

                    <CustomDropdown
                        value={catFilter}
                        onChange={setCatFilter}
                        options={[
                            { value: 'all', label: 'All Categories' },
                            { value: 'food', label: 'Food' },
                            { value: 'transport', label: 'Transport' },
                            { value: 'shopping', label: 'Shopping' },
                            { value: 'bills', label: 'Bills' },
                            { value: 'entertainment', label: 'Entertainment' },
                            { value: 'income', label: 'Income' },
                        ]}
                    />

                    {/* Export CSV */}
                    <button
                        onClick={exportCSV}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors duration-200 text-gray-600 dark:text-gray-300 bg-white dark:bg-[#1A2820] border border-gray-200 dark:border-white/10 hover:border-emerald-400 dark:hover:border-emerald-500/30"
                    >
                        <Download size={15} strokeWidth={2} />
                        Export CSV
                    </button>

                    {/* RBAC: Admin only */}
                    {role === 'admin' && (
                        <button
                            onClick={openModal}
                            className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-medium transition-colors duration-200 bg-emerald-500 hover:bg-emerald-600"
                        >
                            <Plus size={16} strokeWidth={2} />
                            Add Transaction
                        </button>
                    )}
                </div>
            </div>

            {/* ===== SUMMARY STRIP ===== */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white dark:bg-[#1A2820] border border-gray-200 dark:border-white/5 rounded-2xl p-4 flex items-center gap-4">
                    <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500 dark:text-emerald-400">
                        <Receipt size={18} strokeWidth={1.75} />
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 mb-0.5">Total Transactions</p>
                        <p className="text-lg font-bold text-[#064E3B] dark:text-white">{transactions.length}</p>
                    </div>
                </div>

                <div className="bg-white dark:bg-[#1A2820] border border-gray-200 dark:border-white/5 rounded-2xl p-4 flex items-center gap-4">
                    <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500 dark:text-emerald-400">
                        <ArrowUpRight size={18} strokeWidth={1.75} />
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 mb-0.5">Total Income</p>
                        <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">+{formatINR(totalIncome)}</p>
                    </div>
                </div>

                <div className="bg-white dark:bg-[#1A2820] border border-gray-200 dark:border-white/5 rounded-2xl p-4 flex items-center gap-4">
                    <div className="p-2 rounded-xl bg-red-500/10 text-red-500 dark:text-red-400">
                        <ArrowDownLeft size={18} strokeWidth={1.75} />
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 mb-0.5">Total Expenses</p>
                        <p className="text-lg font-bold text-red-500 dark:text-red-400">-{formatINR(totalExpenses)}</p>
                    </div>
                </div>
            </div>

            {/* ===== TRANSACTIONS TABLE ===== */}
            <div className="bg-white dark:bg-[#1A2820] border border-gray-200 dark:border-white/5 rounded-2xl shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[640px]">
                        <thead>
                            <tr className="border-b border-gray-100 dark:border-white/5">
                                {['Date', 'Description', 'Category', 'Type', 'Amount'].map((col) => (
                                    <th
                                        key={col}
                                        className={`px-6 py-4 text-xs text-gray-400 uppercase tracking-wider font-medium ${col === 'Amount' ? 'text-right' : 'text-left'}`}
                                    >
                                        {col}
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        <tbody>
                            {filtered.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-16 text-center">
                                        <div className="flex flex-col items-center gap-3 text-gray-400">
                                            <Receipt size={36} strokeWidth={1.25} />
                                            <p className="text-sm font-medium">No transactions found</p>
                                            <p className="text-xs text-gray-400">Try adjusting your search or filters</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                filtered.map((t) => {
                                    const isIncome = t.type === 'income';
                                    const catStyle = CATEGORY_COLORS[t.category] || { bg: 'bg-gray-500/10', text: 'text-gray-500' };

                                    return (
                                        <tr
                                            key={t.id}
                                            className="border-b border-gray-100 dark:border-white/5 last:border-0 hover:bg-emerald-50 dark:hover:bg-emerald-500/5 transition-colors duration-150"
                                        >
                                            <td className="px-6 py-4 text-sm text-gray-400 whitespace-nowrap">
                                                {formatDate(t.date)}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-800 dark:text-white font-medium">
                                                {t.description}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${catStyle.bg} ${catStyle.text}`}>
                                                    {t.category}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center gap-1 text-xs font-semibold ${isIncome ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'}`}>
                                                    {isIncome
                                                        ? <ArrowUpRight size={14} strokeWidth={2} />
                                                        : <ArrowDownLeft size={14} strokeWidth={2} />
                                                    }
                                                    {isIncome ? 'Income' : 'Expense'}
                                                </span>
                                            </td>
                                            <td className={`px-6 py-4 text-sm font-semibold text-right whitespace-nowrap ${isIncome ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'}`}>
                                                {isIncome ? '+' : '-'}{formatINR(t.amount)}
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* ===== ADD TRANSACTION MODAL ===== */}
            {isModalOpen && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
                    onClick={closeModal}
                >
                    <div
                        className="relative w-full max-w-md bg-white dark:bg-[#1A2820] border border-gray-200 dark:border-white/10 rounded-2xl shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-gray-100 dark:border-white/5">
                            <h3 className="text-lg font-semibold text-[#064E3B] dark:text-white">Add Transaction</h3>
                            <button
                                onClick={closeModal}
                                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/5 transition-colors duration-150"
                                aria-label="Close modal"
                            >
                                <X size={18} strokeWidth={2} />
                            </button>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">

                            {/* Description */}
                            <div>
                                <label htmlFor="txn-description" className="block text-sm text-gray-500 dark:text-gray-400 mb-1">Description</label>
                                <input
                                    id="txn-description"
                                    name="description"
                                    type="text"
                                    placeholder="e.g. Grocery Shopping"
                                    value={formData.description}
                                    onChange={(e) => updateField('description', e.target.value)}
                                    className={INPUT_CLS}
                                />
                                {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description}</p>}
                            </div>

                            {/* Amount */}
                            <div>
                                <label htmlFor="txn-amount" className="block text-sm text-gray-500 dark:text-gray-400 mb-1">Amount</label>
                                <input
                                    id="txn-amount"
                                    name="amount"
                                    type="number"
                                    step="0.01"
                                    min="0"
                                    placeholder="0.00"
                                    value={formData.amount}
                                    onChange={(e) => updateField('amount', e.target.value)}
                                    className={INPUT_CLS}
                                />
                                {errors.amount && <p className="text-xs text-red-500 mt-1">{errors.amount}</p>}
                            </div>

                            {/* Type + Category row */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="txn-type" className="block text-sm text-gray-500 dark:text-gray-400 mb-1">Type</label>
                                    <select
                                        id="txn-type"
                                        name="type"
                                        value={formData.type}
                                        onChange={(e) => updateField('type', e.target.value)}
                                        className={INPUT_CLS}
                                    >
                                        <option value="expense">Expense</option>
                                        <option value="income">Income</option>
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="txn-category" className="block text-sm text-gray-500 dark:text-gray-400 mb-1">Category</label>
                                    <select
                                        id="txn-category"
                                        name="category"
                                        value={formData.type === 'income' ? 'Income' : formData.category}
                                        onChange={(e) => updateField('category', e.target.value)}
                                        disabled={formData.type === 'income'}
                                        className={`${INPUT_CLS} ${formData.type === 'income' ? 'opacity-50 cursor-not-allowed' : ''}`}
                                    >
                                        <option value="Food">Food</option>
                                        <option value="Transport">Transport</option>
                                        <option value="Shopping">Shopping</option>
                                        <option value="Bills">Bills</option>
                                        <option value="Entertainment">Entertainment</option>
                                        {formData.type === 'income' && <option value="Income">Income</option>}
                                    </select>
                                </div>
                            </div>

                            {/* Date */}
                            <div>
                                <label htmlFor="txn-date" className="block text-sm text-gray-500 dark:text-gray-400 mb-1">Date</label>
                                <input
                                    id="txn-date"
                                    name="date"
                                    type="date"
                                    value={formData.date}
                                    onChange={(e) => updateField('date', e.target.value)}
                                    className={INPUT_CLS}
                                />
                            </div>

                            {/* Actions */}
                            <div className="flex flex-col gap-2 pt-2">
                                <button
                                    type="submit"
                                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm font-medium bg-emerald-500 hover:bg-emerald-600 transition-colors duration-200"
                                >
                                    <Plus size={16} strokeWidth={2} />
                                    Add Transaction
                                </button>
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="w-full px-4 py-2.5 rounded-xl text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/5 transition-colors duration-200"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

        </section>
    );
};

export default Transactions;
