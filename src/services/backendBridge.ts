import { Device, ButtonStates, StickPosition } from '../types/device';

export type BackendListener = (event: string, data: any) => void;

class BackendBridge {
  private socket: WebSocket | null = null;
  private listeners: Map<string, Set<BackendListener>> = new Map();
  private isConnected = false;

  /**
   * Connects to user's backend WebSocket server if available (e.g. ws://localhost:8080)
   */
  public connect(url: string = 'ws://localhost:8080') {
    try {
      this.socket = new WebSocket(url);

      this.socket.onopen = () => {
        this.isConnected = true;
        this.emit('connection_status', { connected: true, url });
        console.log(`[GameLink Bridge] Connected to backend at ${url}`);
      };

      this.socket.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data);
          this.emit(message.event, message.data);
        } catch (e) {
          console.error('[GameLink Bridge] Parse error:', e);
        }
      };

      this.socket.onclose = () => {
        this.isConnected = false;
        this.emit('connection_status', { connected: false });
        console.log('[GameLink Bridge] Disconnected from backend');
      };

      this.socket.onerror = (err) => {
        console.warn('[GameLink Bridge] WebSocket server not reachable yet, operating in stand-alone mode.', err);
      };
    } catch (err) {
      console.warn('[GameLink Bridge] Failed to initialize WebSocket:', err);
    }
  }

  public on(event: string, listener: BackendListener) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(listener);
    return () => {
      this.listeners.get(event)?.delete(listener);
    };
  }

  public emit(event: string, data: any) {
    const eventListeners = this.listeners.get(event);
    if (eventListeners) {
      eventListeners.forEach(listener => listener(event, data));
    }
  }

  public send(event: string, data: any) {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify({ event, data }));
    } else {
      console.log(`[GameLink Bridge (Mock)] Sent event: ${event}`, data);
    }
  }

  public updateControllerState(deviceId: string, buttons: Partial<ButtonStates>, sticks?: { left?: StickPosition; right?: StickPosition }) {
    this.send('controller_update', { deviceId, buttons, sticks });
    this.emit('controller_update', { deviceId, buttons, sticks });
  }

  public removeDevice(deviceId: string) {
    this.send('remove_device', { deviceId });
    this.emit('device_removed', { deviceId });
  }

  public updateDeviceName(deviceId: string, name: string) {
    this.send('update_device_name', { deviceId, name });
    this.emit('device_updated', { deviceId, name });
  }

  public updateDeviceRole(deviceId: string, role: string) {
    this.send('update_device_role', { deviceId, role });
    this.emit('device_updated', { deviceId, role });
  }

  public toggleControl(deviceId: string, active: boolean) {
    this.send('toggle_control', { deviceId, active });
    this.emit('control_toggled', { deviceId, active });
  }

  public stopAllControls() {
    this.send('stop_all_controls', {});
    this.emit('all_controls_stopped', {});
  }
}

export const backendBridge = new BackendBridge();
