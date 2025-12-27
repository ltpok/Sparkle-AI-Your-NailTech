
import React from 'react';
import { AppTab } from '../types';

interface HomeProps {
  onNavigate: (tab: AppTab, intent?: string) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const date = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <div className="p-6 pb-28 w-full max-w-md mx-auto">
      <header className="mb-10 pt-4 animate-slide-up">
        <p className="text-pink-500 font-bold text-xs uppercase tracking-[0.2em] mb-1">{date}</p>
        <h1 className="text-4xl font-serif text-gray-900 leading-tight">
          Hello, <span className="italic text-pink-600">Gorgeous.</span>
        </h1>
        <p className="text-gray-500 mt-2 font-medium">Ready for a fresh set of tips today?</p>
      </header>

      <div className="animate-slide-up stagger-1 relative mb-10 group cursor-pointer overflow-hidden rounded-[2.5rem] bg-pink-600 text-white shadow-2xl shadow-pink-200 p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-pink-300 active:scale-[0.98]">
        <div className="absolute top-0 right-0 -mr-8 -mt-8 w-40 h-40 bg-white/10 rounded-full blur-2xl transition-transform group-hover:scale-110"></div>
        <div className="relative z-10">
          <span className="bg-white/20 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4 inline-block">Daily Care</span>
          <h2 className="text-2xl font-serif italic mb-3">Hydration is Key 💧</h2>
          <p className="text-pink-50 leading-relaxed text-sm opacity-90">
            "Before applying any color, ensure your cuticles are pushed back gently and oiled. A hydrated base makes any manicure look professional."
          </p>
        </div>
      </div>

      <h3 className="animate-slide-up stagger-2 text-xs font-bold uppercase tracking-widest text-gray-400 mb-6 flex items-center">
        Quick Actions <span className="ml-4 flex-1 h-[1px] bg-gray-100"></span>
      </h3>

      <div className="grid grid-cols-2 gap-4 mb-10">
        <div 
          onClick={() => onNavigate(AppTab.CAMERA)}
          className="animate-slide-up stagger-2 bg-white p-6 rounded-[2rem] border border-gray-50 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-pointer active:scale-95"
        >
          <div className="w-12 h-12 bg-pink-50 rounded-2xl flex items-center justify-center text-2xl mb-4 transition-transform">✨</div>
          <h4 className="font-bold text-gray-900 text-sm">Health Check</h4>
          <p className="text-[11px] text-gray-400 mt-1 leading-tight">Instant AI analysis of your natural nails.</p>
        </div>
        <div 
          onClick={() => onNavigate(AppTab.ASSISTANT, "Design Consultation")}
          className="animate-slide-up stagger-3 bg-white p-6 rounded-[2rem] border border-gray-50 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-pointer active:scale-95"
        >
          <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center text-2xl mb-4 transition-transform">🎨</div>
          <h4 className="font-bold text-gray-900 text-sm">Design Ideas</h4>
          <p className="text-[11px] text-gray-400 mt-1 leading-tight">Trending styles for the current season.</p>
        </div>
      </div>

      <div className="space-y-4">
        <div 
          onClick={() => onNavigate(AppTab.FIND)}
          className="animate-slide-up stagger-4 bg-white p-5 rounded-3xl border border-gray-50 flex items-center group cursor-pointer active:bg-gray-50 hover:border-pink-100 transition-all duration-300"
        >
          <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center text-xl mr-4 group-hover:scale-110 transition-transform">📍</div>
          <div className="flex-1">
            <h4 className="font-bold text-gray-900 text-sm">Nearby Salons</h4>
            <p className="text-xs text-gray-400">Find top-rated tech near you.</p>
          </div>
          <div className="text-gray-300 group-hover:translate-x-1 transition-transform">→</div>
        </div>
      </div>
    </div>
  );
};

export default Home;
