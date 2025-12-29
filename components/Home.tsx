
import React from 'react';
import { AppTab } from '../types';

interface HomeProps {
  onNavigate: (tab: AppTab, intent?: string) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const date = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <div className="p-6 pb-28 w-full max-w-md mx-auto overflow-y-auto h-screen scrollbar-hide">
      <header className="mb-10 pt-4 animate-slide-up">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-pink-500 font-bold text-[10px] uppercase tracking-[0.3em] mb-1">{date}</p>
            <h1 className="text-4xl font-serif text-gray-900 leading-tight">
              Hey, <span className="italic text-pink-600">Sparkle.</span>
            </h1>
          </div>
          <div className="w-12 h-12 bg-gray-900 rounded-2xl flex items-center justify-center text-white shadow-xl rotate-3">
            <span className="text-xl">💅</span>
          </div>
        </div>
      </header>

      {/* Hero Card */}
      <div 
        onClick={() => onNavigate(AppTab.ASSISTANT, "Latest Chrome Trends")}
        className="animate-slide-up stagger-1 relative mb-8 group cursor-pointer overflow-hidden rounded-[2.5rem] bg-gray-900 text-white shadow-2xl shadow-gray-200 p-8 transition-all duration-500 hover:shadow-pink-100 active:scale-[0.98]"
      >
        <div className="absolute top-0 right-0 -mr-12 -mt-12 w-48 h-48 bg-pink-500/20 rounded-full blur-3xl transition-transform group-hover:scale-150"></div>
        <div className="relative z-10">
          <span className="bg-pink-600 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest mb-4 inline-block">Pro Tip</span>
          <h2 className="text-2xl font-serif italic mb-2">Chrome is Back ✨</h2>
          <p className="text-gray-400 leading-relaxed text-xs opacity-90 max-w-[210px]">
            Hailey Bieber's "Glazed Donut" is evolving. Want to see the new 2024 versions?
          </p>
          <div className="mt-6 flex items-center text-pink-500 text-xs font-bold uppercase tracking-widest">
            Talk to Sparkle 
            <span className="ml-2 group-hover:translate-x-2 transition-transform">→</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div 
          onClick={() => onNavigate(AppTab.CAMERA)}
          className="animate-slide-up stagger-2 bg-white p-6 rounded-[2.5rem] border border-gray-50 shadow-sm hover:border-pink-200 transition-all duration-300 cursor-pointer active:scale-95 group"
        >
          <div className="w-12 h-12 bg-pink-50 rounded-2xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">🔬</div>
          <h4 className="font-bold text-gray-900 text-sm">Health Scan</h4>
          <p className="text-[10px] text-gray-400 mt-1 leading-tight">Check for ridges, peeling, or strength.</p>
        </div>
        <div 
          onClick={() => onNavigate(AppTab.FIND)}
          className="animate-slide-up stagger-3 bg-white p-6 rounded-[2.5rem] border border-gray-50 shadow-sm hover:border-blue-200 transition-all duration-300 cursor-pointer active:scale-95 group"
        >
          <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">📍</div>
          <h4 className="font-bold text-gray-900 text-sm">Best Techs</h4>
          <p className="text-[10px] text-gray-400 mt-1 leading-tight">Locate 5-star salons near you.</p>
        </div>
      </div>

      {/* Social Proof */}
      <div className="animate-slide-up stagger-4 bg-pink-50/40 rounded-[2.5rem] p-6 border border-pink-100/30 mb-10">
        <div className="flex items-center mb-4">
          <div className="flex -space-x-2 mr-4">
            {[1,2,3].map(i => (
              <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center text-[8px] font-bold">U{i}</div>
            ))}
            <div className="w-8 h-8 rounded-full border-2 border-white bg-pink-600 text-white flex items-center justify-center text-[8px] font-bold">+5k</div>
          </div>
          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Community Approved</p>
        </div>
        <p className="text-xs text-gray-600 leading-relaxed italic">
          "The best nail assistant I've ever used. Sparkle knows her stuff!"
        </p>
      </div>

      <footer className="text-center pb-8 opacity-20">
        <p className="text-[8px] font-bold uppercase tracking-[0.5em] text-gray-400">Powered by Gemini Pro • Sparkle AI v1.2</p>
      </footer>
    </div>
  );
};

export default Home;
