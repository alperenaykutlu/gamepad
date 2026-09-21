import React from 'react';
import { Wifi } from 'lucide-react';

interface StatusBarProps {
  connectedCount?: number;
  totalCount?: number;
  version?: string;
  isInternetActive?: boolean;
}

export const StatusBar: React.FC<StatusBarProps> = ({
  connectedCount = 4,
  totalCount = 4,
  version = 'v1.0.0',
  isInternetActive = true,
}) => {
  return (
    <footer className="h-8 bg-[#040812] border-t border-[#111b2e] flex items-center justify-between px-5 text-xs text-slate-400 select-none">
      {/* Left items */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          <span className="text-slate-300 font-medium">
            {connectedCount}/{totalCount} cihaz bağlı
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Wifi className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-slate-300 font-medium">
            {isInternetActive ? 'İnternet bağlantısı aktif' : 'Çevrimdışı'}
          </span>
        </div>
      </div>

      {/* Right items */}
      <div className="text-slate-500 font-mono text-[11px]">
        {version}
      </div>
    </footer>
  );
};
