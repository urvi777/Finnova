import React, { useEffect } from 'react';
import { TrendingUp } from 'lucide-react';

export const Splash: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(onFinish, 2500);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-primary-600 text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-[-20%] right-[-20%] w-96 h-96 bg-primary-500 rounded-full opacity-50 blur-3xl animate-pulse"></div>
      <div className="absolute bottom-[-20%] left-[-20%] w-96 h-96 bg-indigo-800 rounded-full opacity-50 blur-3xl animate-pulse"></div>

      <div className="z-10 flex flex-col items-center animate-[fade-in-up_1s_ease-out]">
        <div className="bg-white p-4 rounded-2xl shadow-xl mb-6">
          <TrendingUp size={48} className="text-primary-600" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight mb-2">FinNova</h1>
        <p className="text-primary-200 text-lg">Smart Money. Smart Future.</p>
      </div>

      <div className="absolute bottom-10 z-10">
        <div className="w-8 h-8 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
      </div>
    </div>
  );
};
