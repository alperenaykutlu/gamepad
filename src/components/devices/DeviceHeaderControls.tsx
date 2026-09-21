import React from 'react';
import { Bell, ChevronDown, CheckCircle2 } from 'lucide-react';

interface DeviceHeaderControlsProps {
  connectedCount: number;
  totalCount: number;
  sortBy: string;
  onSortChange?: (sort: 'İsim' | 'Ping' | 'IP') => void;
}

export const DeviceHeaderControls: React.FC<DeviceHeaderControlsProps> = ({
  connectedCount,
  totalCount,
  sortBy,
  onSortChange,
}) => {
  return (
    <div className="flex items-center justify-between gap-4 mb-3">
      {/* Title */}
      <h2 className="text-base font-bold text-white tracking-wide">
        Bağlı Telefonlar ({connectedCount}/{totalCount})
      </h2>

      {/* Controls on Right */}
      <div className="flex items-center gap-2.5">
        {/* Count pill badge */}
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0d1c31] border border-[#1b2f4f] text-xs text-emerald-400 font-medium">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span>{connectedCount} / {totalCount} cihaz bağlı</span>
        </div>

        {/* Notifications button */}
        <button
          type="button"
          title="Bildirimler"
          className="w-8 h-8 rounded-xl bg-[#0d1c31] hover:bg-[#142640] border border-[#1b2f4f] flex items-center justify-center text-slate-300 hover:text-white transition-colors"
        >
          <Bell className="w-3.5 h-3.5" />
        </button>

        {/* Sorting Dropdown */}
        <div className="relative group">
          <button
            type="button"
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0d1c31] hover:bg-[#142640] border border-[#1b2f4f] text-xs text-slate-300 hover:text-white transition-colors font-medium"
          >
            <span>Sıralama: {sortBy}</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {/* Quick dropdown menu */}
          <div className="hidden group-hover:block absolute right-0 top-full mt-1 w-36 bg-[#0c192d] border border-[#1b3154] rounded-xl shadow-xl z-20 py-1 text-xs">
            <button
              onClick={() => onSortChange && onSortChange('İsim')}
              className={`w-full text-left px-3 py-1.5 hover:bg-[#152a4a] transition-colors ${
                sortBy === 'İsim' ? 'text-blue-400 font-semibold' : 'text-slate-300'
              }`}
            >
              İsim
            </button>
            <button
              onClick={() => onSortChange && onSortChange('Ping')}
              className={`w-full text-left px-3 py-1.5 hover:bg-[#152a4a] transition-colors ${
                sortBy === 'Ping' ? 'text-blue-400 font-semibold' : 'text-slate-300'
              }`}
            >
              Ping
            </button>
            <button
              onClick={() => onSortChange && onSortChange('IP')}
              className={`w-full text-left px-3 py-1.5 hover:bg-[#152a4a] transition-colors ${
                sortBy === 'IP' ? 'text-blue-400 font-semibold' : 'text-slate-300'
              }`}
            >
              IP Adresi
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
