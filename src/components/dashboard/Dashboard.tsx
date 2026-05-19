import { Video, Mic, CheckCircle2, Battery, ChevronRight } from 'lucide-react';
import { View } from '../../App';

interface DashboardProps {
  onNavigate: (view: View) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  return (
    <div className="px-4 pt-20 flex flex-col gap-6">
      {/* Banner */}
      <div className="relative w-full h-[220px] rounded-xl overflow-hidden bg-navy-primary shadow-lg group">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=1000")' }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-navy-primary/90 via-navy-primary/40 to-transparent" />
        </div>
        
        <div className="absolute bottom-6 left-6 right-6">
          <div className="inline-flex items-center gap-2 bg-danger text-white px-3 py-1 rounded-full text-xs font-bold mb-3 animate-pulse">
            <span className="w-2 h-2 bg-white rounded-full" />
            실시간 현장 모니터링 중
          </div>
          <h2 className="text-white text-2xl font-bold leading-tight">
            건설 현장의 안전,<br />AI가 함께 지킵니다.
          </h2>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-col gap-4">
        <button 
          onClick={() => onNavigate('video')}
          className="bg-white p-6 rounded-xl border border-[#c4c6d0] shadow-sm flex items-center gap-6 text-left touch-target h-auto hover:bg-[#f4f3f8] transition-colors"
          id="action-video"
        >
          <div className="w-16 h-16 rounded-full bg-navy-primary flex items-center justify-center text-white shrink-0">
            <Video size={32} />
          </div>
          <div className="flex-1">
            <h3 className="text-navy-primary font-bold text-lg">동영상 위험분석</h3>
            <p className="text-sm text-[#44474f]">AI 실시간 영상 분석</p>
          </div>
          <ChevronRight className="text-[#c4c6d0]" />
        </button>

        <button 
          onClick={() => onNavigate('voice')}
          className="bg-white p-6 rounded-xl border-2 border-danger shadow-sm flex items-center gap-6 text-left touch-target h-auto hover:bg-[#fff5f5] transition-colors"
          id="action-voice"
        >
          <div className="w-16 h-16 rounded-full bg-danger/10 flex items-center justify-center text-danger shrink-0 ring-4 ring-danger/10">
            <Mic size={32} />
          </div>
          <div className="flex-1">
            <h3 className="text-navy-primary font-bold text-lg">음성 점검입력</h3>
            <p className="text-sm text-[#44474f]">핸즈프리 음성 기록</p>
          </div>
          <ChevronRight className="text-[#c4c6d0]" />
        </button>
      </div>

      {/* Status Chips */}
      <div className="flex gap-3 mt-2">
        <div className="flex items-center gap-2 px-4 py-2 bg-[#e3e2e7] rounded-lg text-xs font-medium text-navy-primary">
          <CheckCircle2 size={16} className="text-success" />
          네트워크 양호
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-[#e3e2e7] rounded-lg text-xs font-medium text-navy-primary">
          <Battery size={16} className="text-danger rotate-90" />
          82% 충전됨
        </div>
      </div>
    </div>
  );
}
