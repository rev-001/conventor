import React, { useState } from 'react';
import {
  FileSpreadsheet,
  ShieldCheck,
  Sparkles,
  Moon,
  Sun,
  Code2,
  Info,
  Layers,
  Zap,
  Palette,
  User,
  LogOut,
  ChevronDown,
  CheckCircle2,
  Menu,
  X,
  CreditCard,
  BookOpen,
  Mail,
  Sliders,
  CheckSquare,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export type AppPage = 'converter' | 'batch' | 'samples' | 'pricing' | 'blog' | 'api' | 'about' | 'contact' | 'privacy' | 'terms' | 'settings';

interface HeaderProps {
  activePage: AppPage;
  setActivePage: (page: AppPage) => void;
  onOpenAuth: () => void;
  onOpenColorPicker: () => void;
  onOpenChecklist: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activePage,
  setActivePage,
  onOpenAuth,
  onOpenColorPicker,
  onOpenChecklist,
}) => {
  const { user, isAuthenticated, logout } = useAuth();
  const { darkMode, setDarkMode, currentThemeConfig } = useTheme();
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: AppPage) => {
    setActivePage(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md sticky top-0 z-40 transition-colors shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo & Brand Name: BSC Unlimited */}
          <div
            className="flex items-center gap-3 cursor-pointer group select-none"
            onClick={() => handleNavClick('converter')}
          >
            {/* Animated Logo with Dynamic Theme Gradient */}
            <div
              className={`relative flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br ${currentThemeConfig.gradient} shadow-md text-white transition-all duration-300 group-hover:scale-105 group-hover:rotate-1`}
              style={{ boxShadow: `0 8px 20px -4px ${currentThemeConfig.glowColor}` }}
            >
              <span className="font-black text-sm sm:text-base tracking-tighter">BSC</span>

              <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-amber-400 rounded-full border-2 border-white dark:border-slate-900 flex items-center justify-center animate-bounce-subtle">
                <div className="w-1.5 h-1.5 bg-white rounded-full" />
              </div>
            </div>

            {/* Brand Title */}
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-xl font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5">
                  <span>BSC</span>
                  <span className={`bg-gradient-to-r ${currentThemeConfig.gradient} bg-clip-text text-transparent`}>
                    Unlimited
                  </span>
                </h1>

                <span className="hidden xl:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 animate-pulse-slow">
                  <Zap className="w-3 h-3 text-amber-500 fill-amber-500" />
                  Max 1,000 Pages
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 hidden sm:block">
                Bank Statement Converter (Excel, CSV & QBO)
              </p>
            </div>
          </div>

          {/* Desktop Navigation Tabs */}
          <div className="hidden lg:flex items-center gap-1.5">
            <nav className="flex items-center bg-slate-100/80 dark:bg-slate-800/70 p-1 rounded-2xl text-xs sm:text-sm font-medium border border-slate-200/60 dark:border-slate-700/60 shadow-inner">
              <button
                onClick={() => handleNavClick('converter')}
                className={`px-3 py-1.5 rounded-xl transition-all duration-200 ${
                  activePage === 'converter'
                    ? 'bg-white dark:bg-slate-700 text-teal-700 dark:text-teal-300 shadow-sm font-bold scale-[1.02]'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Converter
              </button>
              <button
                onClick={() => handleNavClick('batch')}
                className={`px-3 py-1.5 rounded-xl transition-all duration-200 flex items-center gap-1 ${
                  activePage === 'batch'
                    ? 'bg-white dark:bg-slate-700 text-teal-700 dark:text-teal-300 shadow-sm font-bold scale-[1.02]'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Batch Merge</span>
              </button>
              <button
                onClick={() => handleNavClick('samples')}
                className={`px-3 py-1.5 rounded-xl transition-all duration-200 ${
                  activePage === 'samples'
                    ? 'bg-white dark:bg-slate-700 text-teal-700 dark:text-teal-300 shadow-sm font-bold scale-[1.02]'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Samples
              </button>
              <button
                onClick={() => handleNavClick('pricing')}
                className={`px-3 py-1.5 rounded-xl transition-all duration-200 ${
                  activePage === 'pricing'
                    ? 'bg-white dark:bg-slate-700 text-teal-700 dark:text-teal-300 shadow-sm font-bold scale-[1.02]'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Pricing
              </button>
              <button
                onClick={() => handleNavClick('api')}
                className={`px-3 py-1.5 rounded-xl transition-all duration-200 ${
                  activePage === 'api'
                    ? 'bg-white dark:bg-slate-700 text-teal-700 dark:text-teal-300 shadow-sm font-bold scale-[1.02]'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                API
              </button>
              <button
                onClick={() => handleNavClick('blog')}
                className={`px-3 py-1.5 rounded-xl transition-all duration-200 ${
                  activePage === 'blog'
                    ? 'bg-white dark:bg-slate-700 text-teal-700 dark:text-teal-300 shadow-sm font-bold scale-[1.02]'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Blog
              </button>
            </nav>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-1 sm:gap-2">
            
            {/* Checklist Button */}
            <button
              onClick={onOpenChecklist}
              title="Requirements Checklist"
              className="p-2 text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all hover:scale-105"
            >
              <CheckSquare className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-500" />
            </button>

            {/* Color Palette Switcher */}
            <button
              onClick={onOpenColorPicker}
              title="Change Color Theme"
              className="p-2 text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all hover:scale-105 relative"
            >
              <Palette className="w-4 h-4 sm:w-5 sm:h-5" />
              <span
                className="w-2 h-2 rounded-full absolute top-1.5 right-1.5 border border-white dark:border-slate-900"
                style={{ backgroundColor: currentThemeConfig.previewColor }}
              />
            </button>

            {/* Dark/Light Mode */}
            <button
              onClick={() => setDarkMode((prev) => !prev)}
              title="Toggle Theme"
              className="p-2 text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all hover:scale-105"
            >
              {darkMode ? (
                <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 animate-spin-slow" />
              ) : (
                <Moon className="w-4 h-4 sm:w-5 sm:h-5" />
              )}
            </button>

            {/* User Auth Status Button */}
            {isAuthenticated && user ? (
              <div className="relative pl-1">
                <button
                  onClick={() => setShowUserDropdown(!showUserDropdown)}
                  className="flex items-center gap-2 p-1 sm:pr-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all border border-slate-200/80 dark:border-slate-700/80"
                >
                  <div className="w-7 h-7 rounded-lg bg-teal-500 text-white font-bold text-xs flex items-center justify-center overflow-hidden">
                    {user.avatarUrl ? (
                      <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
                    ) : (
                      user.name.charAt(0)
                    )}
                  </div>
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-200 hidden md:inline truncate max-w-[100px]">
                    {user.name}
                  </span>
                  <ChevronDown className="w-3 h-3 text-slate-400" />
                </button>

                {showUserDropdown && (
                  <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-900 rounded-2xl p-3 shadow-xl border border-slate-200 dark:border-slate-800 space-y-2 z-50 animate-slide-up">
                    <div className="px-2 py-1.5 border-b border-slate-100 dark:border-slate-800">
                      <div className="font-bold text-xs text-slate-900 dark:text-white truncate">
                        {user.name}
                      </div>
                      <div className="text-[10px] text-slate-400 truncate">
                        {user.email}
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        handleNavClick('settings');
                        setShowUserDropdown(false);
                      }}
                      className="w-full px-2.5 py-1.5 rounded-xl text-left text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2"
                    >
                      <Sliders className="w-3.5 h-3.5 text-teal-500" />
                      <span>Account Settings</span>
                    </button>

                    <button
                      onClick={() => {
                        logout();
                        setShowUserDropdown(false);
                      }}
                      className="w-full px-2.5 py-1.5 rounded-xl text-left text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/60 flex items-center gap-2"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className={`ml-1 px-3 sm:px-4 py-2 bg-gradient-to-r ${currentThemeConfig.gradient} text-white font-bold text-xs rounded-xl shadow-md transition-all hover:scale-105 flex items-center gap-1.5`}
              >
                <User className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </button>
            )}

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>

        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-3 border-t border-slate-200 dark:border-slate-800 space-y-1 animate-slide-up">
            <button
              onClick={() => handleNavClick('converter')}
              className={`w-full px-4 py-2 text-left rounded-xl text-xs font-bold ${
                activePage === 'converter' ? 'bg-teal-50 dark:bg-teal-950 text-teal-600' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Converter
            </button>
            <button
              onClick={() => handleNavClick('batch')}
              className={`w-full px-4 py-2 text-left rounded-xl text-xs font-bold ${
                activePage === 'batch' ? 'bg-teal-50 dark:bg-teal-950 text-teal-600' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Batch Merge
            </button>
            <button
              onClick={() => handleNavClick('samples')}
              className={`w-full px-4 py-2 text-left rounded-xl text-xs font-bold ${
                activePage === 'samples' ? 'bg-teal-50 dark:bg-teal-950 text-teal-600' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Demo Samples
            </button>
            <button
              onClick={() => handleNavClick('pricing')}
              className={`w-full px-4 py-2 text-left rounded-xl text-xs font-bold ${
                activePage === 'pricing' ? 'bg-teal-50 dark:bg-teal-950 text-teal-600' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Pricing
            </button>
            <button
              onClick={() => handleNavClick('api')}
              className={`w-full px-4 py-2 text-left rounded-xl text-xs font-bold ${
                activePage === 'api' ? 'bg-teal-50 dark:bg-teal-950 text-teal-600' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Developer API
            </button>
            <button
              onClick={() => handleNavClick('blog')}
              className={`w-full px-4 py-2 text-left rounded-xl text-xs font-bold ${
                activePage === 'blog' ? 'bg-teal-50 dark:bg-teal-950 text-teal-600' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Blog & Tutorials
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className="w-full px-4 py-2 text-left rounded-xl text-xs font-medium text-slate-600 dark:text-slate-300"
            >
              About Us
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className="w-full px-4 py-2 text-left rounded-xl text-xs font-medium text-slate-600 dark:text-slate-300"
            >
              Contact Support
            </button>
          </div>
        )}

      </div>
    </header>
  );
};
