// Default transactions dataset — used as fallback when localStorage is empty or corrupted
const defaultTransactions = [
    { id: 1, date: '2026-06-01', description: 'Salary Credit',        category: 'Income',        type: 'income',  amount: 45000 },
    { id: 2, date: '2026-06-03', description: 'Netflix Subscription', category: 'Entertainment', type: 'expense', amount: 649   },
    { id: 3, date: '2026-06-05', description: 'Grocery Shopping',     category: 'Food',          type: 'expense', amount: 2300  },
    { id: 4, date: '2026-06-08', description: 'Freelance Payment',    category: 'Income',        type: 'income',  amount: 18000 },
    { id: 5, date: '2026-06-10', description: 'Uber Ride',            category: 'Transport',     type: 'expense', amount: 180   },
    { id: 6, date: '2026-06-12', description: 'Electricity Bill',     category: 'Bills',         type: 'expense', amount: 1200  },
];

export default defaultTransactions;
