
import React, { useState } from 'react';
import { AppTab } from './types';
import Navigation from './components/Navigation';
import Home from './components/Home';
import Find from './components/Find';
import Assistant from './components/Assistant';
import Camera from './components/Camera';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.HOME);
  const [assistantIntent, setAssistantIntent] = useState<string | null>(null);

  const navigateWithIntent = (tab: AppTab, intent: string | null = null) => {
    setAssistantIntent(intent);
    setActiveTab(tab);
  };

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.HOME:
        return <Home onNavigate={navigateWithIntent} />;
      case AppTab.FIND:
        return <Find />;
      case AppTab.ASSISTANT:
        return <Assistant initialIntent={assistantIntent} clearIntent={() => setAssistantIntent(null)} />;
      case AppTab.CAMERA:
        return <Camera />;
      default:
        return <Home onNavigate={navigateWithIntent} />;
    }
  };

  return (
    <div className="flex justify-center bg-gray-50 min-h-screen">
      <div className="w-full max-w-md bg-white min-h-screen relative shadow-2xl shadow-gray-200 overflow-x-hidden">
        {/* Main Content Area */}
        <main className="pb-32 min-h-screen">
          {renderContent()}
        </main>

        {/* Persistent Navigation (Now constrained to parent width) */}
        <div className="fixed bottom-0 left-0 right-0 flex justify-center pointer-events-none z-50">
          <div className="w-full max-w-md px-6 pb-8 pointer-events-auto">
            <Navigation activeTab={activeTab} setActiveTab={(tab) => navigateWithIntent(tab, null)} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
