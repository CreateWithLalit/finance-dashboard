import React from 'react';
import { LayoutDashboard, Receipt, TrendingUp } from 'lucide-react';

const Sidebar = ({ activePage = 'dashboard', onNavigate = () => {} }) => {

    const navItems = [
        { id: 'dashboard',    label: 'Dashboard',    icon: LayoutDashboard },
        { id: 'transactions', label: 'Transactions', icon: Receipt         },
        { id: 'insights',     label: 'Insights',     icon: TrendingUp      },
    ];

    return (
        <aside
            className="hidden lg:flex fixed left-0 top-0 h-screen w-60 bg-[#ECFDF5] dark:bg-[#111B17] text-gray-700 dark:text-gray-200 flex-col z-10 border-r border-gray-200 dark:border-white/5 shadow-2xl transition-colors duration-300"
            aria-label="Main navigation"
        >
            <div className="flex flex-col h-full">

                {/* ----- Top: App Branding ----- */}
                <div className="px-5 pt-6 pb-5 border-b border-gray-200 dark:border-white/5">
                    <h1 className="text-2xl font-bold tracking-tight">
                        <span className="text-emerald-500 dark:text-emerald-400">Fin</span>
                        <span className="text-[#064E3B] dark:text-white">Track</span>
                    </h1>
                    <p className="text-xs text-gray-400 mt-1 tracking-wide">
                        Wealth Management
                    </p>
                </div>

                {/* ----- Nav Menu ----- */}
                <nav className="flex-1 px-3 py-6 space-y-1.5">
                    {navItems.map((item) => {
                        const IconComponent = item.icon;
                        const isActive = activePage === item.id;

                        const itemClasses = `
                            flex items-center gap-3 px-3 py-2.5 rounded-xl
                            transition-all duration-200 cursor-pointer
                            ${isActive
                                ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.2)] font-medium'
                                : 'text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 hover:bg-emerald-500/10'
                            }
                        `;

                        return (
                            <div
                                key={item.id}
                                className={itemClasses}
                                onClick={() => onNavigate(item.id)}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') onNavigate(item.id);
                                }}
                            >
                                <IconComponent size={20} strokeWidth={1.75} />
                                <span className="text-sm tracking-wide">{item.label}</span>
                            </div>
                        );
                    })}
                </nav>

                {/* ----- Bottom: User Profile ----- */}
                <div className="px-3 pb-5">
                    <div className="flex items-center gap-3 p-3 rounded-2xl bg-black/5 dark:bg-white/5 border border-gray-200 dark:border-white/10 transition hover:bg-black/10 dark:hover:bg-white/10">
                        <div className="w-10 h-10 rounded-full bg-emerald-200 dark:bg-emerald-800/50 flex items-center justify-center text-emerald-700 dark:text-emerald-300 font-medium shadow-sm">
                            JD
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-700 dark:text-gray-200 leading-tight">
                                John Doe
                            </p>
                            <p className="text-xs text-gray-400 leading-tight">Admin</p>
                        </div>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;