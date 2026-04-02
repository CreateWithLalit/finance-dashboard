import { useState, useRef, useEffect } from 'react';
import { Bell, Moon, Sun, ShieldCheck, Eye } from 'lucide-react';

const Navbar = ({
    pageTitle    = 'Dashboard',
    role         = 'admin',
    setRole      = () => {},
    isDark       = true,
    toggleTheme  = () => {},
}) => {
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Close role dropdown on outside click
    useEffect(() => {
        const handler = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    const roles = [
        { id: 'admin',  label: 'Admin',  Icon: ShieldCheck },
        { id: 'viewer', label: 'Viewer', Icon: Eye         },
    ];

    const currentRole = roles.find((r) => r.id === role);
    const CurrentIcon = currentRole?.Icon ?? ShieldCheck;

    return (
        <header className="fixed top-0 left-0 lg:left-60 right-0 h-16 bg-white/90 dark:bg-[#111B17]/90 backdrop-blur-sm border-b border-gray-200 dark:border-white/5 flex items-center justify-between px-4 lg:px-6 z-10 shadow-sm transition-colors duration-300">

            {/* Left — Page Title */}
            <h2 className="text-lg font-semibold text-[#064E3B] dark:text-white tracking-wide">
                {pageTitle}
            </h2>

            {/* Right — Role Switcher + Icons */}
            <div className="flex items-center gap-4">

                {/* RBAC: Role switcher dropdown */}
                <div className="relative" ref={dropdownRef}>
                    <button
                        type="button"
                        onClick={() => setDropdownOpen((prev) => !prev)}
                        className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm font-medium rounded-xl px-3 py-1.5 hover:bg-emerald-500/15 transition-all duration-200"
                    >
                        <span className="w-1.5 h-1.5 bg-emerald-500 dark:bg-emerald-400 rounded-full" />
                        <CurrentIcon size={14} strokeWidth={2} />
                        {currentRole?.label}
                    </button>

                    {/* Dropdown menu */}
                    {dropdownOpen && (
                        <div className="absolute right-0 top-full mt-2 z-50 min-w-[150px] bg-white dark:bg-[#1A2820] border border-gray-200 dark:border-white/10 rounded-xl shadow-xl overflow-hidden">
                            {roles.map(({ id, label, Icon }) => (
                                <div
                                    key={id}
                                    onClick={() => { setRole(id); setDropdownOpen(false); }}
                                    className={`flex items-center gap-2.5 px-4 py-2.5 text-sm cursor-pointer transition-colors duration-150 ${
                                        id === role
                                            ? 'text-emerald-500 dark:text-emerald-400 bg-emerald-500/5'
                                            : 'text-gray-600 dark:text-gray-300 hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400'
                                    }`}
                                >
                                    <span className={`w-1.5 h-1.5 rounded-full ${id === role ? 'bg-emerald-500 dark:bg-emerald-400' : 'bg-transparent'}`} />
                                    <Icon size={14} strokeWidth={2} />
                                    {label}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Theme toggle: Moon in dark mode → Sun in light mode */}
                <button
                    aria-label="Toggle theme"
                    onClick={toggleTheme}
                    className="p-2 rounded-xl text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white bg-white/5 hover:bg-white/10 dark:hover:bg-white/10 transition-all duration-200"
                >
                    {isDark
                        ? <Moon size={18} strokeWidth={1.75} />
                        : <Sun  size={18} strokeWidth={1.75} />
                    }
                </button>

                {/* Bell Icon */}
                <button
                    aria-label="Notifications"
                    className="relative p-2 rounded-xl text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-all duration-200"
                >
                    <Bell size={18} strokeWidth={1.75} />
                    <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                </button>

            </div>
        </header>
    );
};

export default Navbar;
