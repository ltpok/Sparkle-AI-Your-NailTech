
import React, { useState, useEffect } from 'react';
import { AppTab, Salon, ChatMessage } from './types';
import Navigation from './components/Navigation';
import Home from './components/Home';
import Find from './components/Find';
import Assistant from './components/Assistant';
import Camera from './components/Camera';
import { getGeminiAssistant } from './services/geminiService';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.HOME);
  const [assistantIntent, setAssistantIntent] = useState<string | null>(null);
  const [cachedSalons, setCachedSalons] = useState<Salon[]>([]);
  
  // Persistent Chat State
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Hello honey! I'm Sparkle, your lead nail tech. Looking for care advice or a new trend today?" }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [chatInstance, setChatInstance] = useState<any>(null);

  // Initialize chat instance on mount
  useEffect(() => {
    try {
      const instance = getGeminiAssistant();
      setChatInstance(instance);
    } catch (error) {
      console.error("AI Initialization failed:", error);
    }
  }, []);

  const navigateWithIntent = (tab: AppTab, intent: string | null = null) => {
    setAssistantIntent(intent);
    setActiveTab(tab);
  };

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.HOME:
        return <Home onNavigate={navigateWithIntent} />;
      case AppTab.FIND:
        return <Find salons={cachedSalons} setSalons={setCachedSalons} />;
      case AppTab.ASSISTANT:
        return (
          <Assistant 
            initialIntent={assistantIntent} 
            clearIntent={() => setAssistantIntent(null)} 
            nearbySalons={cachedSalons}
            messages={chatMessages}
            setMessages={setChatMessages}
            input={chatInput}
            setInput={setChatInput}
            chatInstance={chatInstance}
          />
        );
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
        <main className="min-h-screen">
          {renderContent()}
        </main>

        {/* Persistent Navigation */}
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
