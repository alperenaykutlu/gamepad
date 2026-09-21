import React, { useState, useEffect } from 'react';
import { TitleBar } from './components/layout/TitleBar';
import { Sidebar } from './components/layout/Sidebar';
import { StatusBar } from './components/layout/StatusBar';
import { DeviceGrid } from './components/devices/DeviceGrid';
import { ActiveDeviceBanner } from './components/controller/ActiveDeviceBanner';
import { LargeGamepad } from './components/controller/LargeGamepad';
import { TelemetryPanel } from './components/telemetry/TelemetryPanel';
import { DeviceManagementPanel } from './components/management/DeviceManagementPanel';
import { initialDevices } from './services/mockData';
import { backendBridge } from './services/backendBridge';
import { Device, ButtonStates, StickPosition } from './types/device';

export const App: React.FC = () => {
  const [devices, setDevices] = useState<Device[]>(initialDevices);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>('device-1');
  const [sortBy, setSortBy] = useState<'İsim' | 'Ping' | 'IP'>('İsim');
  const [activeNav, setActiveNav] = useState<string>('Ana Sayfa');
  const [allControlsStopped, setAllControlsStopped] = useState<boolean>(false);

  // Selected device reference
  const selectedDevice =
    devices.find((d) => d.id === selectedDeviceId) || devices[0];

  // Initialize Backend Bridge connection
  useEffect(() => {
    backendBridge.connect();

    const unsubController = backendBridge.on('controller_update', (event, data) => {
      if (data?.deviceId) {
        setDevices((prev) =>
          prev.map((d) => {
            if (d.id === data.deviceId) {
              return {
                ...d,
                buttons: { ...d.buttons, ...data.buttons },
                leftStick: data.sticks?.left || d.leftStick,
                rightStick: data.sticks?.right || d.rightStick,
              };
            }
            return d;
          })
        );
      }
    });

    const unsubDeviceRemoved = backendBridge.on('device_removed', (event, data) => {
      setDevices((prev) => prev.filter((d) => d.id !== data.deviceId));
    });

    return () => {
      unsubController();
      unsubDeviceRemoved();
    };
  }, []);

  // Keyboard shortcut listener for interactive gamepad testing
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept when user is typing in an input
      if ((e.target as HTMLElement).tagName === 'INPUT') return;

      const key = e.key.toLowerCase();
      let buttonKey: keyof ButtonStates | null = null;
      let stickMove: { stick: 'left' | 'right'; x: number; y: number } | null = null;

      if (key === 'a') buttonKey = 'a';
      else if (key === 'b') buttonKey = 'b';
      else if (key === 'x') buttonKey = 'x';
      else if (key === 'y') buttonKey = 'y';
      else if (key === 'q') buttonKey = 'l';
      else if (key === 'e') buttonKey = 'r';
      else if (key === 'arrowup') stickMove = { stick: 'left', x: 0, y: -0.8 };
      else if (key === 'arrowdown') stickMove = { stick: 'left', x: 0, y: 0.8 };
      else if (key === 'arrowleft') stickMove = { stick: 'left', x: -0.8, y: 0 };
      else if (key === 'arrowright') stickMove = { stick: 'left', x: 0.8, y: 0 };

      if (buttonKey) {
        handleButtonPress(buttonKey);
      } else if (stickMove) {
        handleStickMove(stickMove.stick, stickMove.x, stickMove.y);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedDeviceId, selectedDevice]);

  // Handlers
  const handleButtonPress = (button: keyof ButtonStates) => {
    if (!selectedDevice) return;
    const newButtons = {
      ...selectedDevice.buttons,
      [button]: !selectedDevice.buttons[button],
    };

    setDevices((prev) =>
      prev.map((d) =>
        d.id === selectedDeviceId ? { ...d, buttons: newButtons } : d
      )
    );

    backendBridge.updateControllerState(selectedDeviceId, { [button]: newButtons[button] });
  };

  const handleStickMove = (stick: 'left' | 'right', x: number, y: number) => {
    if (!selectedDevice) return;
    const newPos: StickPosition = { x, y };

    setDevices((prev) =>
      prev.map((d) =>
        d.id === selectedDeviceId
          ? {
              ...d,
              leftStick: stick === 'left' ? newPos : d.leftStick,
              rightStick: stick === 'right' ? newPos : d.rightStick,
            }
          : d
      )
    );

    backendBridge.updateControllerState(selectedDeviceId, {}, {
      [stick]: newPos,
    });
  };

  const handleToggleControl = (deviceId: string, active: boolean) => {
    setDevices((prev) =>
      prev.map((d) =>
        d.id === deviceId ? { ...d, isControlActive: active } : d
      )
    );
    backendBridge.toggleControl(deviceId, active);
  };

  const handleUpdateDeviceName = (deviceId: string, name: string) => {
    setDevices((prev) =>
      prev.map((d) => (d.id === deviceId ? { ...d, name } : d))
    );
    backendBridge.updateDeviceName(deviceId, name);
  };

  const handleUpdateDeviceRole = (
    deviceId: string,
    role: 'Yönetici' | 'Oyuncu' | 'İzleyici'
  ) => {
    setDevices((prev) =>
      prev.map((d) => (d.id === deviceId ? { ...d, role } : d))
    );
    backendBridge.updateDeviceRole(deviceId, role);
  };

  const handleRemoveDevice = (deviceId: string) => {
    const remaining = devices.filter((d) => d.id !== deviceId);
    setDevices(remaining);
    if (selectedDeviceId === deviceId && remaining.length > 0) {
      setSelectedDeviceId(remaining[0].id);
    }
    backendBridge.removeDevice(deviceId);
  };

  const handleStopAllControls = () => {
    const nextState = !allControlsStopped;
    setAllControlsStopped(nextState);
    setDevices((prev) =>
      prev.map((d) => ({
        ...d,
        isControlActive: !nextState,
      }))
    );
    backendBridge.stopAllControls();
  };

  // Sorted devices
  const sortedDevices = [...devices].sort((a, b) => {
    if (sortBy === 'İsim') return a.name.localeCompare(b.name, 'tr');
    if (sortBy === 'Ping') return a.ping - b.ping;
    if (sortBy === 'IP') return a.ip.localeCompare(b.ip);
    return 0;
  });

  return (
    <div className="flex flex-col h-screen w-screen bg-[#050a16] text-slate-100 overflow-hidden select-none">
      {/* 1. Header / Window Title Bar */}
      <TitleBar isAppRunning={!allControlsStopped} />

      {/* 2. Main Middle Workspace */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Navigation Sidebar */}
        <Sidebar activeNav={activeNav} onSelectNav={setActiveNav} />

        {/* Center & Right Content Area */}
        <main className="flex-1 flex flex-col p-4 overflow-y-auto bg-[#060c18] space-y-4">
          {/* Top Section: Connected Phones Grid (4/4) */}
          <DeviceGrid
            devices={sortedDevices}
            selectedDeviceId={selectedDeviceId}
            sortBy={sortBy}
            onSelectDevice={setSelectedDeviceId}
            onSortChange={setSortBy}
          />

          {/* Bottom Split Layout: [Active Banner + Gamepad + Telemetry] | [Device Management] */}
          {selectedDevice && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 items-stretch">
              {/* Left & Center Combined Area (9 of 12 columns) */}
              <div className="lg:col-span-9 flex flex-col justify-between space-y-3">
                {/* Active Device Info Bar */}
                <ActiveDeviceBanner
                  device={selectedDevice}
                  onToggleControl={(active) =>
                    handleToggleControl(selectedDevice.id, active)
                  }
                />

                {/* Gamepad Visual & Telemetry Panel Row */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch flex-1">
                  {/* Big Gamepad Canvas (7 of 12) */}
                  <div className="md:col-span-7 bg-[#0a1222]/80 border border-[#14233f] rounded-2xl flex items-center justify-center p-3 shadow-md relative">
                    <LargeGamepad
                      buttons={selectedDevice.buttons}
                      leftStick={selectedDevice.leftStick}
                      rightStick={selectedDevice.rightStick}
                      onButtonPress={handleButtonPress}
                    />
                  </div>

                  {/* Telemetry (Button status & Stick coordinates) (5 of 12) */}
                  <div className="md:col-span-5 flex flex-col">
                    <TelemetryPanel
                      device={selectedDevice}
                      onToggleButton={handleButtonPress}
                    />
                  </div>
                </div>
              </div>

              {/* Right Sidebar: Cihaz Yönetimi (3 of 12 columns) */}
              <div className="lg:col-span-3 flex flex-col">
                <DeviceManagementPanel
                  selectedDevice={selectedDevice}
                  allDevices={devices}
                  onSelectDevice={setSelectedDeviceId}
                  onUpdateDeviceName={handleUpdateDeviceName}
                  onUpdateDeviceRole={handleUpdateDeviceRole}
                  onRemoveDevice={handleRemoveDevice}
                  onStopAllControls={handleStopAllControls}
                  allControlsStopped={allControlsStopped}
                />
              </div>
            </div>
          )}
        </main>
      </div>

      {/* 3. Bottom Footer Status Bar */}
      <StatusBar
        connectedCount={devices.filter((d) => d.connected).length}
        totalCount={devices.length}
        version="v1.0.0"
        isInternetActive={true}
      />
    </div>
  );
};

export default App;
