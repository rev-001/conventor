import React, { useState } from 'react';
import { User, Key, Shield, CheckCircle2, Copy, Check, RefreshCw, FileSpreadsheet, Sparkles, Layers, Sliders } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export const AccountSettingsPage: React.FC = () => {
  const { user, login } = useAuth();
  const { currentThemeConfig, colorTheme, setColorTheme } = useTheme();

  const [apiKey, setApiKey] = useState('sf_live_9948201948201948201948');
  const [copiedKey, setCopiedKey] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState<'profile' | 'api' | 'preferences'>('profile');

  const handleCopyKey = () => {
    navigator.clipboard.writeText(apiKey);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  const handleGenerateNewKey = () => {
    const newKey = `sf_live_${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`;
    setApiKey(newKey);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-10 animate-fade-in text-slate-800 dark:text-slate-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-teal-500 text-white font-bold text-xl flex items-center justify-center shadow-lg shadow-teal-500/20 overflow-hidden">
            {user?.avatarUrl ? (
              <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
            ) : (
              user?.name?.charAt(0) || 'U'
            )}
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {user?.name || 'Guest User'}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
              {user?.email || 'guest@statementflow.local'}
            </p>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 text-xs font-bold border border-emerald-200 dark:border-emerald-800">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Enterprise Free • 1,000 Pages Uncapped</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center bg-slate-100 dark:bg-slate-800/80 p-1.5 rounded-2xl text-xs font-semibold max-w-md border border-slate-200/60 dark:border-slate-700/60">
        <button
          onClick={() => setActiveSubTab('profile')}
          className={`flex-1 py-2 rounded-xl transition-all ${
            activeSubTab === 'profile'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs font-bold'
              : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          Profile & Stats
        </button>
        <button
          onClick={() => setActiveSubTab('api')}
          className={`flex-1 py-2 rounded-xl transition-all ${
            activeSubTab === 'api'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs font-bold'
              : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          API Keys
        </button>
        <button
          onClick={() => setActiveSubTab('preferences')}
          className={`flex-1 py-2 rounded-xl transition-all ${
            activeSubTab === 'preferences'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs font-bold'
              : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          Preferences
        </button>
      </div>

      {/* Tab 1: Profile & Stats */}
      {activeSubTab === 'profile' && (
        <div className="space-y-6 animate-fade-in">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
              <span className="text-xs text-slate-400">Total Statements Parsed</span>
              <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white mt-1">
                {user?.totalConversions || 1}
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
              <span className="text-xs text-slate-400">Transactions Extracted</span>
              <div className="text-2xl font-bold font-mono text-teal-600 dark:text-teal-400 mt-1">
                {(user?.totalTransactionsProcessed || 48).toLocaleString()}
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
              <span className="text-xs text-slate-400">Max Page Allowance</span>
              <div className="text-2xl font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-1">
                1,000 Pgs / File
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: API Keys */}
      {activeSubTab === 'api' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6 animate-fade-in">
          <div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Key className="w-4 h-4 text-teal-500" />
              <span>Your Developer API Key</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Use this key to automate statement conversions via Python, cURL, or Node.js.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <div className="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl font-mono text-xs text-teal-600 dark:text-teal-400 truncate shadow-inner">
              {apiKey}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyKey}
                className="px-4 py-2.5 bg-teal-600 hover:bg-teal-500 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all"
              >
                {copiedKey ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey ? 'Copied' : 'Copy Key'}</span>
              </button>

              <button
                onClick={handleGenerateNewKey}
                title="Roll new key"
                className="p-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Preferences */}
      {activeSubTab === 'preferences' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6 animate-fade-in text-xs sm:text-sm">
          <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <Sliders className="w-4 h-4 text-teal-500" />
            <span>Default Export Settings</span>
          </h3>

          <div className="space-y-3 text-slate-700 dark:text-slate-300">
            <label className="flex items-center justify-between">
              <span>Auto-split Debit & Credit columns in Excel</span>
              <input type="checkbox" defaultChecked className="rounded text-teal-600 w-4 h-4" />
            </label>
            <label className="flex items-center justify-between">
              <span>Include Balance & Page Numbers by default</span>
              <input type="checkbox" defaultChecked className="rounded text-teal-600 w-4 h-4" />
            </label>
            <label className="flex items-center justify-between">
              <span>Enable confetti celebratory burst on export</span>
              <input type="checkbox" defaultChecked className="rounded text-teal-600 w-4 h-4" />
            </label>
          </div>
        </div>
      )}

    </div>
  );
};
