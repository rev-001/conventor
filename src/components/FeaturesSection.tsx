import React from 'react';
import { ShieldCheck, Building2, Target, Check, X, Zap, Sparkles, Lock, FileSpreadsheet, Layers, Cpu } from 'lucide-react';

export const FeaturesSection: React.FC = () => {
  return (
    <div className="w-full max-w-6xl mx-auto mt-20 space-y-16">
      
      {/* 3 Core Trust Pillars (Replicating and Elevating bankstatementconverter.com) */}
      <div>
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Engineered for Accuracy, Privacy & Scale
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base mt-2">
            Why financial accountants, bookkeepers, and legal firms trust our high-capacity engine.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Pillar 1: Secure */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 text-white flex items-center justify-center shadow-lg shadow-teal-500/20 mb-5">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">
              100% Private & Secure
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Your financial documents and account numbers never leave your browser. All PDF parsing, coordinate extraction, and OCR are performed locally on your device with strict zero-logging architecture.
            </p>
          </div>

          {/* Pillar 2: Institutional */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white flex items-center justify-center shadow-lg shadow-amber-500/20 mb-5">
              <Building2 className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">
              Institutional Capacity
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Tested on thousands of complex statements from major US, UK, Canadian, European, Australian, and Asian banks. Streamlined chunked workers comfortably process heavy multi-year files up to 1,000 pages.
            </p>
          </div>

          {/* Pillar 3: Accurate */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-400 to-cyan-600 text-white flex items-center justify-center shadow-lg shadow-cyan-500/20 mb-5">
              <Target className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">
              Sub-Pixel Precision
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Detects multi-line wrapped transaction descriptions, separate or combined debit/credit layouts, check numbers, and mathematical opening/closing reconciliation to verify 100% balance integrity.
            </p>
          </div>
        </div>
      </div>

      {/* Comparison: Why We Removed Limits */}
      <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-850 to-slate-900 text-white border border-slate-800 shadow-2xl">
        <div className="max-w-3xl mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-semibold border border-teal-500/30 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            No Daily Limits • No Credit Paywalls
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold">
            Why We Upgraded the Limit to 1,000 Pages
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            Most converters limit free users to 1 page per day and lock larger PDF statements behind expensive subscriptions. We built an in-browser streaming architecture to give you full 1,000-page conversion power for free.
          </p>
        </div>

        {/* Feature Comparison Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-semibold">
                <th className="py-3 px-4">Feature</th>
                <th className="py-3 px-4 text-slate-400">Standard Converters</th>
                <th className="py-3 px-4 text-teal-400 font-bold bg-teal-950/40 rounded-t-xl">Our Converter (Uncapped)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-medium">
              <tr>
                <td className="py-3.5 px-4 font-semibold text-white">Maximum Pages Per File</td>
                <td className="py-3.5 px-4 text-rose-400 flex items-center gap-1.5">
                  <X className="w-4 h-4" /> 1 page per 24 hours
                </td>
                <td className="py-3.5 px-4 text-emerald-400 font-bold bg-teal-950/40 flex items-center gap-1.5">
                  <Check className="w-4 h-4" /> Up to 1,000 pages per file
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-semibold text-white">Subscription / Paywall</td>
                <td className="py-3.5 px-4 text-slate-400">$20 - $50 / month</td>
                <td className="py-3.5 px-4 text-teal-300 font-bold bg-teal-950/40">100% Free Forever</td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-semibold text-white">Privacy & Data Upload</td>
                <td className="py-3.5 px-4 text-slate-400">Uploaded to remote 3rd-party servers</td>
                <td className="py-3.5 px-4 text-emerald-400 font-bold bg-teal-950/40 flex items-center gap-1.5">
                  <Lock className="w-4 h-4" /> 100% Local In-Browser Processing
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-semibold text-white">Export Formats</td>
                <td className="py-3.5 px-4 text-slate-400">CSV only</td>
                <td className="py-3.5 px-4 text-white font-bold bg-teal-950/40">
                  Excel (.XLSX), CSV, JSON, QBO/OFX & Clipboard
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-semibold text-white">Multi-Statement Batch Merge</td>
                <td className="py-3.5 px-4 text-rose-400 flex items-center gap-1.5">
                  <X className="w-4 h-4" /> Not supported
                </td>
                <td className="py-3.5 px-4 text-emerald-400 font-bold bg-teal-950/40 flex items-center gap-1.5">
                  <Check className="w-4 h-4" /> Merge 12+ statements into 1 master ledger
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-semibold text-white">Balance Reconciliation Engine</td>
                <td className="py-3.5 px-4 text-slate-400">Basic dump</td>
                <td className="py-3.5 px-4 text-teal-300 font-bold bg-teal-950/40 rounded-b-xl flex items-center gap-1.5">
                  <Check className="w-4 h-4" /> Auto-validates Opening + Credits - Debits = Closing
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Global Bank Compatibility Badges */}
      <div className="text-center">
        <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">
          Compatible with 1,000s of Financial Institutions Globally
        </h4>
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-semibold text-slate-600 dark:text-slate-300">
          {[
            'JPMorgan Chase',
            'Bank of America',
            'Wells Fargo',
            'Citibank',
            'Capital One',
            'Barclays UK',
            'HSBC Global',
            'Royal Bank of Canada',
            'TD Bank',
            'US Bank',
            'PNC Bank',
            'Santander',
            'Lloyds Bank',
            'NatWest',
            'Revolut',
            'Monzo',
            'Wise',
            'HDFC Bank',
            'ICICI Bank',
            'Commonwealth Bank',
            'ANZ',
          ].map((bank) => (
            <span
              key={bank}
              className="px-3.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xs"
            >
              {bank}
            </span>
          ))}
        </div>
      </div>

    </div>
  );
};
