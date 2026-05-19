import { Bell, Menu, ChevronLeft } from 'lucide-react';
import { View } from '../../App';

interface HeaderProps {
  title: string;
  view: View;
  onBack: () => void;
}

export function Header({ title, view, onBack }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-navy-primary text-white flex items-center justify-between px-4 z-50 shadow-md">
      <div className="flex items-center gap-4">
        {view !== 'dashboard' ? (
          <button onClick={onBack} className="touch-target" id="back-button">
            <ChevronLeft size={24} />
          </button>
        ) : (
          <button className="touch-target" id="menu-button">
            <Menu size={24} />
          </button>
        )}
        <h1 className="text-lg font-bold truncate max-w-[200px]">{title}</h1>
      </div>
      <button className="touch-target relative" id="notification-button">
        <Bell size={24} />
        <span className="absolute top-3 right-3 w-2 h-2 bg-danger rounded-full border-2 border-navy-primary"></span>
      </button>
    </header>
  );
}
