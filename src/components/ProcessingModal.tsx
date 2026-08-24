import React from 'react';
import { Loader2, Zap, FileSpreadsheet, CheckCircle, Clock, XCircle, FileText, Cpu } from 'lucide-react';
import { ProcessingProgress } from '../types';

interface ProcessingModalProps {
  progress: ProcessingProgress;
  onCancel?: () => void;
}

export const ProcessingModal: React.FC<ProcessingModalProps> = ({ progress, onCancel }) => {
  if (progress.status === 'idle' || progress.status === 'completed') {
    return null;
  }

  const getStageTitle = () => {
    switch (progress.status) {
      case 'reading_file':
        return 'Analyzing PDF Document Layout...';
      case 'extracting_pages':
        return `Extracting PDF Pages (${progress.currentPage} of ${progress.totalPages})...`;
      case 'detecting_tables':
        return 'Detecting Bank Transaction Tables & Columns...';
      case 'reconciling':
        return 'Reconciling Balances & Running Math Verification...';
      default:
        return 'Processing Bank Statement...';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-800 animate-slide-up relative overflow-hidden">
        
        {/* Top Holographic Scanning Laser Animation */}
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-teal-400 to-transparent animate-scan" />

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3.5">
            <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-tr from-teal-500/20 to-emerald-500/20 text-teal-600 dark:text-teal-400 flex items-center justify-center border border-teal-500/30">
              <Loader2 className="w-6 h-6 animate-spin text-teal-500" />
              <Cpu className="w-3.5 h-3.5 absolute text-teal-600 dark:text-teal-300" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <span>StatementFlow Engine</span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-[260px] font-mono">
                {progress.currentFileName || 'Processing document'}
              </p>
            </div>
          </div>
          <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800">
            {progress.progressPct}%
          </span>
        </div>

        {/* Dynamic Glowing Progress Bar */}
        <div className="space-y-2 mb-6">
          <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-200 dark:border-slate-700">
            <div
              className="h-full bg-gradient-to-r from-teal-500 via-emerald-400 to-teal-500 rounded-full transition-all duration-300 relative overflow-hidden shadow-xs"
              style={{ width: `${Math.max(5, progress.progressPct)}%` }}
            >
              <div className="absolute inset-0 bg-white/30 animate-[move-stripe_1.2s_linear_infinite]" />
            </div>
          </div>
          <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 font-mono">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-ping" />
              {getStageTitle()}
            </span>
            <span className="font-bold text-slate-700 dark:text-slate-300">
              {progress.currentPage} / {progress.totalPages} Pages
            </span>
          </div>
        </div>

        {/* Live Metrics Counter Grid */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-slate-200/60 dark:border-slate-800 text-center transition-all">
            <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">
              Transactions
            </div>
            <div className="text-lg font-extrabold font-mono text-teal-600 dark:text-teal-400">
              {progress.transactionsFound.toLocaleString()}
            </div>
          </div>

          <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-slate-200/60 dark:border-slate-800 text-center transition-all">
            <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1 flex items-center justify-center gap-1">
              <Zap className="w-2.5 h-2.5 text-amber-500" />
              Throughput
            </div>
            <div className="text-lg font-extrabold font-mono text-slate-800 dark:text-slate-200">
              {progress.speedPagesPerSec ? `${progress.speedPagesPerSec} p/s` : 'High'}
            </div>
          </div>

          <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-slate-200/60 dark:border-slate-800 text-center transition-all">
            <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1 flex items-center justify-center gap-1">
              <Clock className="w-2.5 h-2.5 text-blue-500" />
              Est. Time
            </div>
            <div className="text-lg font-extrabold font-mono text-slate-800 dark:text-slate-200">
              {progress.etaSeconds !== undefined ? `${progress.etaSeconds}s` : '< 2s'}
            </div>
          </div>
        </div>

        {/* Footer info & Cancel */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
          <span className="text-xs text-slate-400 flex items-center gap-1">
            <Zap className="w-3 h-3 text-teal-500" />
            Uncapped capacity: Handles up to 1,000 pages
          </span>
          {onCancel && (
            <button
              onClick={onCancel}
              className="text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline px-2 py-1"
            >
              Cancel
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
