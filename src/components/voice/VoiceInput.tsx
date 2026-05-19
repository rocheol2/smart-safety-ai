import { useState } from 'react';
import { Mic, RotateCcw, Save, Info, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';

export function VoiceInput() {
  const [isRecording, setIsRecording] = useState(false);
  const [recognizedText, setRecognizedText] = useState('3층 외벽 비계 안전망 미설치 확인됨');

  return (
    <div className="px-4 pt-20 pb-10 flex flex-col gap-6">
      <div className="bg-white border border-[#c4c6d0] rounded-xl overflow-hidden shadow-sm aspect-[4/3] flex flex-col items-center justify-center relative">
        <div className="absolute inset-0 bg-gradient-to-b from-[#f4f3f8] to-transparent opacity-50" />
        
        <button 
          onClick={() => setIsRecording(!isRecording)}
          className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-300 relative z-10 ${
            isRecording ? 'bg-danger scale-110 shadow-[0_0_40px_rgba(181,24,34,0.4)]' : 'bg-danger shadow-lg'
          }`}
          id="mic-button"
        >
          <Mic size={56} className="text-white" />
          {isRecording && (
            <>
              <motion.div 
                className="absolute inset-0 rounded-full border-4 border-white/50"
                animate={{ scale: [1, 1.4], opacity: [0.5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <motion.div 
                className="absolute inset-0 rounded-full border-4 border-white/30"
                animate={{ scale: [1, 1.8], opacity: [0.3, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
              />
            </>
          )}
        </button>
        
        <p className="mt-8 text-navy-primary font-bold text-lg z-10">
          {isRecording ? '듣고 있습니다...' : '탭하여 음성 입력 시작'}
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-navy-primary font-bold">
          <span className="w-5 h-5 flex items-center justify-center">👁️</span>
          인식된 텍스트
        </div>
        <div className="bg-[#e3e2e7] p-6 rounded-xl min-h-[120px] text-lg text-navy-primary font-medium border border-[#c4c6d0]">
          {recognizedText}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="text-navy-primary font-bold">점검 항목 선택</div>
        <div className="relative">
          <button className="w-full bg-white border border-navy-primary rounded-xl px-4 py-4 flex items-center justify-between text-navy-primary font-medium touch-target h-auto" id="category-selector">
            추락 예방 - 비계/안전망
            <ChevronDown size={24} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-2">
        <button className="bg-white border border-[#c4c6d0] text-navy-primary py-4 rounded-xl font-bold flex items-center justify-center gap-2 touch-target h-auto active:bg-surface-variant hover:bg-surface-variant transition-colors" id="btn-retry">
          <RotateCcw size={20} />
          다시 녹음
        </button>
        <button className="bg-navy-primary text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 touch-target h-auto hover:bg-primary-container transition-colors" id="btn-save">
          <Save size={20} />
          점검 등록
        </button>
      </div>

      <p className="text-center text-xs text-[#44474f] italic mt-2">
        * 음성 입력은 건설현장 핸즈프리 환경에 최적화되어 있습니다
      </p>

      <div className="bg-[#d7e2ff] p-5 rounded-xl flex gap-4 border border-blue-200">
        <Info className="text-blue-600 shrink-0" />
        <div className="flex flex-col gap-1">
          <h4 className="font-bold text-navy-primary">AI 도움말</h4>
          <p className="text-sm text-navy-primary leading-relaxed">
            발견하신 위험 요소를 문장으로 말씀하시면 자동으로 분류해 드립니다.
          </p>
        </div>
      </div>
    </div>
  );
}
