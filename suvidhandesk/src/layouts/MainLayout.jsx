import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Zap, Home, FileText, Search, HelpCircle, Menu, X,
    Globe, Settings, ChevronRight, Sparkles
} from 'lucide-react';

const languages = [
    { code: 'en', label: 'English' },
    { code: 'hi', label: 'हिन्दी' },
    { code: 'te', label: 'తెలుగు' },
    { code: 'ta', label: 'தமிழ்' },
    { code: 'kn', label: 'ಕನ್ನಡ' },
];

function MainLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [language, setLanguage] = useState('en');
    const [showLangDropdown, setShowLangDropdown] = useState(false);
    const navigate = useNavigate();

    const navItems = [
        { path: '/', icon: Home, label: 'Home' },
        { path: '/complaint', icon: FileText, label: 'File Complaint' },
        { path: '/status', icon: Search, label: 'Track Status' },
    ];

    return (
        <div className="flex min-h-screen">
            {/* Sidebar */}
            <AnimatePresence>
                {sidebarOpen && (
                    <motion.aside
                        initial={{ x: -280 }}
                        animate={{ x: 0 }}
                        exit={{ x: -280 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        className="fixed left-0 top-0 h-full w-[280px] bg-white border-r-[3px] border-black z-50 flex flex-col"
                        style={{ boxShadow: '4px 0 0 #1a1a2e' }}
                    >
                        {/* Logo */}
                        <div className="p-6 border-b-[3px] border-black flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div
                                    className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center border-2 border-black"
                                    style={{ boxShadow: '2px 2px 0 #1a1a2e' }}
                                >
                                    <Sparkles size={24} className="text-white" />
                                </div>
                                <div>
                                    <h1 className="font-bold text-xl tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
                                        SUVIDHA
                                    </h1>
                                    <p className="text-xs text-gray-600 font-semibold">Digital Helpdesk</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setSidebarOpen(false)}
                                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Navigation */}
                        <nav className="flex-1 p-4 flex flex-col gap-2">
                            {navItems.map((item) => (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    className={({ isActive }) =>
                                        `flex items-center gap-3 px-4 py-3 rounded-lg font-semibold transition-all border-2 ${isActive
                                            ? 'bg-blue-600 text-white border-black shadow-[3px_3px_0_#1a1a2e]'
                                            : 'bg-white text-black border-transparent hover:border-black hover:shadow-[2px_2px_0_#1a1a2e]'
                                        }`
                                    }
                                >
                                    <item.icon size={22} />
                                    <span>{item.label}</span>
                                    <ChevronRight size={16} className="ml-auto opacity-50" />
                                </NavLink>
                            ))}
                        </nav>

                        {/* Footer */}
                        <div className="p-4 border-t-[3px] border-black">
                            <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg border-2 border-black text-white text-sm font-bold"
                                style={{ boxShadow: '2px 2px 0 #1a1a2e' }}
                            >
                                <Zap size={16} />
                                <span>Powered by C-DAC</span>
                            </div>
                        </div>
                    </motion.aside>
                )}
            </AnimatePresence>

            {/* Main Content */}
            <div className={`flex-1 flex flex-col transition-all duration-300 ${sidebarOpen ? 'ml-[280px]' : 'ml-0'}`}>
                {/* Top Bar */}
                <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-lg border-b-[3px] border-black px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        {!sidebarOpen && (
                            <button
                                onClick={() => setSidebarOpen(true)}
                                className="p-3 bg-white border-2 border-black rounded-lg hover:shadow-[3px_3px_0_#1a1a2e] transition-all"
                            >
                                <Menu size={20} />
                            </button>
                        )}
                        <div>
                            <h2 className="text-xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
                                Smart Urban Helpdesk
                            </h2>
                            <p className="text-sm text-gray-600">Citizen Services Portal</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        {/* Language Selector */}
                        <div className="relative">
                            <button
                                onClick={() => setShowLangDropdown(!showLangDropdown)}
                                className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-black rounded-lg font-semibold hover:shadow-[3px_3px_0_#1a1a2e] transition-all"
                            >
                                <Globe size={18} />
                                <span>{languages.find(l => l.code === language)?.label}</span>
                            </button>
                            <AnimatePresence>
                                {showLangDropdown && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="absolute right-0 mt-2 w-40 bg-white border-2 border-black rounded-lg overflow-hidden z-50"
                                        style={{ boxShadow: '4px 4px 0 #1a1a2e' }}
                                    >
                                        {languages.map((lang) => (
                                            <button
                                                key={lang.code}
                                                onClick={() => {
                                                    setLanguage(lang.code);
                                                    setShowLangDropdown(false);
                                                }}
                                                className={`w-full px-4 py-3 text-left font-semibold hover:bg-blue-50 transition-colors ${language === lang.code ? 'bg-blue-100' : ''
                                                    }`}
                                            >
                                                {lang.label}
                                            </button>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Help Button */}
                        <button className="p-3 bg-amber-400 border-2 border-black rounded-lg hover:shadow-[3px_3px_0_#1a1a2e] transition-all">
                            <HelpCircle size={20} />
                        </button>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 p-6 overflow-auto">
                    <Outlet context={{ language }} />
                </main>
            </div>
        </div>
    );
}

export default MainLayout;
