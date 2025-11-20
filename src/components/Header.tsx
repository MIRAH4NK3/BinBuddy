import { MapPin, Settings, Recycle } from 'lucide-react';
import type { LocationConfig } from '../types';

interface HeaderProps {
  location: LocationConfig;
  onOpenSettings: () => void;
  onReset: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  location,
  onOpenSettings,
  onReset,
}) => {
  return (
    <header className="sticky top-0 z-10 bg-gray-950/80 backdrop-blur-md border-b border-gray-800 px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-2 cursor-pointer" onClick={onReset}>
        <div className="bg-green-600 p-1.5 rounded-lg text-white shadow-green-900/20 shadow-lg">
          <Recycle size={20} strokeWidth={2.5} />
        </div>
        <span className="font-bold text-lg tracking-tight text-gray-100">
          BinBuddy
        </span>
      </div>

      <button
        onClick={onOpenSettings}
        className="flex items-center gap-1.5 text-xs font-medium text-gray-400 bg-gray-900 hover:bg-gray-800 border border-gray-800 px-3 py-1.5 rounded-full transition-colors"
      >
        <MapPin size={12} />
        <span>{location.city}</span>
        <Settings size={12} className="ml-1 opacity-50" />
      </button>
    </header>
  );
};
