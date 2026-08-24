import React from 'react';
import { Shield, Lock, EyeOff, Server, CheckCircle2, FileCheck } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const PrivacyPage: React.FC = () => {
  const { currentThemeConfig } = useTheme();

  return (
    <div className="w-full max-w-4xl mx-auto space-y-12 animate-fade-in text-slate-800 dark:text-slate-200">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 text-xs font-bold border border-emerald-200 dark:border-emerald-800 animate-bounce-subtle">
          <Shield className="w-3.5 h-3.5 text-emerald-500" />
          <span>Zero-Knowledge Financial Security</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
          Privacy <span className={`bg-gradient-to-r ${currentThemeConfig.gradient} bg-clip-text text-transparent`}>Policy</span>
        </h1>

        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Last Updated: August 2026 • Strict Zero-Logging Guarantee
        </p>
      </div>

      {/* Security Architecture Callout */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-500/30">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              Why StatementFlow is 100% Private by Design
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Unlike cloud-hosted converters that upload your PDFs to remote cloud servers, StatementFlow parses documents on your computer.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 space-y-1.5">
            <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> No Document Uploads
            </span>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
              Your bank PDF never leaves your browser sandbox. The parsing pipeline runs via WebAssembly and Web Workers on your CPU.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 space-y-1.5">
            <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> No Data Mining or Ads
            </span>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
              We never inspect, monetize, train AI models on, or store your transactions, account balances, or payee names.
            </p>
          </div>
        </div>
      </div>

      {/* Detailed Legal Sections */}
      <div className="space-y-8 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            1. Information We Collect
          </h3>
          <p>
            When you use StatementFlow without an account, zero personally identifiable information is collected. If you optionally create an account, we store only your email address and preferred theme settings in your browser&apos;s local storage.
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            2. Local Storage and Cookies
          </h3>
          <p>
            We use browser LocalStorage strictly to remember your preferences (such as dark/light mode and active color theme) and to track conversion counters for your convenience. No tracking cookies or advertising pixels are used.
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            3. GDPR and CCPA Compliance
          </h3>
          <p>
            Because we do not store, transmit, or process your financial records on remote servers, StatementFlow naturally satisfies the strictest data protection mandates under GDPR, CCPA, and SOC2 financial compliance standards.
          </p>
        </section>
      </div>

    </div>
  );
};
