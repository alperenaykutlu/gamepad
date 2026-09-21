import React from 'react';
import { Device } from '../../types/device';
import { DeviceCard } from './DeviceCard';
import { DeviceHeaderControls } from './DeviceHeaderControls';

interface DeviceGridProps {
  devices: Device[];
  selectedDeviceId: string;
  sortBy: 'İsim' | 'Ping' | 'IP';
  onSelectDevice: (id: string) => void;
  onSortChange: (sort: 'İsim' | 'Ping' | 'IP') => void;
}

export const DeviceGrid: React.FC<DeviceGridProps> = ({
  devices,
  selectedDeviceId,
  sortBy,
  onSelectDevice,
  onSortChange,
}) => {
  const connectedCount = devices.filter((d) => d.connected).length;

  return (
    <section className="mb-4">
      <DeviceHeaderControls
        connectedCount={connectedCount}
        totalCount={devices.length}
        sortBy={sortBy}
        onSortChange={onSortChange}
      />

      {/* Grid of 4 Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
        {devices.map((device) => (
          <DeviceCard
            key={device.id}
            device={device}
            isSelected={device.id === selectedDeviceId}
            onSelect={onSelectDevice}
          />
        ))}
      </div>
    </section>
  );
};
