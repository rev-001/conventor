import React, { createContext, useContext, useState, useEffect } from 'react';

export type ColorTheme = 'teal' | 'indigo' | 'sapphire' | 'gold' | 'emerald';

export interface ThemeConfig {
  id: ColorTheme;
  name: string;
  primary: string;
  secondary: string;
  gradient: string;
  badgeBg: string;
  badgeText: string;
  glowColor: string;
  previewColor: string;
}

export const COLOR_THEMES: Record<ColorTheme, ThemeConfig> = {
  teal: {
    id: 'teal',
    name: 'Cyber Teal',
    primary: '#0d9488',
    secondary: '#14b8a6',
    gradient: 'from-teal-500 via-teal-400 to-emerald-500',
    badgeBg: 'bg-teal-50 dark:bg-teal-950/80',
    badgeText: 'text-teal-700 dark:text-teal-300',
    glowColor: 'rgba(20, 184, 166, 0.4)',
    previewColor: '#14b8a6',
  },
  indigo: {
    id: 'indigo',
    name: 'Royal Indigo',
    primary: '#4f46e5',
    secondary: '#6366f1',
    gradient: 'from-indigo-500 via-purple-500 to-pink-500',
    badgeBg: 'bg-indigo-50 dark:bg-indigo-950/80',
    badgeText: 'text-indigo-700 dark:text-indigo-300',
    glowColor: 'rgba(99, 102, 241, 0.4)',
    previewColor: '#6366f1',
  },
  sapphire: {
    id: 'sapphire',
    name: 'Ocean Sapphire',
    primary: '#0284c7',
    secondary: '#0ea5e9',
    gradient: 'from-sky-500 via-blue-500 to-cyan-400',
    badgeBg: 'bg-sky-50 dark:bg-sky-950/80',
    badgeText: 'text-sky-700 dark:text-sky-300',
    glowColor: 'rgba(14, 165, 233, 0.4)',
    previewColor: '#0ea5e9',
  },
  gold: {
    id: 'gold',
    name: 'Imperial Amber',
    primary: '#d97706',
    secondary: '#f59e0b',
    gradient: 'from-amber-500 via-yellow-400 to-orange-500',
    badgeBg: 'bg-amber-50 dark:bg-amber-950/80',
    badgeText: 'text-amber-700 dark:text-amber-300',
    glowColor: 'rgba(245, 158, 11, 0.4)',
    previewColor: '#f59e0b',
  },
  emerald: {
    id: 'emerald',
    name: 'Mint Emerald',
    primary: '#059669',
    secondary: '#10b981',
    gradient: 'from-emerald-500 via-green-400 to-teal-400',
    badgeBg: 'bg-emerald-50 dark:bg-emerald-950/80',
    badgeText: 'text-emerald-700 dark:text-emerald-300',
    glowColor: 'rgba(16, 185, 129, 0.4)',
    previewColor: '#10b981',
  },
};

interface ThemeContextType {
  colorTheme: ColorTheme;
  setColorTheme: (theme: ColorTheme) => void;
  currentThemeConfig: ThemeConfig;
  darkMode: boolean;
  setDarkMode: (val: boolean | ((prev: boolean) => boolean)) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [colorTheme, setColorThemeState] = useState<ColorTheme>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('app-color-theme') as ColorTheme;
      if (saved && COLOR_THEMES[saved]) return saved;
    }
    return 'teal';
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  const setColorTheme = (theme: ColorTheme) => {
    setColorThemeState(theme);
    localStorage.setItem('app-color-theme', theme);
    document.documentElement.setAttribute('data-color-theme', theme);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-color-theme', colorTheme);
  }, [colorTheme]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const currentThemeConfig = COLOR_THEMES[colorTheme] || COLOR_THEMES.teal;

  return (
    <ThemeContext.Provider
      value={{
        colorTheme,
        setColorTheme,
        currentThemeConfig,
        darkMode,
        setDarkMode,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
};
