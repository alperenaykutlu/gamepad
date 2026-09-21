import React from 'react';

interface MiniGamepadProps {
  accentColor?: 'blue' | 'green' | 'purple' | 'orange';
  activeButtons?: {
    a?: boolean;
    b?: boolean;
    x?: boolean;
    y?: boolean;
  };
}

export const MiniGamepad: React.FC<MiniGamepadProps> = ({
  activeButtons = {},
}) => {
  return (
    <div className="w-full relative flex items-center justify-center py-1">
      {/* Shoulder Labels */}
      <div className="absolute top-0 left-6 text-[10px] font-bold text-slate-500">L</div>
      <div className="absolute top-0 right-6 text-[10px] font-bold text-slate-500">R</div>

      <svg
        viewBox="0 0 200 120"
        className="w-full max-h-24 filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]"
      >
        <defs>
          {/* Gamepad body gradient */}
          <linearGradient id="miniBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#142036" />
            <stop offset="60%" stopColor="#0d1627" />
            <stop offset="100%" stopColor="#080f1d" />
          </linearGradient>

          {/* Stick gradient */}
          <radialGradient id="miniStickGrad" cx="40%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#1e2e4b" />
            <stop offset="70%" stopColor="#0b1322" />
            <stop offset="100%" stopColor="#060b14" />
          </radialGradient>

          {/* D-Pad gradient */}
          <linearGradient id="miniDpadGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1c2b45" />
            <stop offset="100%" stopColor="#0d1626" />
          </linearGradient>
        </defs>

        {/* Gamepad Controller Silhouette with Ergonomic Grips */}
        <path
          d="M 45,25 
             C 70,20 130,20 155,25
             C 175,28 190,45 192,75
             C 194,100 178,118 160,116
             C 145,114 135,92 125,92
             C 118,92 112,96 100,96
             C 88,96 82,92 75,92
             C 65,92 55,114 40,116
             C 22,118 6,100 8,75
             C 10,45 25,28 45,25 Z"
          fill="url(#miniBodyGrad)"
          stroke="#1e3150"
          strokeWidth="1.5"
        />

        {/* Top Trigger Bumps */}
        <path
          d="M 40,25 C 42,16 62,16 70,22"
          fill="none"
          stroke="#263d63"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M 130,22 C 138,16 158,16 160,25"
          fill="none"
          stroke="#263d63"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Left D-PAD Cross */}
        <g transform="translate(42, 58)">
          <path
            d="M -5,-16 H 5 V -5 H 16 V 5 H 5 V 16 H -5 V 5 H -16 V -5 H -5 Z"
            fill="url(#miniDpadGrad)"
            stroke="#223758"
            strokeWidth="1"
          />
          <circle cx="0" cy="0" r="2" fill="#0b1322" />
        </g>

        {/* Center Guide / Home Button */}
        <circle cx="100" cy="50" r="5" fill="#101a2d" stroke="#223758" strokeWidth="1" />
        <circle cx="100" cy="50" r="2.5" fill="#1b2a45" />

        {/* Dual Analog Sticks */}
        {/* Left Stick */}
        <g transform="translate(76, 74)">
          <circle cx="0" cy="0" r="11" fill="#080e1a" stroke="#1c2d49" strokeWidth="1" />
          <circle cx="0" cy="0" r="8" fill="url(#miniStickGrad)" stroke="#273e63" strokeWidth="1" />
          <circle cx="0" cy="0" r="3.5" fill="#0d1626" />
        </g>

        {/* Right Stick */}
        <g transform="translate(124, 74)">
          <circle cx="0" cy="0" r="11" fill="#080e1a" stroke="#1c2d49" strokeWidth="1" />
          <circle cx="0" cy="0" r="8" fill="url(#miniStickGrad)" stroke="#273e63" strokeWidth="1" />
          <circle cx="0" cy="0" r="3.5" fill="#0d1626" />
        </g>

        {/* Right Action Buttons (Diamond ABXY) */}
        <g transform="translate(158, 56)">
          {/* Y Button (Top - Yellow) */}
          <circle
            cx="0"
            cy="-11"
            r="5"
            fill="#eab308"
            className="filter drop-shadow-[0_0_4px_rgba(234,179,8,0.7)]"
          />
          <text x="0" y="-8.5" fill="#1c1917" fontSize="5.5" fontWeight="bold" textAnchor="middle">Y</text>

          {/* X Button (Left - Blue) */}
          <circle
            cx="-11"
            cy="0"
            r="5"
            fill="#3b82f6"
            className="filter drop-shadow-[0_0_4px_rgba(59,130,246,0.7)]"
          />
          <text x="0" y="2.5" transform="translate(-11, 0)" fill="#ffffff" fontSize="5.5" fontWeight="bold" textAnchor="middle">X</text>

          {/* B Button (Right - Red) */}
          <circle
            cx="11"
            cy="0"
            r="5"
            fill="#ef4444"
            className="filter drop-shadow-[0_0_4px_rgba(239,68,68,0.7)]"
          />
          <text x="0" y="2.5" transform="translate(11, 0)" fill="#ffffff" fontSize="5.5" fontWeight="bold" textAnchor="middle">B</text>

          {/* A Button (Bottom - Green) */}
          <circle
            cx="0"
            cy="11"
            r="5"
            fill="#22c55e"
            className="filter drop-shadow-[0_0_4px_rgba(34,197,94,0.7)]"
          />
          <text x="0" y="13.5" fill="#ffffff" fontSize="5.5" fontWeight="bold" textAnchor="middle">A</text>
        </g>
      </svg>
    </div>
  );
};
