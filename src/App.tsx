import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Dashboard } from './components/dashboard/Dashboard';
import { VoiceInput } from './components/voice/VoiceInput';
import { VideoAnalysis } from './components/video/VideoAnalysis';
import { Header } from './components/layout/Header';
import { BottomNav } from './components/layout/BottomNav';

export type View = 'dashboard' | 'voice' | 'video';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentView} />;
      case 'voice':
        return <VoiceInput />;
      case 'video':
        return <VideoAnalysis />;
      default:
        return <Dashboard onNavigate={setCurrentView} />;
    }
  };

  const getPageTitle = () => {
    switch (currentView) {
      case 'dashboard': return '스마트 안전점검 AI';
      case 'voice': return '음성 점검 입력';
      case 'video': return '실시간 위험요소 분석';
      default: return '스마트 안전점검 AI';
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header title={getPageTitle()} view={currentView} onBack={() => setCurrentView('dashboard')} />
      
      <main className="flex-1 pb-[100px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="w-full h-full"
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>

      <BottomNav />
    </div>
  );
}
