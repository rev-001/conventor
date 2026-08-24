import React, { useState } from 'react';
import {
  FileSpreadsheet,
  FileText,
  Code,
  Download,
  Copy,
  Check,
  Settings2,
  RefreshCw,
  Sparkles,
  Layers,
  FileCode,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { BankStatementMetadata, ExportOptions, Transaction } from '../types';
import { exportToExcel } from '../lib/excelExporter';
import { copyToClipboard, exportToCsv, exportToJson } from '../lib/csvExporter';
import { exportToQbo } from '../lib/ofxBuilder';

interface ExportToolbarProps {
  transactions: Transaction[];
  metadata: BankStatementMetadata;
  onReset: () => void;
  onOpenPdfViewer: () => void;
}

export const ExportToolbar: React.FC<ExportToolbarProps> = ({
  transactions,
  metadata,
  onReset,
  onOpenPdfViewer,
}) => {
  const [copied, setCopied] = useState(false);
  const [showOptionsModal, setShowOptionsModal] = useState(false);
  const [options, setOptions] = useState<ExportOptions>({
    format: 'xlsx',
    dateOrder: 'MM/DD/YYYY',
    splitDebitCredit: true,
    includeBalance: true,
    includePageNumber: true,
    includeReference: true,
    delimiter: ',',
    currencySymbol: '$',
    includeSummaryHeader: true,
    reverseOrder: false,
  });

  const fireConfetti = () => {
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
      });
    } catch {
      // fallback
    }
  };

  const handleExportExcel = () => {
    fireConfetti();
    exportToExcel(transactions, metadata, options);
  };

  const handleExportCsv = () => {
    fireConfetti();
    exportToCsv(transactions, metadata, options);
  };

  const handleExportJson = () => {
    exportToJson(transactions, metadata);
  };

  const handleExportQbo = () => {
    fireConfetti();
    exportToQbo(transactions, metadata);
  };

  const handleCopy = async () => {
    const success = await copyToClipboard(transactions, 'tsv');
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <>
      <div className="w-full flex flex-wrap items-center justify-between gap-3 p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        
        {/* Left Side: Revise / View PDF / Settings */}
        <div className="flex items-center gap-2">
          <button
            onClick={onReset}
            className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Upload New File</span>
          </button>

          <button
            onClick={onOpenPdfViewer}
            className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 hover:bg-teal-100 transition-colors flex items-center gap-1.5"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Inspect PDF ({metadata.pageCount} pgs)</span>
          </button>

          <button
            onClick={() => setShowOptionsModal(true)}
            title="Export Format Options"
            className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors border border-slate-200 dark:border-slate-700"
          >
            <Settings2 className="w-4 h-4" />
          </button>
        </div>

        {/* Right Side: Download Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Excel Button */}
          <button
            onClick={handleExportExcel}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold text-xs sm:text-sm shadow-md shadow-emerald-500/20 flex items-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Download Excel (.XLSX)</span>
          </button>

          {/* CSV Button */}
          <button
            onClick={handleExportCsv}
            className="px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-semibold text-xs sm:text-sm shadow-sm flex items-center gap-1.5 transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>CSV</span>
          </button>

          {/* QBO / QuickBooks */}
          <button
            onClick={handleExportQbo}
            title="QuickBooks & Xero OFX Format"
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-xs sm:text-sm transition-colors flex items-center gap-1.5 border border-slate-200 dark:border-slate-700"
          >
            <FileCode className="w-3.5 h-3.5 text-purple-500" />
            <span>QBO / OFX</span>
          </button>

          {/* JSON */}
          <button
            onClick={handleExportJson}
            title="JSON Format"
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-xs sm:text-sm transition-colors flex items-center gap-1.5 border border-slate-200 dark:border-slate-700"
          >
            <Code className="w-3.5 h-3.5 text-amber-500" />
            <span>JSON</span>
          </button>

          {/* Copy */}
          <button
            onClick={handleCopy}
            title="Copy TSV to paste into Excel/Google Sheets"
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors border border-slate-200 dark:border-slate-700"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>

      </div>

      {/* Export Settings Modal */}
      {showOptionsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-bold text-base text-slate-800 dark:text-white flex items-center gap-2">
                <Settings2 className="w-4 h-4 text-teal-500" />
                Export Customization Options
              </h3>
              <button
                onClick={() => setShowOptionsModal(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              <label className="flex items-center justify-between cursor-pointer">
                <span>Split Debit & Credit into 2 columns</span>
                <input
                  type="checkbox"
                  checked={options.splitDebitCredit}
                  onChange={(e) => setOptions({ ...options, splitDebitCredit: e.target.checked })}
                  className="rounded text-teal-600 focus:ring-teal-500 w-4 h-4"
                />
              </label>

              <label className="flex items-center justify-between cursor-pointer">
                <span>Include Running Balance column</span>
                <input
                  type="checkbox"
                  checked={options.includeBalance}
                  onChange={(e) => setOptions({ ...options, includeBalance: e.target.checked })}
                  className="rounded text-teal-600 focus:ring-teal-500 w-4 h-4"
                />
              </label>

              <label className="flex items-center justify-between cursor-pointer">
                <span>Include Reference / Check # column</span>
                <input
                  type="checkbox"
                  checked={options.includeReference}
                  onChange={(e) => setOptions({ ...options, includeReference: e.target.checked })}
                  className="rounded text-teal-600 focus:ring-teal-500 w-4 h-4"
                />
              </label>

              <label className="flex items-center justify-between cursor-pointer">
                <span>Include Metadata Summary block in Excel</span>
                <input
                  type="checkbox"
                  checked={options.includeSummaryHeader}
                  onChange={(e) => setOptions({ ...options, includeSummaryHeader: e.target.checked })}
                  className="rounded text-teal-600 focus:ring-teal-500 w-4 h-4"
                />
              </label>

              <label className="flex items-center justify-between cursor-pointer">
                <span>Reverse row order (Oldest ↔ Newest)</span>
                <input
                  type="checkbox"
                  checked={options.reverseOrder}
                  onChange={(e) => setOptions({ ...options, reverseOrder: e.target.checked })}
                  className="rounded text-teal-600 focus:ring-teal-500 w-4 h-4"
                />
              </label>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="block mb-1.5 font-medium">CSV Delimiter:</span>
                <select
                  value={options.delimiter}
                  onChange={(e) => setOptions({ ...options, delimiter: e.target.value as any })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs"
                >
                  <option value=",">Comma (,)</option>
                  <option value=";">Semicolon (;)</option>
                  <option value="&#9;">Tab (\t)</option>
                </select>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <button
                onClick={() => setShowOptionsModal(false)}
                className="px-4 py-2 bg-teal-600 hover:bg-teal-500 text-white rounded-xl text-xs font-semibold"
              >
                Apply & Save
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
