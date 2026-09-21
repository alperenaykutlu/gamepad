import React from 'react';
import { ButtonStates } from '../../types/device';

interface ButtonStatusListProps {
  buttons: ButtonStates;
  onToggle?: (btn: keyof ButtonStates) => void;
}

export const ButtonStatusList: React.FC<ButtonStatusListProps> = ({ buttons, onToggle }) => {
  const buttonConfigs: Array<{
    key: keyof ButtonStates;
    label: string;
    badgeColor: string;
    textColor: string;
  }> = [
    { key: 'a', label: 'A', badgeColor: 'bg-emerald-500 shadow-emerald-500/40', textColor: 'text-white' },
    { key: 'b', label: 'B', badgeColor: 'bg-red-500 shadow-red-500/40', textColor: 'text-white' },
    { key: 'x', label: 'X', badgeColor: 'bg-blue-500 shadow-blue-500/40', textColor: 'text-white' },
    { key: 'y', label: 'Y', badgeColor: 'bg-amber-500 shadow-amber-500/40', textColor: 'text-stone-900' },
    { key: 'l', label: 'L', badgeColor: 'bg-[#1b2b46] border border-slate-700', textColor: 'text-slate-300' },
    { key: 'r', label: 'R', badgeColor: 'bg-[#1b2b46] border border-slate-700', textColor: 'text-slate-300' },
  ];

  return (
    <div className="flex flex-col gap-2">
      <h4 className="text-xs font-semibold text-slate-300">
        Buton Durumu
      </h4>

      <div className="flex flex-col space-y-1.5">
        {buttonConfigs.map((cfg) => {
          const isActive = !!buttons[cfg.key];
          return (
            <div
              key={cfg.key}
              onClick={() => onToggle && onToggle(cfg.key)}
              className="flex items-center gap-3 py-0.5 cursor-pointer hover:opacity-90 select-none"
            >
              {/* Colored Key Badge */}
              <div
                className={`w-5 h-5 rounded-full flex items-center justify-center font-bold text-[11px] shadow-sm ${cfg.badgeColor} ${cfg.textColor}`}
              >
                {cfg.label}
              </div>

              {/* Status Text */}
              <span
                className={`text-xs font-medium ${
                  isActive ? 'text-slate-200' : 'text-slate-500'
                }`}
              >
                {isActive ? 'Aktif' : 'Pasif'}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
