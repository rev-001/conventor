import React, { useState } from 'react';
import { Layers, FileText, CheckCircle2, Download, Trash2, Merge, Plus, Sparkles, FileSpreadsheet } from 'lucide-react';
import { ConversionResult, Transaction } from '../types';
import { exportToExcel } from '../lib/excelExporter';
import { exportToCsv } from '../lib/csvExporter';

interface BatchManagerProps {
  batchResults: ConversionResult[];
  onAddMoreFiles: () => void;
  onRemoveResult: (id: string) => void;
  onClearAll: () => void;
  onSelectStatement: (result: ConversionResult) => void;
}

export const BatchManager: React.FC<BatchManagerProps> = ({
  batchResults,
  onAddMoreFiles,
  onRemoveResult,
  onClearAll,
  onSelectStatement,
}) => {
  const [isMerging, setIsMerging] = useState(false);

  // Compute combined batch statistics
  const totalPages = batchResults.reduce((sum, r) => sum + r.pageCount, 0);
  const totalTransactions = batchResults.reduce((sum, r) => sum + r.transactions.length, 0);
  const totalDebits = batchResults.reduce((sum, r) => sum + r.metadata.totalDebits, 0);
  const totalCredits = batchResults.reduce((sum, r) => sum + r.metadata.totalCredits, 0);

  const handleExportCombinedMasterExcel = () => {
    setIsMerging(true);

    // Merge all transactions and sort chronologically
    const allTransactions: Transaction[] = [];
    batchResults.forEach((res) => {
      res.transactions.forEach((tx) => {
        allTransactions.push({
          ...tx,
          description: `[${res.metadata.bankName || 'Bank'}] ${tx.description}`,
        });
      });
    });

    allTransactions.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    const combinedMetadata = {
      bankName: 'Combined Master Ledger (Multi-Statement)',
      accountNumber: `${batchResults.length} Statements Merged`,
      currency: batchResults[0]?.metadata.currency || 'USD ($)',
      openingBalance: batchResults[0]?.metadata.openingBalance || null,
      closingBalance: batchResults[batchResults.length - 1]?.metadata.closingBalance || null,
      totalDebits: Math.round(totalDebits * 100) / 100,
      totalCredits: Math.round(totalCredits * 100) / 100,
      netChange: Math.round((totalCredits - totalDebits) * 100) / 100,
      pageCount: totalPages,
      fileName: `Master_Merged_Bank_Ledger_${batchResults.length}_Files.pdf`,
      fileSize: 0,
      reconciliationStatus: 'balanced' as const,
    };

    exportToExcel(allTransactions, combinedMetadata);
    setIsMerging(false);
  };

  const handleExportCombinedMasterCsv = () => {
    const allTransactions: Transaction[] = [];
    batchResults.forEach((res) => {
      res.transactions.forEach((tx) => {
        allTransactions.push({
          ...tx,
          description: `[${res.metadata.bankName || 'Bank'}] ${tx.description}`,
        });
      });
    });

    allTransactions.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    const combinedMetadata = {
      bankName: 'Combined Master Ledger',
      accountNumber: `${batchResults.length} Files`,
      currency: 'USD',
      openingBalance: null,
      closingBalance: null,
      totalDebits,
      totalCredits,
      netChange: totalCredits - totalDebits,
      pageCount: totalPages,
      fileName: 'Master_Merged_Bank_Ledger.pdf',
      fileSize: 0,
    };

    exportToCsv(allTransactions, combinedMetadata);
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6 animate-fade-in">
      {/* Batch Overview Banner */}
      <div className="p-6 bg-gradient-to-br from-slate-900 via-slate-850 to-slate-900 text-white rounded-3xl border border-slate-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-teal-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Layers className="w-4 h-4" />
            Batch Statements Processor
          </div>
          <h2 className="text-xl sm:text-2xl font-bold">
            {batchResults.length} Bank Statements in Batch
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Total of {totalPages} pages and {totalTransactions.toLocaleString()} transactions ready to export or merge.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleExportCombinedMasterExcel}
            disabled={batchResults.length === 0}
            className="px-4 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-semibold text-xs sm:text-sm rounded-xl shadow-lg shadow-teal-500/20 flex items-center gap-2 transition-all hover:scale-[1.02] disabled:opacity-50"
          >
            <Merge className="w-4 h-4" />
            <span>Merge Into 1 Master Excel</span>
          </button>

          <button
            onClick={onAddMoreFiles}
            className="px-3.5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs sm:text-sm rounded-xl border border-slate-700 flex items-center gap-1.5 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add More Statements</span>
          </button>
        </div>
      </div>

      {/* Batch Summary Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="text-xs text-slate-400">Total Statements</div>
          <div className="text-xl font-bold font-mono text-slate-800 dark:text-white mt-1">
            {batchResults.length} Files
          </div>
        </div>
        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="text-xs text-slate-400">Cumulative Pages</div>
          <div className="text-xl font-bold font-mono text-teal-600 dark:text-teal-400 mt-1">
            {totalPages} Pages
          </div>
        </div>
        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="text-xs text-slate-400">Total Credits (+)</div>
          <div className="text-xl font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-1">
            ${totalCredits.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </div>
        </div>
        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="text-xs text-slate-400">Total Debits (-)</div>
          <div className="text-xl font-bold font-mono text-rose-600 dark:text-rose-400 mt-1">
            ${totalDebits.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </div>
        </div>
      </div>

      {/* Files List Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-800 dark:text-white">
            Uploaded Statements Queue
          </h3>
          <div className="flex items-center gap-2">
            <button
              onClick={handleExportCombinedMasterCsv}
              className="text-xs font-semibold text-teal-600 dark:text-teal-400 hover:underline px-2"
            >
              Export Combined CSV
            </button>
            <button
              onClick={onClearAll}
              className="text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline px-2"
            >
              Clear All
            </button>
          </div>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {batchResults.length === 0 ? (
            <div className="p-12 text-center text-slate-400 text-sm">
              No files in the batch queue yet. Click &quot;Add More Statements&quot; to upload multiple bank statements.
            </div>
          ) : (
            batchResults.map((item, index) => (
              <div
                key={item.id}
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
              >
                <div className="flex items-start sm:items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950/80 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-800 dark:text-white truncate max-w-sm">
                      {item.fileName}
                    </h4>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      <span className="font-semibold text-teal-600 dark:text-teal-400">{item.metadata.bankName}</span>
                      <span>•</span>
                      <span>{item.pageCount} Pages</span>
                      <span>•</span>
                      <span>{item.transactions.length} Transactions</span>
                      <span>•</span>
                      <span>Reconciled: ${(item.metadata.totalCredits - item.metadata.totalDebits).toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-auto">
                  <button
                    onClick={() => onSelectStatement(item)}
                    className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors"
                  >
                    Review & Edit
                  </button>

                  <button
                    onClick={() => exportToExcel(item.transactions, item.metadata)}
                    className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold hover:bg-emerald-100 transition-colors flex items-center gap-1"
                  >
                    <Download className="w-3 h-3" />
                    Excel
                  </button>

                  <button
                    onClick={() => onRemoveResult(item.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
