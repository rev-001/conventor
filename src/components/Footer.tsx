import React from 'react';
import { ShieldCheck, Zap, Globe, Heart, Sparkles, CheckSquare } from 'lucide-react';
import { AppPage } from './Header';
import { useTheme } from '../context/ThemeContext';

interface FooterProps {
  setActivePage: (page: AppPage) => void;
  onOpenChecklist: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setActivePage, onOpenChecklist }) => {
  const { currentThemeConfig } = useTheme();

  return (
    <footer className="mt-28 border-t border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-slate-900/90 text-slate-500 dark:text-slate-400 py-12 transition-colors relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Footer Top Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-xs">
          
          {/* Col 1: Brand & WAN info */}
          <div className="col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <div className={`flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-br ${currentThemeConfig.gradient} text-white font-black text-xs shadow-sm`}>
                BSC
              </div>
              <span className="font-extrabold text-slate-900 dark:text-white text-sm">
                BSC Unlimited
              </span>
            </div>

            <p className="text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm">
              Universal in-browser PDF bank statement converter. Supports up to 1,000 pages per file with 100% private local execution and multi-format financial exports.
            </p>

            {/* Network Ready Pill */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-mono text-slate-600 dark:text-slate-300">
              <Globe className="w-3.5 h-3.5 text-teal-500" />
              <span>WAN / LAN Ready: <strong>http://10.215.4.195:5173</strong></span>
            </div>
          </div>

          {/* Col 2: Converter Tools */}
          <div className="space-y-3">
            <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px]">
              Tools
            </h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => setActivePage('converter')} className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
                  PDF Converter (1,000 Pgs)
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('batch')} className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
                  Multi-Statement Merger
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('samples')} className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
                  Demo Statement Presets
                </button>
              </li>
              <li>
                <button onClick={onOpenChecklist} className="hover:text-emerald-500 transition-colors flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold">
                  <CheckSquare className="w-3.5 h-3.5" />
                  <span>Feature Checklist</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Developers & API */}
          <div className="space-y-3">
            <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px]">
              Developers
            </h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => setActivePage('api')} className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
                  REST API & cURL Docs
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('pricing')} className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
                  Free Unlimited Pricing
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('blog')} className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
                  Accounting Blog
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Trust & Legal */}
          <div className="space-y-3">
            <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px]">
              Company & Legal
            </h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => setActivePage('about')} className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
                  About BSC Unlimited
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('contact')} className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
                  Contact Support
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('privacy')} className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
                  Privacy Policy (Zero-Log)
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('terms')} className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
                  Terms of Service
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <p>
            © {new Date().getFullYear()} BSC Unlimited (Bank Statement Converter). Built for high-volume financial accounting and forensic audits.
          </p>
          <div className="flex items-center gap-4">
            <span>100% Client-Side Encryption</span>
            <span>•</span>
            <span>Global Multi-Bank Engine</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
