import React from 'react';
import { useTheme } from '../context/ThemeContext';

export const AnimatedBackground: React.FC = () => {
  const { colorTheme, darkMode } = useTheme();

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      
      {/* Dynamic Animated Glowing Orbs */}
      <div
        className={`absolute -top-32 -left-32 w-96 h-96 sm:w-[500px] sm:h-[500px] rounded-full blur-[100px] opacity-40 dark:opacity-25 transition-all duration-1000 animate-float ${
          colorTheme === 'teal'
            ? 'bg-teal-400 dark:bg-teal-600'
            : colorTheme === 'indigo'
            ? 'bg-indigo-400 dark:bg-indigo-600'
            : colorTheme === 'sapphire'
            ? 'bg-sky-400 dark:bg-blue-600'
            : colorTheme === 'gold'
            ? 'bg-amber-400 dark:bg-yellow-600'
            : 'bg-emerald-400 dark:bg-emerald-600'
        }`}
      />

      <div
        className={`absolute top-1/3 -right-32 w-96 h-96 sm:w-[550px] sm:h-[550px] rounded-full blur-[120px] opacity-35 dark:opacity-20 transition-all duration-1000 animate-float [animation-delay:2s] ${
          colorTheme === 'teal'
            ? 'bg-emerald-400 dark:bg-teal-700'
            : colorTheme === 'indigo'
            ? 'bg-purple-400 dark:bg-purple-700'
            : colorTheme === 'sapphire'
            ? 'bg-cyan-400 dark:bg-sky-700'
            : colorTheme === 'gold'
            ? 'bg-orange-400 dark:bg-amber-700'
            : 'bg-teal-400 dark:bg-green-700'
        }`}
      />

      <div
        className={`absolute -bottom-40 left-1/4 w-80 h-80 sm:w-[480px] sm:h-[480px] rounded-full blur-[110px] opacity-30 dark:opacity-15 transition-all duration-1000 animate-float [animation-delay:4s] ${
          colorTheme === 'teal'
            ? 'bg-cyan-300 dark:bg-teal-800'
            : colorTheme === 'indigo'
            ? 'bg-pink-400 dark:bg-indigo-800'
            : colorTheme === 'sapphire'
            ? 'bg-blue-400 dark:bg-indigo-800'
            : colorTheme === 'gold'
            ? 'bg-yellow-300 dark:bg-orange-800'
            : 'bg-green-300 dark:bg-emerald-800'
        }`}
      />

      {/* Floating Geometric Particle Elements */}
      <svg className="absolute inset-0 w-full h-full opacity-30 dark:opacity-20" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="particle-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.8" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Floating cross & diamond markers */}
        <g className="text-slate-400 dark:text-slate-600">
          <circle cx="10%" cy="20%" r="2" fill="currentColor" className="animate-pulse-slow" />
          <circle cx="85%" cy="15%" r="3" fill="currentColor" className="animate-pulse-slow [animation-delay:1s]" />
          <circle cx="92%" cy="65%" r="2" fill="currentColor" className="animate-pulse-slow [animation-delay:2s]" />
          <circle cx="15%" cy="80%" r="2.5" fill="currentColor" className="animate-pulse-slow [animation-delay:3s]" />
          <circle cx="50%" cy="90%" r="2" fill="currentColor" className="animate-pulse-slow [animation-delay:1.5s]" />

          {/* Plus marks */}
          <path d="M 200,120 L 210,120 M 205,115 L 205,125" stroke="currentColor" strokeWidth="1.5" className="animate-float" />
          <path d="M 800,280 L 810,280 M 805,275 L 805,285" stroke="currentColor" strokeWidth="1.5" className="animate-float [animation-delay:2.5s]" />
          <path d="M 150,550 L 160,550 M 155,545 L 155,555" stroke="currentColor" strokeWidth="1.5" className="animate-float [animation-delay:3.5s]" />
          <path d="M 950,500 L 960,500 M 955,495 L 955,505" stroke="currentColor" strokeWidth="1.5" className="animate-float [animation-delay:1.8s]" />
        </g>
      </svg>

    </div>
  );
};
