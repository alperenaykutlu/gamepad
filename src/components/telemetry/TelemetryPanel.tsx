import React, { useState } from 'react';
import { Gamepad2, Smartphone } from 'lucide-react';
import { Device, ButtonStates } from '../../types/device';
import { ButtonStatusList } from './ButtonStatusList';
import { StickTracker } from './StickTracker';

interface TelemetryPanelProps {
  device: Device;
  onToggleButton?: (btn: keyof ButtonStates) => void;
}

export const TelemetryPanel: React.FC<TelemetryPanelProps> = ({
  device,
  onToggleButton,
}) => {
  const [activeTab, setActiveTab] = useState<'gamepad' | 'info'>('gamepad');

  return (
    <div className="bg-[#091222] border border-[#14233f] rounded-2xl flex flex-col h-full overflow-hidden shadow-lg">
      {/* Tabs Header */}
      <div className="flex items-center border-b border-[#14233f] bg-[#070e1c] px-3 pt-2">
        <button
          onClick={() => setActiveTab('gamepad')}
          className={`flex items-center gap-2 px-4 py-2 rounded-t-xl text-xs font-semibold transition-colors ${
            activeTab === 'gamepad'
              ? 'bg-[#101c33] text-white border-t-2 border-blue-500'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Gamepad2 className="w-3.5 h-3.5 text-blue-400" />
          <span>Gamepad</span>
        </button>

        <button
          onClick={() => setActiveTab('info')}
          className={`flex items-center gap-2 px-4 py-2 rounded-t-xl text-xs font-semibold transition-colors ${
            activeTab === 'info'
              ? 'bg-[#101c33] text-white border-t-2 border-blue-500'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Smartphone className="w-3.5 h-3.5 text-slate-400" />
          <span>Cihaz Bilgisi</span>
        </button>
      </div>

      {/* Tab Content Body */}
      <div className="p-4 flex-1 flex flex-col justify-center">
        {activeTab === 'gamepad' ? (
          <div className="grid grid-cols-2 gap-4 items-start">
            {/* Left: Button Statuses */}
            <div className="border-r border-[#14233f] pr-3">
              <ButtonStatusList
                buttons={device.buttons}
                onToggle={onToggleButton}
              />
            </div>

            {/* Right: Dual Stick Trackers */}
            <div className="flex flex-col space-y-4 pl-1">
              <StickTracker label="Sol Stick" position={device.leftStick} />
              <StickTracker label="Sağ Stick" position={device.rightStick} />
            </div>
          </div>
        ) : (
          /* Cihaz Bilgisi Tab */
          <div className="space-y-3 text-xs">
            <div className="flex justify-between py-1 border-b border-[#14233f]">
              <span className="text-slate-400">Cihaz Modeli</span>
              <span className="text-white font-medium">{device.model}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-[#14233f]">
              <span className="text-slate-400">IP Adresi</span>
              <span className="text-white font-mono">{device.ip}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-[#14233f]">
              <span className="text-slate-400">Gecikme (Ping)</span>
              <span className="text-emerald-400 font-mono font-medium">{device.ping} ms</span>
            </div>
            <div className="flex justify-between py-1 border-b border-[#14233f]">
              <span className="text-slate-400">Yetki Rolü</span>
              <span className="text-blue-400 font-semibold">{device.role}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-400">Bağlantı Türü</span>
              <span className="text-slate-200">WiFi 5GHz (Düşük Gecikme)</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
