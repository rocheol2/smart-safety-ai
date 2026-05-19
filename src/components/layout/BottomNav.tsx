import { MapPin, Calendar, User } from 'lucide-react';

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#e3e2e7] border-t border-[#c4c6d0] h-[80px] flex items-center justify-around px-2 z-50">
      <div className="flex flex-col items-center justify-center gap-1 opacity-100">
        <div className="bg-navy-primary text-white px-4 py-1.5 rounded-full flex flex-col items-center min-w-[120px]">
          <MapPin size={18} />
          <span className="text-[10px] font-medium leading-none mt-1">용인 서천 현장</span>
        </div>
      </div>
      
      <div className="flex flex-col items-center justify-center text-navy-primary">
        <Calendar size={20} />
        <span className="text-[10px] font-bold mt-1">2024-05-20</span>
      </div>

      <div className="flex flex-col items-center justify-center text-navy-primary">
        <User size={20} />
        <span className="text-[10px] font-bold mt-1">홍길동 점검원</span>
      </div>
    </nav>
  );
}
