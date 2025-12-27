
import React from 'react';
import { AppTab } from '../types';

interface NavigationProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeTab, setActiveTab }) => {
  const iconColor = "#111827";

  return (
    <nav className="nav-pill animate-pop bg-white/90 backdrop-blur-xl border border-gray-100 rounded-full px-4 py-3 flex justify-around items-center w-full">
      
      {/* Home */}
      <button
        onClick={() => setActiveTab(AppTab.HOME)}
        className={`relative group flex flex-col items-center transition-all duration-300 ${activeTab === AppTab.HOME ? 'scale-110' : 'opacity-30 hover:opacity-60'}`}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transition-transform group-active:scale-90">
          <path d="M3 9.5L12 3L21 9.5V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V9.5Z" stroke={iconColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M9 21V12H15V21" stroke={iconColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        {activeTab === AppTab.HOME && <div className="absolute -bottom-1 w-1 h-1 bg-pink-500 rounded-full animate-pop"></div>}
      </button>

      {/* Find */}
      <button
        onClick={() => setActiveTab(AppTab.FIND)}
        className={`relative group flex flex-col items-center transition-all duration-300 ${activeTab === AppTab.FIND ? 'scale-110' : 'opacity-30 hover:opacity-60'}`}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transition-transform group-active:scale-90">
          <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" stroke={iconColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 22C14 18 20 15.4183 20 10C20 5.58172 16.4183 2 12 2C7.58172 2 4 5.58172 4 10C4 15.4183 10 18 12 22Z" stroke={iconColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        {activeTab === AppTab.FIND && <div className="absolute -bottom-1 w-1 h-1 bg-pink-500 rounded-full animate-pop"></div>}
      </button>

      {/* Assistant */}
      <button
        onClick={() => setActiveTab(AppTab.ASSISTANT)}
        className={`relative flex flex-col items-center transition-all duration-300 ${activeTab === AppTab.ASSISTANT ? 'scale-110' : 'opacity-40 hover:opacity-100'}`}
      >
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={activeTab === AppTab.ASSISTANT ? "animate-spin-slow" : ""}>
          <path d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2Z" stroke="#3B82F6" strokeWidth="2" strokeDasharray="4 4"/>
          <path d="M12 6C8.68629 6 6 8.68629 6 12C6 15.3137 8.68629 18 12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6Z" stroke="#60A5FA" strokeWidth="2" strokeDasharray="2 2"/>
          <circle cx="12" cy="12" r="3" fill="#2563EB" className="animate-pulse"/>
        </svg>
      </button>

      {/* Camera */}
      <button
        onClick={() => setActiveTab(AppTab.CAMERA)}
        className={`relative group flex flex-col items-center transition-all duration-300 ${activeTab === AppTab.CAMERA ? 'scale-110' : 'opacity-30 hover:opacity-60'}`}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transition-transform group-active:scale-90">
          <path d="M23 19C23 20.1046 22.1046 21 21 21H3C1.89543 21 1 20.1046 1 19V8C1 6.89543 1.89543 6 3 6H7L9 3H15L17 6H21C22.1046 6 23 6.89543 23 8V19Z" stroke={iconColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="12" cy="13" r="4" stroke={iconColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        {activeTab === AppTab.CAMERA && <div className="absolute -bottom-1 w-1 h-1 bg-pink-500 rounded-full animate-pop"></div>}
      </button>

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </nav>
  );
};

export default Navigation;
