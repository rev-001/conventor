import React from 'react';
import { Shield, Sparkles, Building, CheckCircle2, Zap, Heart, Target, Users, ArrowRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const AboutPage: React.FC = () => {
  const { currentThemeConfig } = useTheme();

  return (
    <div className="w-full max-w-5xl mx-auto space-y-16 animate-fade-in text-slate-800 dark:text-slate-200">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 dark:bg-teal-950/80 text-teal-700 dark:text-teal-300 text-xs font-bold border border-teal-200 dark:border-teal-800 animate-bounce-subtle">
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          <span>Our Origin & Mission</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
          About <span className={`bg-gradient-to-r ${currentThemeConfig.gradient} bg-clip-text text-transparent`}>BSC Unlimited</span>
        </h1>

        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Building the fastest, most private, and truly uncapped bank statement conversion platform for accountants, bookkeepers, and individuals worldwide.
        </p>
      </div>

      {/* Story Narrative */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            Why We Created BSC Unlimited
          </h2>
          <p>
            Bank Statement Converter was originally inspired when analyzing spending patterns across years of banking history. Banks provided only static, locked PDF files instead of clean, structured Excel sheets.
          </p>
          <p>
            While many tools on the internet exist, almost all of them impose strict artificial limits: only 1 page free per day, followed by expensive recurring subscriptions, with sensitive financial files sent to unverified remote servers.
          </p>
          <p>
            We engineered **BSC Unlimited** from the ground up to eliminate these barriers: providing an in-browser streaming engine that comfortably processes <strong className="text-teal-600 dark:text-teal-400">up to 1,000 pages per file</strong> with 100% private zero-upload execution.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-850 to-slate-900 text-white border border-slate-800 shadow-2xl space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-teal-500/20 text-teal-400 flex items-center justify-center border border-teal-500/30">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-base">Client-Side Zero-Knowledge</h3>
              <p className="text-xs text-slate-400">100% On-Device Financial Processing</p>
            </div>
          </div>

          <div className="space-y-3 text-xs text-slate-300">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>No account numbers or transaction data sent to 3rd parties.</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>Sub-pixel spatial table layout clustering for all global banks.</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>Automatic mathematical reconciliation validation.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Core Values Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950 text-teal-600 dark:text-teal-400 flex items-center justify-center font-bold">
            01
          </div>
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">Uncapped Access</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            We believe financial tools should work for large multi-page business statements, not just 1-page snippets.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
            02
          </div>
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">Privacy First</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Financial information is sacred. Our client-side WASM engine guarantees zero data retention.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
            03
          </div>
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">Continuous Innovation</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Constantly training table layout algorithms on thousands of global bank formats and layouts.
          </p>
        </div>
      </div>

    </div>
  );
};
