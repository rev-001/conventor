import React from 'react';
import { Check, Sparkles, Zap, Shield, HelpCircle, ArrowRight, Lock, Building2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface PricingPageProps {
  onSelectPlan: () => void;
}

export const PricingPage: React.FC<PricingPageProps> = ({ onSelectPlan }) => {
  const { currentThemeConfig } = useTheme();

  return (
    <div className="w-full max-w-6xl mx-auto space-y-16 animate-fade-in">
      
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 dark:bg-teal-950/80 text-teal-700 dark:text-teal-300 text-xs font-bold border border-teal-200 dark:border-teal-800 animate-bounce-subtle">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>Zero Subscriptions • 100% Free Forever</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
          Simple, Transparent & <br className="hidden sm:inline" />
          <span className={`bg-gradient-to-r ${currentThemeConfig.gradient} bg-clip-text text-transparent`}>
            Completely Uncapped
          </span>
        </h1>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Other converters charge $30–$50 per month and restrict free accounts to 1 page per day. StatementFlow 1000 provides up to 1,000 pages per file at zero cost.
        </p>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Tier 1: Anonymous */}
        <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:border-slate-400 transition-all glow-card">
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Instant Anonymous
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              For quick 1-off conversions without creating an account.
            </p>

            <div className="py-4">
              <span className="text-4xl font-black text-slate-900 dark:text-white">$0</span>
              <span className="text-xs text-slate-400 ml-1.5">/ Free Forever</span>
            </div>

            <ul className="space-y-3 text-xs text-slate-700 dark:text-slate-300 font-medium">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Up to 1,000 pages per file</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Excel (.XLSX) & CSV downloads</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>100% Private local processing</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>No credit card required</span>
              </li>
            </ul>
          </div>

          <button
            onClick={onSelectPlan}
            className="w-full mt-8 py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs rounded-xl transition-all"
          >
            Start Converting Now
          </button>
        </div>

        {/* Tier 2: Free Registered (Highlighted) */}
        <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border-2 border-teal-500 dark:border-teal-400 shadow-xl shadow-teal-500/10 flex flex-col justify-between relative overflow-hidden glow-card scale-[1.03]">
          
          <div className="absolute top-0 right-0 bg-gradient-to-l from-teal-500 to-emerald-500 text-white text-[10px] font-extrabold uppercase tracking-wider px-3.5 py-1 rounded-bl-xl shadow-xs">
            Most Popular
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span>Enterprise Power</span>
              <Sparkles className="w-4 h-4 text-amber-500" />
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Full workspace with batch file merger & custom accounting exports.
            </p>

            <div className="py-4">
              <span className="text-4xl font-black text-slate-900 dark:text-white">$0</span>
              <span className="text-xs text-slate-400 ml-1.5">/ Free Account</span>
            </div>

            <ul className="space-y-3 text-xs text-slate-700 dark:text-slate-300 font-medium">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-teal-500 shrink-0 stroke-[3]" />
                <strong className="text-slate-900 dark:text-white">Max 1,000 pages per statement</strong>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-teal-500 shrink-0 stroke-[3]" />
                <span>Multi-Statement Batch Merge</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-teal-500 shrink-0 stroke-[3]" />
                <span>QuickBooks & Xero (QBO/OFX)</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-teal-500 shrink-0 stroke-[3]" />
                <span>Automated Balance Reconciliation</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-teal-500 shrink-0 stroke-[3]" />
                <span>Developer API Access</span>
              </li>
            </ul>
          </div>

          <button
            onClick={onSelectPlan}
            className={`w-full mt-8 py-3.5 bg-gradient-to-r ${currentThemeConfig.gradient} text-white font-bold text-xs rounded-xl shadow-lg shadow-teal-500/25 transition-all hover:scale-105 flex items-center justify-center gap-2`}
          >
            <span>Get Started Free</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Tier 3: Custom Financial Institutions */}
        <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:border-slate-400 transition-all glow-card">
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Building2 className="w-4 h-4 text-slate-500" />
              <span>Accounting Firms</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              For CPAs, bookkeepers, and forensic audit teams.
            </p>

            <div className="py-4">
              <span className="text-4xl font-black text-slate-900 dark:text-white">Custom</span>
              <span className="text-xs text-slate-400 ml-1.5">/ On-Premise</span>
            </div>

            <ul className="space-y-3 text-xs text-slate-700 dark:text-slate-300 font-medium">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>On-premise air-gapped deployment</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Custom ERP & General Ledger rules</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Dedicated SLA & Support engineer</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Custom OCR templates for rare banks</span>
              </li>
            </ul>
          </div>

          <button
            onClick={onSelectPlan}
            className="w-full mt-8 py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs rounded-xl transition-all"
          >
            Contact Enterprise Team
          </button>
        </div>

      </div>

      {/* FAQ Accordion */}
      <div className="max-w-3xl mx-auto space-y-6 pt-8">
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white text-center">
          Frequently Asked Questions
        </h3>

        <div className="space-y-3.5 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
            <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-teal-500" />
              How is StatementFlow 1000 completely free for up to 1,000 pages?
            </h4>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed pl-6">
              StatementFlow processes documents directly in your web browser using client-side Web Workers and WebAssembly. Because we don&apos;t need to run massive centralized OCR GPU server clusters for every conversion, we pass 100% of the cost savings directly to you.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
            <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-500" />
              Are my bank statements, account numbers, and balances private?
            </h4>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed pl-6">
              Yes, 100%. Your files never leave your computer. The entire parsing algorithm, coordinate mapping, and mathematical reconciliation execute locally inside your browser sandbox.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
            <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Lock className="w-4 h-4 text-amber-500" />
              Can I convert multiple monthly statements at once?
            </h4>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed pl-6">
              Yes! Use the <strong>Batch Merge</strong> tab to upload up to 24 monthly statements for a full multi-year fiscal audit, and merge them all into a single continuous Excel or CSV ledger with 1 click.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
