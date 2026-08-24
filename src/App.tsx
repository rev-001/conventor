import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, Layers, ArrowLeft, RefreshCw, FileText, CheckCircle2, AlertCircle, Zap, Shield, FileSpreadsheet, ArrowRight, User, Globe, CheckSquare } from 'lucide-react';
import { Header, AppPage } from './components/Header';
import { FileDropzone } from './components/FileDropzone';
import { ProcessingModal } from './components/ProcessingModal';
import { AnalyticsSummary } from './components/AnalyticsSummary';
import { DataTable } from './components/DataTable';
import { ExportToolbar } from './components/ExportToolbar';
import { BatchManager } from './components/BatchManager';
import { FeaturesSection } from './components/FeaturesSection';
import { PdfViewerModal } from './components/PdfViewerModal';
import { ApiDocsModal } from './components/ApiDocsModal';
import { AboutModal } from './components/AboutModal';
import { AuthModal } from './components/AuthModal';
import { ColorPalettePicker } from './components/ColorPalettePicker';
import { ChecklistModal } from './components/ChecklistModal';
import { AnimatedBackground } from './components/AnimatedBackground';
import { Footer } from './components/Footer';

// Standalone Pages
import { PricingPage } from './pages/PricingPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import { BlogPage } from './pages/BlogPage';
import { ApiDocsPage } from './pages/ApiDocsPage';
import { AccountSettingsPage } from './pages/AccountSettingsPage';

import { useAuth } from './context/AuthContext';
import { useTheme } from './context/ThemeContext';
import { extractPdfData } from './lib/pdfExtractor';
import { parseBankStatement } from './lib/statementParser';
import { SAMPLE_PRESETS, SampleStatementPreset } from './lib/sampleStatements';
import { ConversionResult, ProcessingProgress, Transaction } from './types';

export function AppContent() {
  const { currentThemeConfig } = useTheme();
  const { recordConversion } = useAuth();

  // Page Routing State
  const [activePage, setActivePage] = useState<AppPage>('converter');

  // Conversion & Results state
  const [currentResult, setCurrentResult] = useState<ConversionResult | null>(null);
  const [batchResults, setBatchResults] = useState<ConversionResult[]>([]);

  // Modals state
  const [showPdfViewer, setShowPdfViewer] = useState(false);
  const [selectedPdfPage, setSelectedPdfPage] = useState<number>(1);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showChecklistModal, setShowChecklistModal] = useState(false);

  // Streaming Processing state
  const [progress, setProgress] = useState<ProcessingProgress>({
    status: 'idle',
    currentPage: 0,
    totalPages: 0,
    progressPct: 0,
    transactionsFound: 0,
    currentFileName: '',
  });

  // Convert uploaded PDF files
  const handleProcessFiles = async (
    files: File[],
    pageRange?: { start?: number; end?: number }
  ) => {
    if (files.length === 0) return;

    const startTime = performance.now();
    const newBatchResults: ConversionResult[] = [];

    for (let fIdx = 0; fIdx < files.length; fIdx++) {
      const file = files[fIdx];

      setProgress({
        status: 'reading_file',
        currentPage: 1,
        totalPages: 1,
        progressPct: 5,
        transactionsFound: 0,
        currentFileName: file.name,
      });

      try {
        const arrayBuffer = await file.arrayBuffer();

        // Extract PDF pages up to 1000 pages with streaming progress callback
        const extracted = await extractPdfData(
          arrayBuffer,
          pageRange,
          (prog) => {
            const elapsedSec = (performance.now() - startTime) / 1000;
            const pagesExtracted = prog.currentPage;
            const speed = elapsedSec > 0 ? Math.round(pagesExtracted / elapsedSec) : 0;
            const remainingPages = prog.totalPages - pagesExtracted;
            const eta = speed > 0 ? Math.round(remainingPages / speed) : 0;

            setProgress({
              status: 'extracting_pages',
              currentPage: prog.currentPage,
              totalPages: prog.totalPages,
              progressPct: Math.min(95, Math.max(10, prog.percent)),
              transactionsFound: Math.round(prog.currentPage * 12),
              currentFileName: file.name,
              speedPagesPerSec: speed,
              etaSeconds: eta,
            });
          },
          1000 // Max 1000 pages
        );

        setProgress((prev) => ({
          ...prev,
          status: 'detecting_tables',
          progressPct: 96,
        }));

        // Algorithmic Table & Transaction Parser
        const conversionResult = parseBankStatement(extracted.pages, file.name, file.size);

        newBatchResults.push(conversionResult);
        recordConversion(conversionResult.pageCount, conversionResult.transactions.length);

        // If single file, immediately set as active
        if (files.length === 1) {
          setCurrentResult(conversionResult);
        }
      } catch (err: any) {
        console.error('Error parsing PDF:', err);
        setProgress((prev) => ({
          ...prev,
          status: 'error',
          error: err.message || 'Failed to parse PDF bank statement.',
        }));
        return;
      }
    }

    setProgress({
      status: 'completed',
      currentPage: 0,
      totalPages: 0,
      progressPct: 100,
      transactionsFound: 0,
      currentFileName: '',
    });

    if (files.length > 1) {
      setBatchResults((prev) => [...prev, ...newBatchResults]);
      setActivePage('batch');
    }

    try {
      confetti({
        particleCount: 70,
        spread: 80,
        origin: { y: 0.6 },
      });
    } catch {
      // fallback
    }
  };

  // Preset Selection
  const handleSelectPreset = (preset: SampleStatementPreset) => {
    const generatedResult = preset.generator();
    setCurrentResult(generatedResult);
    recordConversion(generatedResult.pageCount, generatedResult.transactions.length);
    setActivePage('converter');

    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
      });
    } catch {
      // fallback
    }
  };

  // Update Transactions from table edits
  const handleUpdateTransactions = (updatedTransactions: Transaction[]) => {
    if (!currentResult) return;

    let totalDebits = 0;
    let totalCredits = 0;

    for (const tx of updatedTransactions) {
      if (tx.debit !== null && tx.debit > 0) totalDebits += tx.debit;
      if (tx.credit !== null && tx.credit > 0) totalCredits += tx.credit;
    }

    const netChange = totalCredits - totalDebits;

    const updatedMetadata = {
      ...currentResult.metadata,
      totalDebits: Math.round(totalDebits * 100) / 100,
      totalCredits: Math.round(totalCredits * 100) / 100,
      netChange: Math.round(netChange * 100) / 100,
    };

    setCurrentResult({
      ...currentResult,
      transactions: updatedTransactions,
      metadata: updatedMetadata,
    });
  };

  const handleOpenPdfPage = (page: number) => {
    setSelectedPdfPage(page);
    setShowPdfViewer(true);
  };

  const handleResetConverter = () => {
    setCurrentResult(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200 bg-grid-pattern relative">
      
      {/* Background Floating Animated Mesh Orbs & Particles */}
      <AnimatedBackground />

      {/* Header */}
      <Header
        activePage={activePage}
        setActivePage={setActivePage}
        onOpenAuth={() => setShowAuthModal(true)}
        onOpenColorPicker={() => setShowColorPicker(true)}
        onOpenChecklist={() => setShowChecklistModal(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 relative z-10">
        
        {/* PAGE 1: Main Converter */}
        {activePage === 'converter' && (
          <div className="space-y-10">
            
            {/* If NO file is converted yet: Hero & Dropzone */}
            {!currentResult ? (
              <div className="space-y-10 animate-fade-in">
                {/* Hero Headline with Shimmer Animation */}
                <div className="text-center max-w-3xl mx-auto space-y-4">
                  
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50/90 dark:bg-teal-950/80 text-teal-700 dark:text-teal-300 text-xs font-semibold border border-teal-200 dark:border-teal-800/80 shadow-xs backdrop-blur-xs animate-bounce-subtle">
                    <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    <span>BSC Unlimited • Uncapped 1,000 Pages Support</span>
                  </div>

                  <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.15]">
                    The world&apos;s most trusted <br className="hidden sm:inline" />
                    <span className="text-shimmer">
                      bank statement converter
                    </span>
                  </h1>

                  <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
                    Convert multi-page PDF bank statements from 1000s of banks worldwide into clean Excel (XLSX), CSV, and QBO formats — with <strong className="text-teal-600 dark:text-teal-400 font-bold">1,000 pages per file</strong> and zero limits on <strong className="text-slate-900 dark:text-white">BSC Unlimited</strong>.
                  </p>
                </div>

                {/* Dropzone Area */}
                <FileDropzone
                  onFilesSelected={handleProcessFiles}
                  onSelectPreset={handleSelectPreset}
                  isProcessing={progress.status !== 'idle' && progress.status !== 'completed'}
                />

                {/* Trust & Features Section */}
                <FeaturesSection />
              </div>
            ) : (
              /* If File IS converted: Results & Interactive Table Review */
              <div className="space-y-6 animate-fade-in">
                
                {/* Back to Upload / File Name Breadcrumb */}
                <div className="flex items-center justify-between">
                  <button
                    onClick={handleResetConverter}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Convert Another Document</span>
                  </button>

                  <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
                    <FileText className="w-3.5 h-3.5 text-teal-500" />
                    <span>File: <strong className="text-slate-800 dark:text-slate-200">{currentResult.fileName}</strong></span>
                  </div>
                </div>

                {/* Financial KPI Summary Cards */}
                <AnalyticsSummary
                  metadata={currentResult.metadata}
                  transactionCount={currentResult.transactions.length}
                  durationMs={currentResult.durationMs}
                />

                {/* Export Action Toolbar */}
                <ExportToolbar
                  transactions={currentResult.transactions}
                  metadata={currentResult.metadata}
                  onReset={handleResetConverter}
                  onOpenPdfViewer={() => {
                    setSelectedPdfPage(1);
                    setShowPdfViewer(true);
                  }}
                />

                {/* Interactive Data Table Grid */}
                <DataTable
                  transactions={currentResult.transactions}
                  onUpdateTransactions={handleUpdateTransactions}
                  currencySymbol={currentResult.metadata.currency.includes('GBP') ? '£' : '$'}
                  onOpenPdfPage={handleOpenPdfPage}
                />

              </div>
            )}

          </div>
        )}

        {/* PAGE 2: Batch Processing Mode */}
        {activePage === 'batch' && (
          <BatchManager
            batchResults={batchResults}
            onAddMoreFiles={() => setActivePage('converter')}
            onRemoveResult={(id) => setBatchResults((prev) => prev.filter((r) => r.id !== id))}
            onClearAll={() => setBatchResults([])}
            onSelectStatement={(res) => {
              setCurrentResult(res);
              setActivePage('converter');
            }}
          />
        )}

        {/* PAGE 3: Sample Statement Presets */}
        {activePage === 'samples' && (
          <div className="max-w-5xl mx-auto space-y-8 animate-fade-in">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Sample Bank Statements & 1000-Page Benchmarks
              </h2>
              <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400">
                Test the conversion engine instantly with realistic multi-page statements or stress-test with 1,000 pages.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {SAMPLE_PRESETS.map((preset) => (
                <div
                  key={preset.id}
                  className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:border-teal-500 transition-all hover:shadow-xl hover:shadow-teal-500/5 group glow-card"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-base text-slate-800 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                        {preset.name}
                      </span>
                      <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                        preset.pageCount >= 50
                          ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                          : 'bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-teal-300'
                      }`}>
                        {preset.badge || `${preset.pageCount} Pages`}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {preset.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <span className="text-xs text-slate-400 font-mono">
                      {preset.currency}
                    </span>
                    <button
                      onClick={() => handleSelectPreset(preset)}
                      className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold shadow-md shadow-teal-500/20 transition-all hover:scale-105 active:scale-95 flex items-center gap-1.5"
                    >
                      <span>Convert Sample</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PAGE 4: Pricing */}
        {activePage === 'pricing' && (
          <PricingPage onSelectPlan={() => setActivePage('converter')} />
        )}

        {/* PAGE 5: Developer API */}
        {activePage === 'api' && (
          <ApiDocsPage />
        )}

        {/* PAGE 6: Blog & Tutorials */}
        {activePage === 'blog' && (
          <BlogPage />
        )}

        {/* PAGE 7: About */}
        {activePage === 'about' && (
          <AboutPage />
        )}

        {/* PAGE 8: Contact */}
        {activePage === 'contact' && (
          <ContactPage />
        )}

        {/* PAGE 9: Privacy */}
        {activePage === 'privacy' && (
          <PrivacyPage />
        )}

        {/* PAGE 10: Terms */}
        {activePage === 'terms' && (
          <TermsPage />
        )}

        {/* PAGE 11: Settings */}
        {activePage === 'settings' && (
          <AccountSettingsPage />
        )}

      </main>

      {/* Real-time Streaming Progress Modal */}
      <ProcessingModal
        progress={progress}
        onCancel={() =>
          setProgress({
            status: 'idle',
            currentPage: 0,
            totalPages: 0,
            progressPct: 0,
            transactionsFound: 0,
            currentFileName: '',
          })
        }
      />

      {/* PDF Inspection Viewer Modal */}
      {showPdfViewer && currentResult && (
        <PdfViewerModal
          conversionResult={currentResult}
          initialPage={selectedPdfPage}
          onClose={() => setShowPdfViewer(false)}
        />
      )}

      {/* Color Palette Picker Modal */}
      <ColorPalettePicker
        isOpen={showColorPicker}
        onClose={() => setShowColorPicker(false)}
      />

      {/* User Login & Register Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />

      {/* Requirements Checklist Modal */}
      <ChecklistModal
        isOpen={showChecklistModal}
        onClose={() => setShowChecklistModal(false)}
      />

      {/* Footer */}
      <Footer
        setActivePage={setActivePage}
        onOpenChecklist={() => setShowChecklistModal(true)}
      />

    </div>
  );
}

export function App() {
  return (
    <AppContent />
  );
}

export default App;
