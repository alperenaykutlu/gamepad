# gamepad

# GameLink Pro - Masaüstü Arayüzü (Desktop UI)

GameLink Pro, akıllı telefonları bilgisayara gamepad/kontrolcü olarak bağlayan ve yöneten sistemin masaüstü arayüzüdür.

Modern, modüler, bileşen tabanlı (component-driven) ve yüksek performanslı mimari ile tasarlanmıştır.

---

## 🚀 Hızlı Başlangıç

### 1. Geliştirme Sunucusunu Başlatma (Web/Tarayıcı Önizleme)
```bash
npm run dev
```
Uygulama `http://localhost:3000` adresinde açılır.

### 2. Masaüstü Uygulaması Olarak Başlatma (Electron Window)
```bash
npm run build
npm run electron
```

---

## 📁 Bileşen (Component) Mimarisi

```
src/
├── components/
│   ├── layout/
│   │   ├── TitleBar.tsx             # Pencere başlık çubuğu (Logo, slogan, durum rozeti, küçült/büyüt/kapat)
│   │   ├── Sidebar.tsx              # Sol menü (Ana Sayfa, Bağlı Cihazlar, Ayarlar, Yardım)
│   │   └── StatusBar.tsx            # Alt durum çubuğu (Cihaz sayısı, internet durumu, versiyon)
│   ├── devices/
│   │   ├── DeviceGrid.tsx           # 4'lü cihaz kart grid'i
│   │   ├── DeviceCard.tsx           # Telefon kartı (Mavi/Yeşil/Mor/Turuncu vurgular, telefon mockup'ı, ping, mini gamepad)
│   │   └── DeviceHeaderControls.tsx # Cihaz sayacı rozeti, bildirim zili, sıralama filtresi
│   ├── controller/
│   │   ├── ActiveDeviceBanner.tsx   # Seçili cihaz durum çubuğu (Yönetici tacı, kontrol durdurma butonu)
│   │   ├── LargeGamepad.tsx         # Büyük ergonomik interaktif gamepad (D-Pad, Analog Stick'ler, Renkli ABXY)
│   │   └── MiniGamepad.tsx          # Cihaz kartlarındaki kompakt gamepad vektörü
│   ├── telemetry/
│   │   ├── TelemetryPanel.tsx       # Sekmeli panel ("Gamepad" / "Cihaz Bilgisi")
│   │   ├── ButtonStatusList.tsx     # A, B, X, Y, L, R butonlarının Aktif/Pasif durum göstergeleri
│   │   └── StickTracker.tsx         # Sol Stick & Sağ Stick 2D dairesel radar ve X/Y koordinat okuyucu
│   ├── management/
│   │   └── DeviceManagementPanel.tsx# Sağ sidebar: İsim düzenleme, Rol seçimi, Cihazı kaldır, Diğer telefonlar listesi
│   └── qr/
│       └── QRCodeCard.tsx           # Sol alttaki bağlantı QR kodu ve "Yeni Kod Oluştur" butonu
├── services/
│   ├── backendBridge.ts             # Backend WebSocket / IPC entegrasyon köprüsü
│   └── mockData.ts                  # Örnek başlangıç verileri
├── types/
│   └── device.ts                    # TypeScript tip tanımlamaları
└── App.tsx                          # Ana uygulama ve durum yöneticisi
```

---

## 🔌 Backend Entegrasyonu

Projenizde backend hazır olduğu için `src/services/backendBridge.ts` dosyası doğrudan entegrasyona hazır hale getirilmiştir.

### 1. WebSocket Bağlantısı:
Varsayılan olarak `ws://localhost:8080` adresine bağlanır. Portu veya adresi değiştirmek için:
```typescript
import { backendBridge } from './services/backendBridge';

// Kendi backend portunuzu verin:
backendBridge.connect('ws://localhost:8080');
```

### 2. Backend'den Arayüze Veri Gönderme (Örnek JSON Paketleri):
Backend'iniz aşağıdaki formatta JSON mesajları gönderdiğinde arayüz anında güncellenir:

**Kontrolcü Girdisi (Buton / Analog):**
```json
{
  "event": "controller_update",
  "data": {
    "deviceId": "device-1",
    "buttons": {
      "a": true,
      "b": false,
      "x": false,
      "y": false,
      "l": false,
      "r": false
    },
    "sticks": {
      "left": { "x": 0.42, "y": -0.18 },
      "right": { "x": -0.21, "y": 0.36 }
    }
  }
}
```

**Cihaz Listesi Güncelleme:**
```json
{
  "event": "device_updated",
  "data": {
    "deviceId": "device-1",
    "name": "Mert'in Telefonu",
    "role": "Yönetici"
  }
}
```

---

## 🎮 Klavye Kısayolları (Test Modu)
Arayüzü test etmek için klavyenizden şu tuşları kullanabilirsiniz:
- `A` tuşu: **A Butonu** (Aktif/Pasif)
- `B` tuşu: **B Butonu** (Aktif/Pasif)
- `X` tuşu: **X Butonu** (Aktif/Pasif)
- `Y` tuşu: **Y Butonu** (Aktif/Pasif)
- `Q` tuşu: **L Butonu**
- `E` tuşu: **R Butonu**
- **Yön Tuşları (Oklar):** Sol Analog Çubuğunu hareket ettirir ve telemetriyi günceller.
