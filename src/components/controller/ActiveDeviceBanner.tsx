import React from 'react';
import { Crown, PauseCircle, PlayCircle, CheckCircle } from 'lucide-react';
import { Device } from '../../types/device';

interface ActiveDeviceBannerProps {
  device: Device;
  onToggleControl: (active: boolean) => void;
}

export const ActiveDeviceBanner: React.FC<ActiveDeviceBannerProps> = ({
  device,
  onToggleControl,
}) => {
  return (
    <div className="flex items-center justify-between bg-[#0a1426] border border-[#14233f] rounded-2xl px-4 py-3 mb-3 shadow-md">
      {/* Left: Device identity and status */}
      <div className="flex items-center gap-3">
        {/* Phone graphic mini avatar */}
        <div className="w-6 h-10 rounded-md bg-black border border-slate-700 p-0.5 shadow shrink-0 flex flex-col items-center justify-center">
          <div className="w-full h-8 rounded-[3px] bg-gradient-to-b from-blue-500 via-sky-400 to-indigo-700"></div>
        </div>

        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-bold text-white tracking-wide">
              {device.name}
            </h3>
            {device.role === 'Yönetici' && (
              <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-600 text-white text-[10px] font-semibold shadow-sm">
                <Crown className="w-2.5 h-2.5" />
                <span>Yönetici</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5">
            <span>{device.model}</span>
            <span className="text-slate-600">•</span>
            <span className="font-mono text-slate-400">IP: {device.ip}</span>
            <span className="text-slate-600">•</span>
            <span className="text-emerald-400 font-mono font-medium">Ping: {device.ping} ms</span>
          </div>
        </div>
      </div>

      {/* Right: State badge & action button */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/40 border border-emerald-800/40 text-xs font-medium text-emerald-400">
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          <span>{device.connected ? 'Bağlı' : 'Bağlantı Kesildi'}</span>
        </div>

        <button
          type="button"
          onClick={() => onToggleControl(!device.isControlActive)}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl border text-xs font-medium transition-all ${
            device.isControlActive
              ? 'bg-[#0f1d35] hover:bg-[#182c4f] border-[#1d3258] text-slate-300 hover:text-white'
              : 'bg-emerald-900/40 hover:bg-emerald-800/50 border-emerald-700/50 text-emerald-300'
          }`}
        >
          {device.isControlActive ? (
            <>
              <PauseCircle className="w-4 h-4 text-slate-400" />
              <span>Kontrolü Devre Dışı Bırak</span>
            </>
          ) : (
            <>
              <PlayCircle className="w-4 h-4 text-emerald-400" />
              <span>Kontrolü Etkinleştir</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
