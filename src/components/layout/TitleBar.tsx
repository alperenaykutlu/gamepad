import React from 'react';
import { Gamepad2, Minus, Square, X } from 'lucide-react';

interface TitleBarProps {
  isAppRunning?: boolean;
}

export const TitleBar: React.FC<TitleBarProps> = ({ isAppRunning = true }) => {
  return (
    <header className="h-12 bg-[#060c18] border-b border-[#142035] flex items-center justify-between px-4 select-none drag-region">
      {/* Left: Branding & Tagline */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-md shadow-blue-500/30">
          <Gamepad2 className="w-5 h-5 text-white" />
        </div>
        <div className="flex items-baseline gap-3">
          <span className="text-base font-bold text-white tracking-wide">
            GameLink Pro
          </span>
          <span className="hidden sm:inline-block text-xs text-slate-400 font-normal">
            Telefonlarınızı bağlayın, oyunları birlikte yönetin.
          </span>
        </div>
      </div>

      {/* Right: Status Badge & Window Controls */}
      <div className="flex items-center gap-4 no-drag">
        {/* Status Indicator */}
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#0a1829] border border-emerald-900/40">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-xs font-medium text-emerald-400">
            {isAppRunning ? 'Uygulama Çalışıyor' : 'Bağlantı Bekleniyor'}
          </span>
        </div>

        {/* Window controls */}
        <div className="flex items-center space-x-1 text-slate-400">
          <button 
            type="button"
            title="Küçült"
            className="w-7 h-7 flex items-center justify-center rounded hover:bg-slate-800/60 hover:text-white transition-colors"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <button 
            type="button"
            title="Büyüt"
            className="w-7 h-7 flex items-center justify-center rounded hover:bg-slate-800/60 hover:text-white transition-colors"
          >
            <Square className="w-3 h-3" />
          </button>
          <button 
            type="button"
            title="Kapat"
            className="w-7 h-7 flex items-center justify-center rounded hover:bg-red-600 hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
};
