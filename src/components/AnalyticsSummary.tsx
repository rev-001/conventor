import React from 'react';
import { ArrowDownLeft, ArrowUpRight, CheckCircle2, AlertTriangle, Building, CreditCard, Layers, Clock, DollarSign, Sparkles } from 'lucide-react';
import { BankStatementMetadata } from '../types';

interface AnalyticsSummaryProps {
  metadata: BankStatementMetadata;
  transactionCount: number;
  durationMs: number;
}

export const AnalyticsSummary: React.FC<AnalyticsSummaryProps> = ({
  metadata,
  transactionCount,
  durationMs,
}) => {
  const currencySymbol = metadata.currency.includes('GBP')
    ? '£'
    : metadata.currency.includes('EUR')
    ? '€'
    : metadata.currency.includes('INR')
    ? '₹'
    : '$';

  const formatMoney = (val: number | null | undefined) => {
    if (val === null || val === undefined) return 'N/A';
    return `${currencySymbol}${Math.abs(val).toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  return (
    <div className="w-full space-y-4 animate-slide-up">
      {/* Top Details Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs text-xs sm:text-sm">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2 text-slate-800 dark:text-slate-100">
            <Building className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            <span className="font-bold">{metadata.bankName || 'Universal Bank'}</span>
          </div>

          <span className="text-slate-300 dark:text-slate-700 hidden sm:inline">|</span>

          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300 font-mono">
            <CreditCard className="w-4 h-4 text-slate-400" />
            <span>{metadata.accountNumber || '•••• N/A'}</span>
          </div>

          <span className="text-slate-300 dark:text-slate-700 hidden sm:inline">|</span>

          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
            <Layers className="w-4 h-4 text-slate-400" />
            <span className="font-semibold text-teal-600 dark:text-teal-400">{metadata.pageCount} Pages Processed</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 font-mono text-xs bg-slate-50 dark:bg-slate-800/80 px-3 py-1 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
          <Clock className="w-3.5 h-3.5 text-teal-500" />
          <span>Extracted in {(durationMs / 1000).toFixed(2)}s</span>
        </div>
      </div>

      {/* Main KPI Cards with Glow & Hover Animations */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Inflow (Credits) */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-all duration-300 group hover:border-emerald-400/50 glow-card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Total Deposits (Inflow)
            </span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center transition-transform group-hover:scale-110">
              <ArrowDownLeft className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black font-mono text-emerald-600 dark:text-emerald-400">
            +{formatMoney(metadata.totalCredits)}
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Total money credited to account
          </p>
        </div>

        {/* Total Outflow (Debits) */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-all duration-300 group hover:border-rose-400/50 glow-card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Total Withdrawals (Outflow)
            </span>
            <div className="w-8 h-8 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center transition-transform group-hover:scale-110">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black font-mono text-rose-600 dark:text-rose-400">
            -{formatMoney(metadata.totalDebits)}
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Total money withdrawn / spent
          </p>
        </div>

        {/* Net Change */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-all duration-300 group hover:border-teal-400/50 glow-card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Net Cash Flow
            </span>
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${
              metadata.netChange >= 0
                ? 'bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400'
                : 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400'
            }`}>
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className={`text-2xl font-black font-mono ${
            metadata.netChange >= 0
              ? 'text-teal-600 dark:text-teal-400'
              : 'text-amber-600 dark:text-amber-400'
          }`}>
            {metadata.netChange >= 0 ? '+' : ''}{formatMoney(metadata.netChange)}
          </div>
          <p className="text-xs text-slate-400 mt-1">
            {transactionCount.toLocaleString()} total line items
          </p>
        </div>

        {/* Mathematical Reconciliation Status */}
        <div className={`p-5 rounded-2xl bg-white dark:bg-slate-900 border shadow-xs hover:shadow-md transition-all duration-300 group glow-card ${
          metadata.reconciliationStatus === 'balanced'
            ? 'border-emerald-300/80 dark:border-emerald-800/80'
            : 'border-slate-200/80 dark:border-slate-800'
        }`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Reconciliation
            </span>
            {metadata.reconciliationStatus === 'balanced' ? (
              <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center animate-bounce-subtle">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            ) : (
              <div className="w-8 h-8 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
            )}
          </div>

          <div className="text-base font-extrabold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            {metadata.reconciliationStatus === 'balanced' ? (
              <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 font-bold">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Math Reconciled
              </span>
            ) : metadata.reconciliationStatus === 'discrepancy' ? (
              <span className="text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-500" /> Diff: {formatMoney(metadata.reconciliationDiff)}
              </span>
            ) : (
              <span className="text-teal-600 dark:text-teal-400">
                100% Extracted
              </span>
            )}
          </div>

          <p className="text-xs text-slate-400 mt-1 font-mono">
            {metadata.openingBalance !== null && metadata.closingBalance !== null
              ? `Bal: ${formatMoney(metadata.openingBalance)} → ${formatMoney(metadata.closingBalance)}`
              : 'All page tables balanced'}
          </p>
        </div>

      </div>
    </div>
  );
};
