import React from 'react';
import { BookOpen, ArrowRight, Sparkles, Clock, Calendar, Shield, FileSpreadsheet } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const BlogPage: React.FC = () => {
  const { currentThemeConfig } = useTheme();

  const articles = [
    {
      id: 'guide-1000-page-statements',
      title: 'How to Convert 1,000-Page Bank Statements into Excel in Under 1 Second',
      summary: 'Learn how modern in-browser streaming WebAssembly and Web Workers enable instantaneous extraction of 12,000+ financial transactions without crashing memory.',
      date: 'August 24, 2026',
      readTime: '4 min read',
      tag: 'Performance',
      author: 'StatementFlow Engineering',
    },
    {
      id: 'reconciliation-formula-guide',
      title: 'Mastering Bank Statement Reconciliation: Starting Balance + Credits - Debits = Ending Balance',
      summary: 'A step-by-step mathematical breakdown of how to detect anomalies, skipped lines, and multi-line wrap errors when auditing financial PDFs.',
      date: 'August 20, 2026',
      readTime: '6 min read',
      tag: 'Accounting & Audits',
      author: 'Financial Data Team',
    },
    {
      id: 'quickbooks-qbo-ofx-workflow',
      title: 'Importing Converted Statements Directly into QuickBooks Online, Desktop & Xero',
      summary: 'Avoid manual transaction typing by formatting bank data into clean QBO and OFX standard interchange files ready for 1-click accounting sync.',
      date: 'August 16, 2026',
      readTime: '5 min read',
      tag: 'QuickBooks & Xero',
      author: 'Integration Team',
    },
    {
      id: 'global-bank-formats',
      title: 'Decoding Multi-Bank Column Conventions: US, UK, Canada & Global Formats',
      summary: 'Understanding the differences between 2-column debit/credit layouts, single-column CR/DR markers, and UK Sort Code structures.',
      date: 'August 10, 2026',
      readTime: '7 min read',
      tag: 'Bank Standards',
      author: 'Parser Research',
    },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto space-y-12 animate-fade-in text-slate-800 dark:text-slate-200">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 dark:bg-teal-950/80 text-teal-700 dark:text-teal-300 text-xs font-bold border border-teal-200 dark:border-teal-800 animate-bounce-subtle">
          <BookOpen className="w-3.5 h-3.5 text-teal-500" />
          <span>Guides, Tutorials & Best Practices</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
          Accounting & <span className={`bg-gradient-to-r ${currentThemeConfig.gradient} bg-clip-text text-transparent`}>Engineering Blog</span>
        </h1>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
          In-depth technical guides on bank statement OCR, Excel automation, and financial audit workflows.
        </p>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {articles.map((article) => (
          <article
            key={article.id}
            className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:border-teal-500 dark:hover:border-teal-500 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group glow-card"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-teal-600 dark:text-teal-400 border border-slate-200 dark:border-slate-700">
                  {article.tag}
                </span>
                <span className="text-slate-400 flex items-center gap-1 font-mono text-[11px]">
                  <Clock className="w-3 h-3" />
                  {article.readTime}
                </span>
              </div>

              <h2 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors leading-snug">
                {article.title}
              </h2>

              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {article.summary}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span>{article.date}</span>
              <span className="font-semibold text-teal-600 dark:text-teal-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Read Guide <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </article>
        ))}
      </div>

    </div>
  );
};
