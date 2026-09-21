import React from 'react';
import {
  User,
  Crown,
  Trash2,
  Gamepad2,
  Smartphone,
  Pause,
  Play,
  ChevronDown,
} from 'lucide-react';
import { Device } from '../../types/device';

interface DeviceManagementPanelProps {
  selectedDevice: Device;
  allDevices: Device[];
  onSelectDevice: (id: string) => void;
  onUpdateDeviceName: (id: string, name: string) => void;
  onUpdateDeviceRole: (id: string, role: 'Yönetici' | 'Oyuncu' | 'İzleyici') => void;
  onRemoveDevice: (id: string) => void;
  onStopAllControls: () => void;
  allControlsStopped: boolean;
}

export const DeviceManagementPanel: React.FC<DeviceManagementPanelProps> = ({
  selectedDevice,
  allDevices,
  onSelectDevice,
  onUpdateDeviceName,
  onUpdateDeviceRole,
  onRemoveDevice,
  onStopAllControls,
  allControlsStopped,
}) => {
  const otherDevices = allDevices.filter((d) => d.id !== selectedDevice.id);

  return (
    <div className="bg-[#091222] border border-[#14233f] rounded-2xl p-4 flex flex-col justify-between h-full shadow-lg">
      <div className="space-y-5">
        {/* Section 1: Cihaz Yönetimi Header */}
        <div className="flex items-center gap-2 text-white font-semibold text-sm">
          <User className="w-4 h-4 text-slate-300" />
          <span>Cihaz Yönetimi</span>
        </div>

        {/* Cihaz Adı Input */}
        <div className="space-y-1.5">
          <label className="text-xs text-slate-400 font-medium">Cihaz Adı</label>
          <input
            type="text"
            value={selectedDevice.name}
            onChange={(e) => onUpdateDeviceName(selectedDevice.id, e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-[#0d182e] border border-[#1a2d50] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        {/* Rol Dropdown */}
        <div className="space-y-1.5">
          <label className="text-xs text-slate-400 font-medium">Rol</label>
          <div className="relative">
            <select
              value={selectedDevice.role}
              onChange={(e) =>
                onUpdateDeviceRole(
                  selectedDevice.id,
                  e.target.value as 'Yönetici' | 'Oyuncu' | 'İzleyici'
                )
              }
              className="w-full appearance-none px-8 py-2 rounded-xl bg-[#0d182e] border border-[#1a2d50] text-xs text-white focus:outline-none focus:border-blue-500 transition-colors cursor-pointer"
            >
              <option value="Yönetici">Yönetici</option>
              <option value="Oyuncu">Oyuncu</option>
              <option value="İzleyici">İzleyici</option>
            </select>
            {/* Crown Icon */}
            <Crown className="w-3.5 h-3.5 text-amber-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            {/* Dropdown chevron */}
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Cihazı Kaldır Button */}
        <button
          type="button"
          onClick={() => onRemoveDevice(selectedDevice.id)}
          className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-red-950/20 hover:bg-red-900/30 text-red-400 border border-red-900/40 hover:border-red-800 transition-colors text-xs font-medium"
        >
          <Trash2 className="w-3.5 h-3.5 text-red-400" />
          <span>Cihazı Kaldır</span>
        </button>

        {/* Divider */}
        <div className="border-t border-[#14233f] my-3"></div>

        {/* Section 2: Diğer Telefonlar */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-white font-semibold text-xs">
            <Gamepad2 className="w-3.5 h-3.5 text-slate-300" />
            <span>Diğer Telefonlar</span>
          </div>

          <div className="space-y-2">
            {otherDevices.map((device) => (
              <div
                key={device.id}
                onClick={() => onSelectDevice(device.id)}
                className="flex items-center justify-between p-2 rounded-xl bg-[#0c162b] hover:bg-[#12203d] border border-[#152545] cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Smartphone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="text-xs text-slate-300 hover:text-white truncate">
                    {device.name}
                  </span>
                </div>
                {/* Connected indicator dot */}
                <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0"></span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Button: Tümünü Kontrol Etmeyi Durdur */}
      <div className="pt-4 mt-auto">
        <button
          type="button"
          onClick={onStopAllControls}
          className={`w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-semibold shadow-lg transition-all ${
            allControlsStopped
              ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/30'
              : 'bg-[#1855d4] hover:bg-[#2063f0] text-white shadow-blue-600/30'
          }`}
        >
          {allControlsStopped ? (
            <>
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Kontrolleri Yeniden Başlat</span>
            </>
          ) : (
            <>
              <Pause className="w-3.5 h-3.5 fill-current" />
              <span>Tümünü Kontrol Etmeyi Durdur</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
