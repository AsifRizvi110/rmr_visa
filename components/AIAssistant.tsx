
import React, { useState } from 'react';
import { Bot, Send, X, MessageSquare, Loader2 } from 'lucide-react';
import { getVisaAssistance } from "../services/geminiService.ts";

const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    { role: 'bot', text: 'Welcome! I am your RMR AI Visa Assistant. How can I help you with your journey today?' }
  ]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    const response = await getVisaAssistance(userMsg);
    setMessages(prev => [...prev, { role: 'bot', text: response || 'I apologize, something went wrong.' }]);
    setLoading(false);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-28 right-8 z-[60] bg-amber-600 hover:bg-amber-700 text-white p-4 rounded-full shadow-[0_10px_30px_rgba(217,119,6,0.4)] transition-all hover:scale-110 active:scale-95 flex items-center justify-center"
      >
        <Bot size={32} />
      </button>

      {isOpen && (
        <div className="fixed bottom-10 right-8 md:bottom-24 md:right-10 z-[70] w-[90vw] md:w-96 h-[500px] bg-slate-900 border border-amber-900/50 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
          <div className="bg-amber-700 p-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Bot size={24} className="text-white" />
              <div>
                <h3 className="text-white font-bold text-sm">RMR AI Assistant</h3>
                <p className="text-amber-200 text-[10px] uppercase">Always Online</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white hover:bg-amber-800 p-1 rounded transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.role === 'user' ? 'bg-amber-600 text-white rounded-tr-none' : 'bg-slate-800 text-slate-200 rounded-tl-none'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-slate-800 p-3 rounded-2xl rounded-tl-none flex items-center gap-2">
                  <Loader2 className="animate-spin text-amber-500" size={16} />
                  <span className="text-xs text-slate-400">Consulting experts...</span>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-slate-800 border-t border-slate-700">
            <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about UAE/KSA visas..."
                className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors"
              />
              <button
                type="submit"
                disabled={loading}
                className="bg-amber-600 text-white p-2 rounded-lg hover:bg-amber-700 transition-colors disabled:opacity-50"
              >
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default AIAssistant;
