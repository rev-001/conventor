import React from 'react';
import { Shield, Sparkles, Heart, FileSpreadsheet, X } from 'lucide-react';

interface AboutModalProps {
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-xl bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-6 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-teal-50 dark:bg-teal-950 text-teal-600 dark:text-teal-400 flex items-center justify-center">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-slate-800 dark:text-white">
                About Bank Statement Converter
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                The uncapped, high-accuracy PDF converter
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Narrative & Story */}
        <div className="space-y-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          <p>
            <strong className="text-slate-900 dark:text-white">Bank Statement Converter</strong> was built to solve a frustrating everyday problem: banks only provide locked PDF statements when businesses, accountants, and individuals need clean, organized spreadsheets in Excel and CSV.
          </p>

          <p>
            While other conversion services charge high monthly subscription fees and restrict free usage to just 1 page per day, this converter is built with an in-browser streaming engine that supports <strong className="text-teal-600 dark:text-teal-400">up to 1,000 pages per file</strong> with zero paywalls.
          </p>

          <div className="p-4 rounded-2xl bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-900 dark:text-teal-200 text-xs space-y-1.5">
            <div className="font-bold flex items-center gap-1.5 text-sm text-teal-800 dark:text-teal-300">
              <Shield className="w-4 h-4 text-emerald-500" />
              100% Privacy Guarantee
            </div>
            <p>
              Your sensitive financial records, account balances, and transaction histories are processed directly in your local browser sandbox. They are never sent to remote third-party databases.
            </p>
          </div>

          <p>
            Key capabilities include intelligent table coordinate alignment, multi-line wrap reconstruction, automatic mathematical reconciliation of opening and closing balances, and multi-format export to Excel (.XLSX), CSV, JSON, and QuickBooks QBO/OFX.
          </p>
        </div>

        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-teal-600 hover:bg-teal-500 text-white rounded-xl text-xs font-semibold"
          >
            Got it, thanks!
          </button>
        </div>

      </div>
    </div>
  );
};
