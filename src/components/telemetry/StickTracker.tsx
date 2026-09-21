import React from 'react';
import { StickPosition } from '../../types/device';

interface StickTrackerProps {
  label: string;
  position: StickPosition;
}

export const StickTracker: React.FC<StickTrackerProps> = ({ label, position }) => {
  // Map -1.0 .. 1.0 to pixel percentage within a circle (center is 50%)
  // Clamp to radius so dot stays inside
  const clampedX = Math.max(-1, Math.min(1, position?.x ?? 0));
  const clampedY = Math.max(-1, Math.min(1, position?.y ?? 0));

  // 50% + offset * 36%
  const dotLeft = 50 + clampedX * 36;
  const dotTop = 50 + clampedY * 36;

  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-semibold text-slate-300">
        {label}
      </span>

      <div className="flex items-center gap-4">
        {/* Circular 2D Radar Canvas / Tracker */}
        <div className="relative w-16 h-16 rounded-full bg-[#081121] border border-[#1b2b48] shadow-inner flex items-center justify-center">
          {/* Subtle crosshair lines */}
          <div className="absolute w-full h-[1px] bg-[#14233e]"></div>
          <div className="absolute h-full w-[1px] bg-[#14233e]"></div>
          {/* Inner ring */}
          <div className="w-8 h-8 rounded-full border border-[#14233e]/60"></div>

          {/* Glowing Indicator Dot */}
          <div
            className="absolute w-3 h-3 -ml-1.5 -mt-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_#3b82f6] border border-blue-300 transition-all duration-75"
            style={{
              left: `${dotLeft}%`,
              top: `${dotTop}%`,
            }}
          />
        </div>

        {/* Readout Coordinates */}
        <div className="flex flex-col text-xs font-mono space-y-1 text-slate-300">
          <div className="flex items-center gap-1.5">
            <span className="text-slate-500 font-semibold">X:</span>
            <span>{(clampedX >= 0 ? ' ' : '') + clampedX.toFixed(2)}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-slate-500 font-semibold">Y:</span>
            <span>{(clampedY >= 0 ? ' ' : '') + clampedY.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
