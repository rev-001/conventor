import React from 'react';
import { FileText, CheckCircle2, AlertCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const TermsPage: React.FC = () => {
  const { currentThemeConfig } = useTheme();

  return (
    <div className="w-full max-w-4xl mx-auto space-y-12 animate-fade-in text-slate-800 dark:text-slate-200">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 dark:bg-teal-950/80 text-teal-700 dark:text-teal-300 text-xs font-bold border border-teal-200 dark:border-teal-800 animate-bounce-subtle">
          <FileText className="w-3.5 h-3.5 text-teal-500" />
          <span>Fair & Transparent Usage</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
          Terms of <span className={`bg-gradient-to-r ${currentThemeConfig.gradient} bg-clip-text text-transparent`}>Service</span>
        </h1>

        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Effective Date: August 2026
        </p>
      </div>

      <div className="space-y-8 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed bg-white dark:bg-slate-900 p-6 sm:p-10 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl">
        
        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            1. Acceptance of Terms
          </h3>
          <p>
            By accessing or using StatementFlow 1000, you agree to be bound by these Terms of Service. If you do not agree to these terms, you may discontinue use of the service at any time.
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            2. Permitted Use & Capacity
          </h3>
          <p>
            StatementFlow grants you a free, non-exclusive license to convert PDF bank statements and financial records up to 1,000 pages per document. You are responsible for ensuring that you have legal authorization to parse any financial documents uploaded into the converter.
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            3. Disclaimer of Financial & Tax Advice
          </h3>
          <p>
            StatementFlow 1000 is a data extraction utility. The generated Excel and CSV reports should be reviewed for accuracy prior to filing tax returns or submitting legal audits. StatementFlow does not provide certified accounting, CPA, legal, or financial advisory services.
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            4. Limitation of Liability
          </h3>
          <p>
            In no event shall StatementFlow or its contributors be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of the extracted transaction tables.
          </p>
        </section>

      </div>

    </div>
  );
};
