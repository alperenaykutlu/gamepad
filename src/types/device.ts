export interface StickPosition {
  x: number;
  y: number;
}

export interface ButtonStates {
  a: boolean;
  b: boolean;
  x: boolean;
  y: boolean;
  l: boolean;
  r: boolean;
  dpadUp?: boolean;
  dpadDown?: boolean;
  dpadLeft?: boolean;
  dpadRight?: boolean;
  home?: boolean;
}

export interface Device {
  id: string;
  name: string;
  model: string;
  role: 'Yönetici' | 'Oyuncu' | 'İzleyici';
  ip: string;
  ping: number;
  connected: boolean;
  isControlActive: boolean;
  accentColor: 'blue' | 'green' | 'purple' | 'orange';
  phoneImage?: string;
  buttons: ButtonStates;
  leftStick: StickPosition;
  rightStick: StickPosition;
}

export interface AppState {
  devices: Device[];
  selectedDeviceId: string;
  isAppRunning: boolean;
  sortBy: 'İsim' | 'Ping' | 'IP';
  allControlPaused: boolean;
  activeTab: 'gamepad' | 'info';
}
