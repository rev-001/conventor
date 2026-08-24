import React, { useState } from 'react';
import { FileText, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, ZoomIn, ZoomOut, Layers, X } from 'lucide-react';
import { ConversionResult } from '../types';

interface PdfViewerModalProps {
  conversionResult: ConversionResult;
  initialPage?: number;
  onClose: () => void;
}

export const PdfViewerModal: React.FC<PdfViewerModalProps> = ({
  conversionResult,
  initialPage = 1,
  onClose,
}) => {
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [fontSize, setFontSize] = useState(13);

  const totalPages = conversionResult.pageCount;
  const currentPageData = conversionResult.extractedPages.find((p) => p.pageNum === currentPage);

  // Transactions on this specific page
  const pageTransactions = conversionResult.transactions.filter((t) => t.page === currentPage);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/80 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-5xl h-[85vh] bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden animate-slide-up">
        
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-850">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-teal-50 dark:bg-teal-950 text-teal-600 dark:text-teal-400 flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-slate-800 dark:text-white truncate max-w-[320px] sm:max-w-md">
                PDF Inspector — {conversionResult.fileName}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {totalPages} total pages • {pageTransactions.length} transactions detected on Page {currentPage}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Viewer Navigation Bar */}
        <div className="px-4 py-3 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
          {/* Page Jumper */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
              className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-700 disabled:opacity-30 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <ChevronsLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-700 disabled:opacity-30 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5 px-2 font-mono">
              <span>Page</span>
              <input
                type="number"
                min={1}
                max={totalPages}
                value={currentPage}
                onChange={(e) => {
                  const val = parseInt(e.target.value);
                  if (val >= 1 && val <= totalPages) setCurrentPage(val);
                }}
                className="w-14 px-1.5 py-1 text-center bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-xs font-bold"
              />
              <span>of {totalPages}</span>
            </div>

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-700 disabled:opacity-30 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-700 disabled:opacity-30 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <ChevronsRight className="w-4 h-4" />
            </button>
          </div>

          {/* Zoom controls */}
          <div className="flex items-center gap-2">
            <span className="text-slate-400">Font size:</span>
            <button
              onClick={() => setFontSize((s) => Math.max(10, s - 1))}
              className="p-1 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="font-mono">{fontSize}px</span>
            <button
              onClick={() => setFontSize((s) => Math.min(20, s + 1))}
              className="p-1 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Content Body: Split view (Extracted Lines on Left + Detected Parsed Rows on Right) */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-slate-800 overflow-hidden">
          
          {/* Left: Raw Extracted Page Text */}
          <div className="p-4 sm:p-6 overflow-y-auto bg-slate-50/50 dark:bg-slate-950/40">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Extracted Document Layer (Page {currentPage})
              </span>
              <span className="text-[11px] font-mono text-slate-400">
                {currentPageData?.itemsCount || 0} text elements
              </span>
            </div>

            <div
              className="font-mono bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 whitespace-pre-wrap leading-relaxed text-slate-800 dark:text-slate-200 shadow-inner"
              style={{ fontSize: `${fontSize}px` }}
            >
              {currentPageData?.text || 'No text extracted for this page.'}
            </div>
          </div>

          {/* Right: Parsed Transactions on this page */}
          <div className="p-4 sm:p-6 overflow-y-auto bg-white dark:bg-slate-900">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
                Detected Transactions ({pageTransactions.length})
              </span>
              <span className="text-[11px] text-slate-400">
                Table Parser Output
              </span>
            </div>

            {pageTransactions.length === 0 ? (
              <div className="p-8 text-center text-slate-400 text-xs">
                No individual transaction rows found on this page (likely cover page, summary, or legal notices).
              </div>
            ) : (
              <div className="space-y-2 font-mono text-xs">
                {pageTransactions.map((tx, idx) => (
                  <div
                    key={tx.id}
                    className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-start justify-between gap-3 hover:border-teal-500 transition-colors"
                  >
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-700 dark:text-slate-200">{tx.date}</span>
                        {tx.reference && (
                          <span className="px-1.5 py-0.2 rounded bg-slate-200 dark:bg-slate-700 text-[10px] text-slate-600 dark:text-slate-300">
                            #{tx.reference}
                          </span>
                        )}
                      </div>
                      <p className="font-sans text-xs text-slate-800 dark:text-slate-100 font-medium">
                        {tx.description}
                      </p>
                    </div>

                    <div className="text-right">
                      {tx.debit !== null && (
                        <div className="font-bold text-rose-600 dark:text-rose-400">
                          -${tx.debit.toFixed(2)}
                        </div>
                      )}
                      {tx.credit !== null && (
                        <div className="font-bold text-emerald-600 dark:text-emerald-400">
                          +${tx.credit.toFixed(2)}
                        </div>
                      )}
                      {tx.balance !== null && (
                        <div className="text-[10px] text-slate-400">
                          Bal: ${tx.balance.toFixed(2)}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
