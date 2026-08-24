import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, Sparkles, AlertCircle, CheckCircle2, Sliders, Shield, Zap, ArrowRight, Layers } from 'lucide-react';
import { SAMPLE_PRESETS, SampleStatementPreset } from '../lib/sampleStatements';

interface FileDropzoneProps {
  onFilesSelected: (files: File[], pageRange?: { start?: number; end?: number }) => void;
  onSelectPreset: (preset: SampleStatementPreset) => void;
  isProcessing: boolean;
}

export const FileDropzone: React.FC<FileDropzoneProps> = ({
  onFilesSelected,
  onSelectPreset,
  isProcessing,
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [pageRangeMode, setPageRangeMode] = useState<'all' | 'custom'>('all');
  const [startPage, setStartPage] = useState<number>(1);
  const [endPage, setEndPage] = useState<number>(1000);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    setErrorMessage(null);

    const droppedFiles = Array.from(e.dataTransfer.files).filter(
      (f) => f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf') || f.type.startsWith('image/')
    );

    if (droppedFiles.length === 0) {
      setErrorMessage('Please upload PDF bank statement documents or image files.');
      return;
    }

    handleTriggerConversion(droppedFiles);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMessage(null);
    if (e.target.files && e.target.files.length > 0) {
      const files = Array.from(e.target.files);
      handleTriggerConversion(files);
    }
  };

  const handleTriggerConversion = (files: File[]) => {
    const range = pageRangeMode === 'custom' ? { start: startPage, end: endPage } : undefined;
    onFilesSelected(files, range);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Main Animated Dropzone Box */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative group border-2 border-dashed rounded-3xl p-8 sm:p-14 text-center cursor-pointer transition-all duration-500 overflow-hidden ${
          isDragOver
            ? 'border-teal-500 bg-teal-50/80 dark:bg-teal-950/50 scale-[1.015] shadow-2xl shadow-teal-500/20'
            : 'border-slate-300 dark:border-slate-700/80 bg-white dark:bg-slate-900/70 hover:border-teal-400 dark:hover:border-teal-500 hover:shadow-xl hover:shadow-teal-500/5 dark:hover:shadow-none'
        }`}
      >
        {/* Animated Laser Scanning Line Effect when Dragging */}
        {isDragOver && (
          <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-teal-400 to-transparent animate-scan pointer-events-none shadow-[0_0_15px_rgba(20,184,166,0.8)]" />
        )}

        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileInputChange}
          accept="application/pdf,image/*"
          multiple
          className="hidden"
        />

        {/* Floating Top Badge */}
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-teal-500 via-emerald-500 to-teal-500 text-white text-xs font-semibold px-4 py-1 rounded-full shadow-lg shadow-teal-500/25 flex items-center gap-1.5 animate-pulse-slow">
          <Zap className="w-3.5 h-3.5 fill-white" />
          <span>StatementFlow Engine • Up to 1,000 Pages Free</span>
        </div>

        {/* Floating Icon with gentle bobbing animation */}
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-6 rounded-3xl bg-gradient-to-tr from-teal-50 to-emerald-50 dark:from-teal-950/80 dark:to-slate-800 border border-teal-100 dark:border-teal-800/80 flex items-center justify-center text-teal-600 dark:text-teal-400 group-hover:scale-110 transition-all duration-300 shadow-inner animate-float">
          <UploadCloud className="w-10 h-10 sm:w-12 sm:h-12 transition-transform duration-300 group-hover:-translate-y-1" />
          
          {/* Subtle background glow ring */}
          <div className="absolute -inset-1 rounded-3xl bg-teal-400/20 blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        </div>

        {/* Main Headings */}
        <h3 className="text-xl sm:text-3xl font-extrabold text-slate-800 dark:text-white mb-2 tracking-tight">
          Drop your PDF bank statements here
        </h3>
        <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 max-w-lg mx-auto mb-6 leading-relaxed">
          Or <span className="text-teal-600 dark:text-teal-400 font-semibold underline underline-offset-4 decoration-teal-400/60 hover:decoration-teal-500">browse files</span> from your computer. Supports multi-page PDFs up to <strong className="text-slate-700 dark:text-slate-200">1,000 pages</strong> per file.
        </p>

        {/* Trust Badges Strip */}
        <div className="inline-flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-50/80 dark:bg-slate-800/80 px-5 py-2.5 rounded-2xl border border-slate-200/80 dark:border-slate-700/60 backdrop-blur-xs">
          <span className="flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-emerald-500" />
            100% Private (Runs In-Browser)
          </span>
          <span className="text-slate-300 dark:text-slate-600 hidden sm:inline">•</span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-teal-500" />
            1000s of Global Banks
          </span>
          <span className="text-slate-300 dark:text-slate-600 hidden sm:inline">•</span>
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Auto-Reconciliation
          </span>
        </div>
      </div>

      {/* Error Message */}
      {errorMessage && (
        <div className="p-4 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-2xl text-rose-700 dark:text-rose-300 text-xs sm:text-sm flex items-center gap-2.5 animate-slide-up">
          <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Page Range Selector */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-teal-50 dark:bg-teal-950/80 text-teal-600 dark:text-teal-400 flex items-center justify-center">
            <Sliders className="w-4 h-4" />
          </div>
          <div>
            <span className="text-sm font-bold text-slate-800 dark:text-slate-100 block">
              Page Range Configuration
            </span>
            <span className="text-xs text-slate-400">
              Convert the full document or select specific page intervals
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-medium border border-slate-200/50 dark:border-slate-700/50">
            <button
              onClick={() => setPageRangeMode('all')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                pageRangeMode === 'all'
                  ? 'bg-white dark:bg-slate-700 text-teal-700 dark:text-teal-300 shadow-xs font-semibold'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              All Pages (1 - 1,000)
            </button>
            <button
              onClick={() => setPageRangeMode('custom')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                pageRangeMode === 'custom'
                  ? 'bg-white dark:bg-slate-700 text-teal-700 dark:text-teal-300 shadow-xs font-semibold'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              Custom Range
            </button>
          </div>

          {pageRangeMode === 'custom' && (
            <div className="flex items-center gap-2 text-xs bg-slate-50 dark:bg-slate-800/80 p-1.5 rounded-xl border border-slate-200 dark:border-slate-700">
              <span className="text-slate-500 font-medium">From:</span>
              <input
                type="number"
                min="1"
                max="1000"
                value={startPage}
                onChange={(e) => setStartPage(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-14 px-1.5 py-0.5 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg text-center font-mono text-xs font-bold"
              />
              <span className="text-slate-500 font-medium">To:</span>
              <input
                type="number"
                min="1"
                max="1000"
                value={endPage}
                onChange={(e) => setEndPage(Math.min(1000, parseInt(e.target.value) || 1000))}
                className="w-14 px-1.5 py-0.5 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg text-center font-mono text-xs font-bold"
              />
            </div>
          )}
        </div>
      </div>

      {/* Quick Instant Demo Samples */}
      <div className="pt-2">
        <div className="flex items-center justify-between mb-3.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-teal-500" />
            Instant Demo: Test with Sample Statements
          </h4>
          <span className="text-xs text-slate-400 font-medium">1-Click Live Test</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {SAMPLE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              onClick={() => onSelectPreset(preset)}
              disabled={isProcessing}
              className="text-left p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 hover:border-teal-500 dark:hover:border-teal-500 hover:shadow-lg hover:shadow-teal-500/5 transition-all duration-300 group relative overflow-hidden glow-card"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-sm text-slate-800 dark:text-slate-100 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors flex items-center gap-1">
                  {preset.name}
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-teal-500" />
                </span>
                <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                  preset.pageCount >= 50
                    ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-300/40 dark:border-amber-800/40'
                    : 'bg-teal-100 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 border border-teal-300/40 dark:border-teal-800/40'
                }`}>
                  {preset.badge || `${preset.pageCount} Pages`}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                {preset.description}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
