import React from 'react';
import { Home } from 'lucide-react';
import { ButtonStates, StickPosition } from '../../types/device';

interface LargeGamepadProps {
  buttons: ButtonStates;
  leftStick: StickPosition;
  rightStick: StickPosition;
  onButtonPress?: (button: keyof ButtonStates) => void;
}

export const LargeGamepad: React.FC<LargeGamepadProps> = ({
  buttons,
  leftStick,
  rightStick,
  onButtonPress,
}) => {
  // Convert stick position (-1.0 to 1.0) to pixel offset (max 10px)
  const leftOffsetX = (leftStick?.x ?? 0) * 9;
  const leftOffsetY = (leftStick?.y ?? 0) * 9;
  const rightOffsetX = (rightStick?.x ?? 0) * 9;
  const rightOffsetY = (rightStick?.y ?? 0) * 9;

  return (
    <div className="relative w-full flex items-center justify-center p-3 select-none">
      {/* Top Shoulder Triggers Labels */}
      <div className="absolute top-2 left-12 text-xs font-bold text-slate-400 tracking-wider">
        L
      </div>
      <div className="absolute top-2 right-12 text-xs font-bold text-slate-400 tracking-wider">
        R
      </div>

      <svg
        viewBox="0 0 540 340"
        className="w-full max-w-[500px] h-auto filter drop-shadow-[0_15px_35px_rgba(0,0,0,0.8)]"
      >
        <defs>
          {/* Main Controller Body Gradient */}
          <linearGradient id="bodyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1a2842" />
            <stop offset="35%" stopColor="#121d31" />
            <stop offset="70%" stopColor="#0b1322" />
            <stop offset="100%" stopColor="#070c17" />
          </linearGradient>

          {/* Grip Bevel Highlight */}
          <linearGradient id="bodyBevel" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#25385a" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#17243c" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#25385a" stopOpacity="0.8" />
          </linearGradient>

          {/* D-Pad 3D Radial Gradient */}
          <radialGradient id="dpadGradient" cx="45%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#273956" />
            <stop offset="70%" stopColor="#141f32" />
            <stop offset="100%" stopColor="#0d1524" />
          </radialGradient>

          {/* Analog Stick Outer Well */}
          <radialGradient id="stickWell" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#040812" />
            <stop offset="85%" stopColor="#08101f" />
            <stop offset="100%" stopColor="#1a2942" />
          </radialGradient>

          {/* Analog Stick Cap */}
          <radialGradient id="stickCap" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#263a5a" />
            <stop offset="65%" stopColor="#111c30" />
            <stop offset="100%" stopColor="#0a101d" />
          </radialGradient>

          {/* Glowing Filters for ABXY */}
          <filter id="glowGreen" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#22c55e" floodOpacity="0.6" />
          </filter>
          <filter id="glowRed" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#ef4444" floodOpacity="0.6" />
          </filter>
          <filter id="glowBlue" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#3b82f6" floodOpacity="0.6" />
          </filter>
          <filter id="glowYellow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#eab308" floodOpacity="0.6" />
          </filter>
        </defs>

        {/* CONTROLLER BODY SILHOUETTE */}
        <path
          d="M 120,65
             C 185,55 355,55 420,65
             C 475,72 515,115 520,195
             C 525,260 480,315 435,310
             C 395,305 370,245 340,245
             C 320,245 305,255 270,255
             C 235,255 220,245 200,245
             C 170,245 145,305 105,310
             C 60,315 15,260 20,195
             C 25,115 65,72 120,65 Z"
          fill="url(#bodyGradient)"
          stroke="#1e3252"
          strokeWidth="3"
        />

        {/* Top Edge / Trigger Bumpers Curve */}
        <path
          d="M 110,65 C 115,45 165,42 190,58"
          fill="none"
          stroke={buttons.l ? '#3b82f6' : '#2b4269'}
          strokeWidth="5"
          strokeLinecap="round"
          className="cursor-pointer transition-colors"
          onClick={() => onButtonPress && onButtonPress('l')}
        />
        <path
          d="M 350,58 C 375,42 425,45 430,65"
          fill="none"
          stroke={buttons.r ? '#3b82f6' : '#2b4269'}
          strokeWidth="5"
          strokeLinecap="round"
          className="cursor-pointer transition-colors"
          onClick={() => onButtonPress && onButtonPress('r')}
        />

        {/* LEFT D-PAD */}
        <g
          transform="translate(130, 175)"
          className="cursor-pointer select-none"
          onClick={() => onButtonPress && onButtonPress('dpadUp')}
        >
          {/* D-Pad Cross Background */}
          <path
            d="M -14,-42 H 14 V -14 H 42 V 14 H 14 V 42 H -14 V 14 H -42 V -14 H -14 Z"
            fill="url(#dpadGradient)"
            stroke="#263b5f"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Inner Concave Center Disc */}
          <circle cx="0" cy="0" r="7" fill="#0c1424" stroke="#1d2d48" strokeWidth="1.5" />
          
          {/* Subtle directional notches */}
          <polygon points="0,-34 -5,-26 5,-26" fill="#44618e" />
          <polygon points="0,34 -5,26 5,26" fill="#44618e" />
          <polygon points="-34,0 -26,-5 -26,5" fill="#44618e" />
          <polygon points="34,0 26,-5 26,5" fill="#44618e" />
        </g>

        {/* CENTER GUIDE / HOME BUTTON */}
        <g
          transform="translate(270, 160)"
          className="cursor-pointer"
          onClick={() => onButtonPress && onButtonPress('home')}
        >
          {/* Outer Ring */}
          <circle cx="0" cy="0" r="16" fill="#0b1322" stroke="#223758" strokeWidth="2" />
          <circle cx="0" cy="0" r="12" fill="#132038" stroke="#1c2d49" strokeWidth="1" />
          
          {/* House icon inside */}
          <path
            d="M -5,3 V -1 L 0,-5 L 5,-1 V 3 H 2 V 0 H -2 V 3 Z"
            fill="#7b96c2"
          />
        </g>

        {/* LEFT ANALOG STICK */}
        <g transform="translate(205, 230)">
          {/* Well Depression */}
          <circle cx="0" cy="0" r="30" fill="url(#stickWell)" stroke="#1a2b47" strokeWidth="2" />
          
          {/* Movable Stick Cap */}
          <g
            transform={`translate(${leftOffsetX}, ${leftOffsetY})`}
            className="transition-transform duration-100 ease-out"
          >
            <circle
              cx="0"
              cy="0"
              r="22"
              fill="url(#stickCap)"
              stroke="#2d456e"
              strokeWidth="2"
              className="filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.6)]"
            />
            {/* Grip Ring & Center Depression */}
            <circle cx="0" cy="0" r="16" fill="none" stroke="#1d2e4b" strokeWidth="1.5" strokeDasharray="3 2" />
            <circle cx="0" cy="0" r="8" fill="#090f1a" />
          </g>
        </g>

        {/* RIGHT ANALOG STICK */}
        <g transform="translate(335, 230)">
          {/* Well Depression */}
          <circle cx="0" cy="0" r="30" fill="url(#stickWell)" stroke="#1a2b47" strokeWidth="2" />

          {/* Movable Stick Cap */}
          <g
            transform={`translate(${rightOffsetX}, ${rightOffsetY})`}
            className="transition-transform duration-100 ease-out"
          >
            <circle
              cx="0"
              cy="0"
              r="22"
              fill="url(#stickCap)"
              stroke="#2d456e"
              strokeWidth="2"
              className="filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.6)]"
            />
            {/* Grip Ring & Center Depression */}
            <circle cx="0" cy="0" r="16" fill="none" stroke="#1d2e4b" strokeWidth="1.5" strokeDasharray="3 2" />
            <circle cx="0" cy="0" r="8" fill="#090f1a" />
          </g>
        </g>

        {/* RIGHT ACTION BUTTONS (DIAMOND ABXY) */}
        <g transform="translate(410, 165)">
          {/* Y BUTTON (TOP - YELLOW) */}
          <g
            transform="translate(0, -30)"
            className="cursor-pointer active:scale-95 transition-transform"
            onClick={() => onButtonPress && onButtonPress('y')}
          >
            <circle
              cx="0"
              cy="0"
              r="15"
              fill="#eab308"
              filter={buttons.y ? 'url(#glowYellow)' : undefined}
              stroke="#ca8a04"
              strokeWidth="1.5"
            />
            {/* Glossy top crescent */}
            <path d="M -10,-4 A 11,11 0 0,1 10,-4 A 13,8 0 0,0 -10,-4 Z" fill="#fef08a" opacity="0.4" />
            <text x="0" y="5" fill="#422006" fontSize="13" fontWeight="800" textAnchor="middle" fontFamily="sans-serif">
              Y
            </text>
          </g>

          {/* X BUTTON (LEFT - BLUE) */}
          <g
            transform="translate(-30, 0)"
            className="cursor-pointer active:scale-95 transition-transform"
            onClick={() => onButtonPress && onButtonPress('x')}
          >
            <circle
              cx="0"
              cy="0"
              r="15"
              fill="#3b82f6"
              filter={buttons.x ? 'url(#glowBlue)' : undefined}
              stroke="#2563eb"
              strokeWidth="1.5"
            />
            <path d="M -10,-4 A 11,11 0 0,1 10,-4 A 13,8 0 0,0 -10,-4 Z" fill="#93c5fd" opacity="0.4" />
            <text x="0" y="5" fill="#ffffff" fontSize="13" fontWeight="800" textAnchor="middle" fontFamily="sans-serif">
              X
            </text>
          </g>

          {/* B BUTTON (RIGHT - RED) */}
          <g
            transform="translate(30, 0)"
            className="cursor-pointer active:scale-95 transition-transform"
            onClick={() => onButtonPress && onButtonPress('b')}
          >
            <circle
              cx="0"
              cy="0"
              r="15"
              fill="#ef4444"
              filter={buttons.b ? 'url(#glowRed)' : undefined}
              stroke="#dc2626"
              strokeWidth="1.5"
            />
            <path d="M -10,-4 A 11,11 0 0,1 10,-4 A 13,8 0 0,0 -10,-4 Z" fill="#fca5a5" opacity="0.4" />
            <text x="0" y="5" fill="#ffffff" fontSize="13" fontWeight="800" textAnchor="middle" fontFamily="sans-serif">
              B
            </text>
          </g>

          {/* A BUTTON (BOTTOM - GREEN) */}
          <g
            transform="translate(0, 30)"
            className="cursor-pointer active:scale-95 transition-transform"
            onClick={() => onButtonPress && onButtonPress('a')}
          >
            <circle
              cx="0"
              cy="0"
              r="15"
              fill="#22c55e"
              filter={buttons.a ? 'url(#glowGreen)' : undefined}
              stroke="#16a34a"
              strokeWidth="1.5"
            />
            <path d="M -10,-4 A 11,11 0 0,1 10,-4 A 13,8 0 0,0 -10,-4 Z" fill="#86efac" opacity="0.4" />
            <text x="0" y="5" fill="#ffffff" fontSize="13" fontWeight="800" textAnchor="middle" fontFamily="sans-serif">
              A
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
};
