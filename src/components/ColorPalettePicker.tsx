import React from 'react';
import { Palette, Check, Sparkles, X } from 'lucide-react';
import { COLOR_THEMES, ColorTheme, useTheme } from '../context/ThemeContext';

interface ColorPalettePickerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ColorPalettePicker: React.FC<ColorPalettePickerProps> = ({ isOpen, onClose }) => {
  const { colorTheme, setColorTheme } = useTheme();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-fade-in">
      <div className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-5 animate-slide-up">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-teal-50 dark:bg-teal-950 text-teal-600 dark:text-teal-400 flex items-center justify-center">
              <Palette className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-800 dark:text-white">
                Color Palette Theme
              </h3>
              <p className="text-[11px] text-slate-400">
                Personalize your workspace aesthetic
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Color Options List */}
        <div className="space-y-2.5">
          {(Object.keys(COLOR_THEMES) as ColorTheme[]).map((themeKey) => {
            const theme = COLOR_THEMES[themeKey];
            const isSelected = colorTheme === themeKey;

            return (
              <button
                key={themeKey}
                onClick={() => setColorTheme(themeKey)}
                className={`w-full p-3 rounded-2xl border flex items-center justify-between transition-all duration-200 ${
                  isSelected
                    ? 'border-slate-900 dark:border-white bg-slate-50 dark:bg-slate-800/90 shadow-sm scale-[1.02]'
                    : 'border-slate-200/80 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-700 bg-white dark:bg-slate-900/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  {/* Swatch Bubble */}
                  <div
                    className="w-7 h-7 rounded-xl shadow-xs flex items-center justify-center"
                    style={{ backgroundColor: theme.previewColor }}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5 text-white stroke-[3]" />}
                  </div>

                  <div className="text-left">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">
                      {theme.name}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {themeKey === 'teal'
                        ? 'Fintech & StatementFlow signature'
                        : themeKey === 'indigo'
                        ? 'Modern Stripe & Linear aesthetic'
                        : themeKey === 'sapphire'
                        ? 'Corporate & Investment banking'
                        : themeKey === 'gold'
                        ? 'Executive & Wealth management'
                        : 'Clean Eco & Wealth Green'}
                    </span>
                  </div>
                </div>

                {isSelected && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900">
                    Active
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Done Button */}
        <div className="pt-2 flex justify-end">
          <button
            onClick={onClose}
            className="w-full py-2.5 bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-100 text-white dark:text-slate-900 rounded-xl text-xs font-bold transition-all shadow-md"
          >
            Apply Theme
          </button>
        </div>

      </div>
    </div>
  );
};
