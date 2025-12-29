
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ChatMessage, Salon } from '../types';

interface AssistantProps {
  initialIntent?: string | null;
  clearIntent: () => void;
  nearbySalons: Salon[];
  messages: ChatMessage[];
  setMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  input: string;
  setInput: (val: string) => void;
  chatInstance: any;
}

const Assistant: React.FC<AssistantProps> = ({ 
  initialIntent, 
  clearIntent, 
  nearbySalons, 
  messages, 
  setMessages, 
  input, 
  setInput, 
  chatInstance 
}) => {
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const formatSalonsForAI = useCallback((salons: Salon[]) => {
    if (!salons || salons.length === 0) return "No salon data found yet. Suggest checking the Find tab.";
    // Updated to use 1. 2. 3. instead of * for consistency
    return salons.map((s, i) => `${i + 1}. ${s.name} (Rating: ${s.rating}, Address: ${s.address})`).join('\n');
  }, []);

  const handleInitialIntent = useCallback(async (intent: string) => {
    if (!chatInstance || loading) return;

    const salonContext = nearbySalons.length > 0 
      ? `\n\nCONTEXT (Local Salons): \n${formatSalonsForAI(nearbySalons)}`
      : "";

    const prompt = `Intent: User clicked "${intent}" from Home. Start the consultation. Remember to use clean numbered lists (1., 2., 3.) and NO asterisks. ${salonContext}`;
    
    setMessages(prev => [...prev, { role: 'user', text: `Consult me on: ${intent}` }]);
    setLoading(true);

    try {
      const response = await chatInstance.sendMessage({ message: prompt });
      setMessages(prev => [...prev, { role: 'model', text: response.text || "I'm drawing a blank, honey! Ask me again?" }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Salon's too noisy! Can you repeat that, sweetie?" }]);
    } finally {
      setLoading(false);
    }
  }, [chatInstance, loading, nearbySalons, formatSalonsForAI, setMessages]);

  useEffect(() => {
    if (initialIntent && chatInstance) {
      handleInitialIntent(initialIntent);
      clearIntent();
    }
  }, [initialIntent, chatInstance, handleInitialIntent, clearIntent]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim() || loading || !chatInstance) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    const isLocationQuery = ['where', 'find', 'near', 'salon', 'shop', 'tiệm', 'địa điểm'].some(kw => userMsg.toLowerCase().includes(kw));
    let finalPrompt = userMsg;

    if (isLocationQuery && nearbySalons.length > 0) {
      finalPrompt = `${userMsg}\n\n(Context - these are the user's local salons: ${formatSalonsForAI(nearbySalons)})`;
    }

    try {
      const response = await chatInstance.sendMessage({ message: finalPrompt });
      setMessages(prev => [...prev, { role: 'model', text: response.text || "My polish isn't dry yet, give me a second!" }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Dropped my file! Let's try that one more time." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      <header className="px-6 py-5 border-b border-gray-50 flex items-center justify-between bg-white z-10 shrink-0 shadow-sm">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-gray-900 rounded-2xl flex items-center justify-center text-xl shadow-lg rotate-3">✨</div>
          <div>
            <h2 className="text-sm font-bold text-gray-900 tracking-tight text-black">Sparkle AI</h2>
            <div className="flex items-center mt-1">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2 animate-pulse"></span>
              <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">Lead Tech Online</span>
            </div>
          </div>
        </div>
      </header>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-6 py-8 space-y-8 bg-[#fafafb]"
      >
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`animate-pop max-w-[85%] p-5 rounded-[2rem] text-sm leading-relaxed ${
              msg.role === 'user' 
                ? 'bg-gray-900 text-white rounded-br-none shadow-xl shadow-gray-200' 
                : 'bg-white text-gray-800 rounded-bl-none border border-gray-100 shadow-sm'
            }`}>
              <div className="whitespace-pre-wrap font-medium">
                {msg.text}
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="animate-pop bg-white p-5 rounded-[2rem] rounded-bl-none flex space-x-2 border border-gray-100">
              <div className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce"></div>
              <div className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce delay-150"></div>
              <div className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce delay-300"></div>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 pb-32 bg-white border-t border-gray-50 shrink-0">
        <div className="flex items-center space-x-3 bg-gray-50 p-1.5 rounded-3xl border border-gray-100 focus-within:border-pink-200 focus-within:bg-white transition-all shadow-inner">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask Sparkle anything..."
            className="flex-1 bg-transparent px-5 py-3 text-sm focus:outline-none placeholder-gray-400 font-semibold text-gray-900"
          />
          <button
            onClick={handleSend}
            disabled={loading || !chatInstance}
            className="bg-gray-900 text-white w-12 h-12 rounded-2xl flex items-center justify-center disabled:opacity-20 active:scale-90 transition-all shadow-lg"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Assistant;
