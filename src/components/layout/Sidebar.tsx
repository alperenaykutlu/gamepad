import React from 'react';
import { Home, Smartphone, Settings, HelpCircle } from 'lucide-react';
import { QRCodeCard } from '../qr/QRCodeCard';

interface SidebarProps {
  activeNav?: string;
  onSelectNav?: (item: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeNav = 'Ana Sayfa',
  onSelectNav,
}) => {
  const navItems = [
    { id: 'Ana Sayfa', label: 'Ana Sayfa', icon: Home },
    { id: 'Bağlı Cihazlar', label: 'Bağlı Cihazlar', icon: Smartphone },
    { id: 'Ayarlar', label: 'Ayarlar', icon: Settings },
    { id: 'Yardım', label: 'Yardım', icon: HelpCircle },
  ];

  return (
    <aside className="w-64 bg-[#050a16] border-r border-[#111c30] flex flex-col justify-between p-4 shrink-0">
      {/* Top Nav List */}
      <nav className="space-y-1.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeNav === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectNav && onSelectNav(item.id)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? 'bg-[#1e58d8] text-white shadow-lg shadow-blue-600/30'
                  : 'text-slate-400 hover:text-white hover:bg-[#0c162b]'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Bottom Connection QR Card */}
      <div className="mt-auto pt-4">
        <QRCodeCard />
      </div>
    </aside>
  );
};
