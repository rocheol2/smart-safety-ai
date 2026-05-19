import { Video, VideoOff, Play, Save, MapPin, Search } from 'lucide-react';
import { motion } from 'motion/react';

interface AlertItemProps {
  id: string;
  type: 'WARNING' | 'CRITICAL' | 'NORMAL';
  title: string;
  confidence: number;
}

function AlertItem({ type, title, confidence }: AlertItemProps) {
  const getColors = () => {
    switch (type) {
      case 'WARNING': return { bg: 'bg-[#ffdad7]', border: 'border-l-warning', label: 'bg-warning', text: 'text-navy-primary' };
      case 'CRITICAL': return { bg: 'bg-[#ffdad7]', border: 'border-l-danger', label: 'bg-danger', text: 'text-navy-primary' };
      case 'NORMAL': return { bg: 'bg-[#e7f3ef]', border: 'border-l-success', label: 'bg-success', text: 'text-navy-primary' };
    }
  };

  const colors = getColors();

  return (
    <div className={`p-5 rounded-xl border-l-[6px] ${colors.border} ${colors.bg} flex items-center justify-between shadow-sm`}>
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 rounded-lg bg-white/60 flex items-center justify-center`}>
          {type === 'WARNING' && '⚠️'}
          {type === 'CRITICAL' && '🚫'}
          {type === 'NORMAL' && '✅'}
        </div>
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className={`${colors.label} text-white text-[10px] font-bold px-2 py-0.5 rounded leading-none`}>{type}</span>
            <span className="text-xs font-bold text-[#44474f]">{confidence}% 정확도</span>
          </div>
          <h4 className="font-bold text-navy-primary text-[15px]">{title}</h4>
        </div>
      </div>
      <button className="bg-navy-primary text-white text-xs font-bold px-3 py-2 rounded-lg touch-target h-auto">
        점검항목 등록
      </button>
    </div>
  );
}

export function VideoAnalysis() {
  return (
    <div className="px-4 pt-20 pb-10 flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-2xl font-bold text-navy-primary">실시간 위험요소 분석</h2>
        <div className="flex items-center gap-1 text-[#44474f] text-sm">
          <MapPin size={14} />
          용인 서천 현장 / 2구역
        </div>
      </div>

      {/* Video Feed Placeholder */}
      <div className="bg-[#dad9de] border border-[#c4c6d0] rounded-xl aspect-video relative flex flex-col items-center justify-center overflow-hidden shadow-inner group">
        <div className="absolute top-4 left-4 inline-flex items-center gap-2 bg-black/60 text-white px-2.5 py-1 rounded-full text-[10px] font-bold backdrop-blur-md">
          <div className="w-2 h-2 bg-danger rounded-full animate-pulse" />
          LIVE
        </div>
        
        <VideoOff size={64} className="text-[#747780] mb-4" />
        <p className="text-[#44474f] font-medium text-sm">카메라 신호를 대기 중입니다</p>
        
        <div className="absolute bottom-4 right-4 bg-black/40 text-white/80 text-[10px] px-2 py-1 rounded font-mono backdrop-blur-sm">
          ISO 400 | 1/60 | F2.8
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <button className="bg-danger text-white w-full py-4 rounded-full font-bold flex items-center justify-center gap-2 touch-target h-auto shadow-lg hover:bg-[#930013] transition-all" id="btn-record">
          <div className="w-4 h-4 rounded-full border-2 border-white flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full" />
          </div>
          녹화 시작
        </button>

        <button className="bg-surface-container-highest text-navy-primary w-full py-3 rounded-full font-bold flex items-center justify-center gap-2 touch-target h-auto border border-[#c4c6d0]" id="btn-pending">
          <Search size={18} />
          AI 분석 대기 중...
        </button>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="text-navy-primary font-bold text-lg">검출된 위험 요소</h3>
        <div className="flex flex-col gap-3">
          <AlertItem id="1" type="WARNING" title="안전모 미착용 의심" confidence={87} />
          <AlertItem id="2" type="CRITICAL" title="추락 위험구역 접근" confidence={92} />
          <AlertItem id="3" type="NORMAL" title="안전발판 정상" confidence={95} />
        </div>
      </div>

      <button className="mt-4 bg-navy-primary text-white w-full py-4 rounded-xl font-bold flex items-center justify-center gap-3 touch-target h-auto shadow-md" id="btn-save-all">
        <Save size={20} />
        분석결과 저장
      </button>
    </div>
  );
}
