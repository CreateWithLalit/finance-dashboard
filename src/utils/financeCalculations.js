// Returns the sum of all income transactions.
export const getTotalIncome = (transactions = []) =>
    transactions
        .filter((t) => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);

// Returns the sum of all expense transactions.
export const getTotalExpenses = (transactions = []) =>
    transactions
        .filter((t) => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

// Returns the category with the highest total spend (expenses only).
export const getHighestSpendingCategory = (transactions = []) => {
    const expenses = transactions.filter((t) => t.type === 'expense');

    if (expenses.length === 0) {
        return { category: 'N/A', amount: 0 };
    }

    // Group by category and sum amounts
    const totals = expenses.reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
    }, {});

    // Find the category with the largest total
    let topCategory = null;
    let topAmount = 0;

    for (const [category, amount] of Object.entries(totals)) {
        if (amount > topAmount) {
            topCategory = category;
            topAmount = amount;
        }
    }

    return { category: topCategory, amount: topAmount };
};

// Compares total transaction volume between the current and previous month.
export const getMonthlyComparison = (transactions = []) => {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth(); // 0-indexed

    // Previous month (handles January → December of prior year)
    const prevDate = new Date(currentYear, currentMonth - 1, 1);
    const prevYear = prevDate.getFullYear();
    const prevMonth = prevDate.getMonth();

    let currentTotal = 0;
    let previousTotal = 0;

    for (const t of transactions) {
        const d = new Date(t.date);
        const tYear = d.getFullYear();
        const tMonth = d.getMonth();

        if (tYear === currentYear && tMonth === currentMonth) {
            currentTotal += t.amount;
        } else if (tYear === prevYear && tMonth === prevMonth) {
            previousTotal += t.amount;
        }
    }

    const percentageChange =
        previousTotal === 0
            ? null
            : ((currentTotal - previousTotal) / previousTotal) * 100;

    return {
        currentMonth: currentTotal,
        previousMonth: previousTotal,
        percentageChange,
    };
};

// Returns the savings rate as a percentage: ((income - expenses) / income) * 100.
export const getSavingsRate = (transactions = []) => {
    const income = getTotalIncome(transactions);

    if (income === 0) return 0;

    const expenses = getTotalExpenses(transactions);
    return Math.round(((income - expenses) / income) * 100 * 100) / 100;
};
