import React from 'react';
import { Crown, GripVertical } from 'lucide-react';
import { Device } from '../../types/device';
import { MiniGamepad } from '../controller/MiniGamepad';

interface DeviceCardProps {
  device: Device;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export const DeviceCard: React.FC<DeviceCardProps> = ({
  device,
  isSelected,
  onSelect,
}) => {
  // Border styles per accent color
  const accentBorderStyles = {
    blue: isSelected
      ? 'border-[#2563eb] ring-1 ring-[#2563eb]/50 shadow-glow-blue'
      : 'border-[#1b325c] hover:border-[#2563eb]/60',
    green: isSelected
      ? 'border-[#10b981] ring-1 ring-[#10b981]/50 shadow-glow-green'
      : 'border-[#10b981]/40 hover:border-[#10b981]',
    purple: isSelected
      ? 'border-[#8b5cf6] ring-1 ring-[#8b5cf6]/50 shadow-glow-purple'
      : 'border-[#8b5cf6]/40 hover:border-[#8b5cf6]',
    orange: isSelected
      ? 'border-[#f97316] ring-1 ring-[#f97316]/50 shadow-glow-orange'
      : 'border-[#f97316]/40 hover:border-[#f97316]',
  }[device.accentColor];

  // Ping badge color styling
  const pingColorStyle = 
    device.ping < 50
      ? 'bg-emerald-950/60 text-emerald-400 border-emerald-800/40'
      : device.ping < 80
      ? 'bg-emerald-950/50 text-emerald-400 border-emerald-800/30'
      : 'bg-amber-950/60 text-amber-400 border-amber-800/40';

  // Phone mockup background gradient
  const phoneMockupGradient = {
    blue: 'from-blue-600 via-sky-400 to-indigo-700',
    green: 'from-slate-400 via-zinc-200 to-slate-500',
    purple: 'from-purple-500 via-fuchsia-400 to-pink-500',
    orange: 'from-emerald-700 via-teal-500 to-cyan-600',
  }[device.accentColor];

  return (
    <div
      onClick={() => onSelect(device.id)}
      className={`bg-[#0a1222]/90 backdrop-blur-md rounded-2xl p-3.5 border transition-all duration-200 cursor-pointer flex flex-col justify-between select-none ${accentBorderStyles}`}
    >
      {/* Top Details Row */}
      <div>
        <div className="flex items-start gap-2.5">
          {/* Phone Graphic Thumbnail */}
          <div className="w-8 h-14 rounded-lg bg-black border border-slate-700 p-0.5 shadow-md shrink-0 flex flex-col items-center justify-between">
            {/* Top speaker notch */}
            <div className="w-2.5 h-0.5 bg-slate-800 rounded-full mt-0.5"></div>
            {/* Screen Wallpaper */}
            <div className={`w-full h-10 rounded-[4px] bg-gradient-to-b ${phoneMockupGradient} opacity-90`}></div>
            {/* Bottom chin */}
            <div className="w-1.5 h-0.5 bg-slate-800 rounded-full mb-0.5"></div>
          </div>

          {/* Device Metadata */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 min-w-0">
                <h3 className="text-xs font-semibold text-white truncate">
                  {device.name}
                </h3>
                {device.role === 'Yönetici' && (
                  <span className="flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-blue-600/90 text-white text-[10px] font-medium shrink-0 shadow-sm">
                    <Crown className="w-2.5 h-2.5" />
                    <span>Yönetici</span>
                  </span>
                )}
              </div>
              <GripVertical className="w-3.5 h-3.5 text-slate-500 cursor-grab shrink-0 ml-1" />
            </div>

            <p className="text-[11px] text-slate-400 mt-0.5 truncate">
              {device.model}
            </p>

            {/* Status & IP & Ping */}
            <div className="flex items-center gap-2 mt-1.5 text-[10px]">
              <div className="flex items-center gap-1 text-emerald-400 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                <span>Bağlı</span>
              </div>
              <span className="text-slate-400 font-mono text-[10px]">
                {device.ip}
              </span>
              <span className={`px-1.5 py-0.5 rounded border text-[10px] font-medium font-mono ${pingColorStyle}`}>
                Ping: {device.ping} ms
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Mini Gamepad Visual */}
      <div className="mt-2.5 pt-1 border-t border-[#131f36]">
        <MiniGamepad accentColor={device.accentColor} activeButtons={device.buttons} />
      </div>
    </div>
  );
};
