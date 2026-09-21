import React, { useState } from 'react';
import { RotateCw } from 'lucide-react';

export const QRCodeCard: React.FC = () => {
  const [codeKey, setCodeKey] = useState<number>(1);
  const [isRotating, setIsRotating] = useState(false);

  const handleGenerateNew = () => {
    setIsRotating(true);
    setTimeout(() => {
      setCodeKey(prev => prev + 1);
      setIsRotating(false);
    }, 400);
  };

  return (
    <div className="bg-[#091325] border border-[#162544] rounded-2xl p-4 flex flex-col gap-3 shadow-lg">
      <div>
        <h3 className="text-sm font-semibold text-white tracking-wide">
          Bağlantı Kodu
        </h3>
        <p className="text-xs text-slate-400 mt-1 leading-relaxed">
          Telefonunuzla QR kodu okutarak bağlanın.
        </p>
      </div>

      {/* QR Code Container */}
      <div className="bg-white p-3 rounded-xl flex items-center justify-center aspect-square shadow-inner">
        <svg
          viewBox="0 0 120 120"
          className="w-full h-full text-black"
          fill="currentColor"
        >
          {/* Outer finder 1: Top-Left */}
          <rect x="10" y="10" width="30" height="30" rx="4" fill="none" stroke="black" strokeWidth="6" />
          <rect x="20" y="20" width="10" height="10" rx="1" fill="black" />

          {/* Outer finder 2: Top-Right */}
          <rect x="80" y="10" width="30" height="30" rx="4" fill="none" stroke="black" strokeWidth="6" />
          <rect x="90" y="20" width="10" height="10" rx="1" fill="black" />

          {/* Outer finder 3: Bottom-Left */}
          <rect x="10" y="80" width="30" height="30" rx="4" fill="none" stroke="black" strokeWidth="6" />
          <rect x="20" y="90" width="10" height="10" rx="1" fill="black" />

          {/* Data modules */}
          <rect x="48" y="12" width="6" height="6" />
          <rect x="58" y="12" width="6" height="6" />
          <rect x="68" y="18" width="6" height="6" />
          
          <rect x="48" y="24" width="6" height="6" />
          <rect x="62" y="28" width="6" height="6" />
          <rect x="48" y="36" width="6" height="6" />
          
          <rect x="12" y="48" width="6" height="6" />
          <rect x="24" y="52" width="6" height="6" />
          <rect x="36" y="48" width="6" height="6" />
          <rect x="48" y="48" width="6" height="6" />
          <rect x="60" y="48" width="6" height="6" />
          <rect x="72" y="52" width="6" height="6" />
          <rect x="84" y="48" width="6" height="6" />
          <rect x="100" y="52" width="6" height="6" />

          <rect x="18" y="62" width="6" height="6" />
          <rect x="30" y="60" width="6" height="6" />
          <rect x="48" y="60" width="6" height="6" />
          <rect x="66" y="62" width="6" height="6" />
          <rect x="78" y="60" width="6" height="6" />
          <rect x="96" y="64" width="6" height="6" />

          <rect x="48" y="74" width="6" height="6" />
          <rect x="60" y="74" width="6" height="6" />
          <rect x="48" y="86" width="6" height="6" />
          <rect x="62" y="86" width="6" height="6" />
          <rect x="48" y="98" width="6" height="6" />
          
          <rect x="80" y="80" width="6" height="6" />
          <rect x="92" y="80" width="6" height="6" />
          <rect x="104" y="80" width="6" height="6" />
          <rect x="86" y="92" width="6" height="6" />
          <rect x="98" y="94" width="6" height="6" />
          <rect x="80" y="104" width="6" height="6" />
          <rect x="104" y="104" width="6" height="6" />

          {/* Tiny center sync modules */}
          <circle cx="60" cy="60" r="3.5" fill="black" />
        </svg>
      </div>

      {/* Generate New Button */}
      <button
        type="button"
        onClick={handleGenerateNew}
        className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#0e1b34] hover:bg-[#15274b] text-slate-200 hover:text-white border border-[#1b2f57] transition-all text-xs font-medium"
      >
        <RotateCw className={`w-3.5 h-3.5 ${isRotating ? 'animate-spin text-blue-400' : ''}`} />
        <span>Yeni Kod Oluştur</span>
      </button>
    </div>
  );
};
