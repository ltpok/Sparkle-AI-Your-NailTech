
import React, { useState, useRef, useEffect } from 'react';
import { getGeminiAssistant } from '../services/geminiService';
import { ChatMessage } from '../types';

interface AssistantProps {
  initialIntent?: string | null;
  clearIntent: () => void;
}

const Assistant: React.FC<AssistantProps> = ({ initialIntent, clearIntent }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Hello honey! I'm your lead nail tech. Looking for care advice or a new trend today?" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatRef = useRef<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatRef.current = getGeminiAssistant();
    
    if (initialIntent) {
      handleInitialIntent(initialIntent);
      clearIntent();
    }
  }, [initialIntent]);

  const handleInitialIntent = async (intent: string) => {
    const prompt = `I am specifically looking for some "${intent}". Please start a design consultation with me. Ask me about my preferred color, nail shape (like Almond, Oval, Square, Round, or Square-Round/Squoval), service type (Regular, Gel, or Builder Gel), and if I want any charms or extras. Once you have all my info, calculate my design compatibility probability!`;
    
    setMessages(prev => [...prev, { role: 'user', text: `I'd like some design ideas!` }]);
    setLoading(true);

    try {
      const response = await chatRef.current.sendMessage({ message: prompt });
      setMessages(prev => [...prev, { role: 'model', text: response.text }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Oops, something went wrong. Try that again, honey!" }]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const response = await chatRef.current.sendMessage({ message: userMsg });
      setMessages(prev => [...prev, { role: 'model', text: response.text }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Oops, something went wrong. Try that again, honey!" }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      <header className="px-6 py-4 border-b border-gray-50 flex items-center space-x-3 bg-white z-10">
        <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center text-xl shadow-inner animate-pop">💅</div>
        <div>
          <h2 className="text-sm font-bold text-gray-900 leading-none">AI Tech Professional</h2>
          <div className="flex items-center mt-1">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1 animate-pulse"></span>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Active Now</span>
          </div>
        </div>
      </header>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-6 py-8 space-y-6 scroll-smooth bg-gray-50/30"
      >
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`animate-pop max-w-[85%] p-5 rounded-3xl text-sm leading-relaxed shadow-sm ${
              msg.role === 'user' 
                ? 'bg-gray-900 text-white rounded-br-none shadow-gray-200' 
                : 'bg-white text-gray-800 rounded-bl-none border border-pink-100'
            }`}>
              <p className="whitespace-pre-wrap">{msg.text}</p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="animate-pop bg-white p-4 rounded-3xl rounded-bl-none flex space-x-2 border border-pink-50">
              <div className="w-1.5 h-1.5 bg-pink-300 rounded-full animate-bounce"></div>
              <div className="w-1.5 h-1.5 bg-pink-300 rounded-full animate-bounce delay-100"></div>
              <div className="w-1.5 h-1.5 bg-pink-300 rounded-full animate-bounce delay-200"></div>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 pb-32 bg-white border-t border-gray-50">
        <div className="flex items-center space-x-2 bg-gray-50 p-2 rounded-[2rem] border border-gray-100 focus-within:border-pink-200 transition-colors">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about designs, colors, shapes..."
            className="flex-1 bg-transparent px-5 py-3 text-sm focus:outline-none placeholder-gray-400 font-medium"
          />
          <button
            onClick={handleSend}
            disabled={loading}
            className="bg-pink-600 text-white w-12 h-12 rounded-full flex items-center justify-center disabled:opacity-50 transition-all shadow-lg shadow-pink-200 active:scale-90 hover:bg-pink-700"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 rotate-90" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Assistant;
