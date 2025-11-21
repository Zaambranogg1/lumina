import React from 'react';
import { Search, Bell, LayoutGrid } from 'lucide-react';

interface AppHeaderProps {
  onDashboardClick?: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({ onDashboardClick }) => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 px-6 py-6 flex justify-between items-center">
      <div className="relative">
        <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden border border-gray-100 shadow-sm">
          <img src="https://picsum.photos/100/100" alt="Avatar" className="w-full h-full object-cover" />
        </div>
        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
      </div>
      
      <div className="flex items-center gap-4">
        <button 
            onClick={onDashboardClick}
            className="p-2 rounded-full bg-white/50 backdrop-blur-sm active:scale-95 transition-transform hover:bg-white/80"
        >
            <LayoutGrid size={20} className="text-gray-700" />
        </button>
        <button className="p-2 rounded-full bg-white/50 backdrop-blur-sm active:scale-95 transition-transform relative">
            <Bell size={20} className="text-gray-700" />
            <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
        </button>
      </div>
    </header>
  );
};