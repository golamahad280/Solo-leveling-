import React, { useState } from 'react';
import { ChatMessage, Profile } from '../types';
import { GlassCard } from '../components/GlassCard';
import { MessageSquareCode, Send, Sparkles, User, Bot, Check, ArrowRight } from 'lucide-react';

interface CoachScreenProps {
  chatMessages: ChatMessage[];
  onSendMessage: (content: string) => void;
  onExecuteAction: (actionType: string, payload: any) => void;
  profile: Profile;
}

export const CoachScreen: React.FC<CoachScreenProps> = ({ chatMessages, onSendMessage, onExecuteAction, profile }) => {
  const [input, setInput] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSendMessage(input);
    setInput('');
  };

  const suggestionChips = [
    'Analyze my current physique & stats',
    'Recommend a core workout',
    'Log my weight as 67.5 kg',
    'How do I rank up to Rank D?',
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] pb-20">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-cyan-500/20 mb-3">
        <div className="flex items-center space-x-2">
          <MessageSquareCode className="w-5 h-5 text-cyan-400" />
          <h1 className="font-orbitron font-black text-base text-cyan-300 tracking-wider">
            [ SYSTEM COACH AI ]
          </h1>
        </div>
        <span className="text-[10px] font-orbitron px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
          ONLINE
        </span>
      </div>

      {/* Chat Messages Area */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-1">
        {chatMessages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div
              key={msg.id}
              className={`flex items-start space-x-2.5 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}
            >
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center border ${
                  isUser
                    ? 'bg-blue-600/20 border-blue-400 text-blue-300'
                    : 'bg-cyan-950/80 border-cyan-400 text-cyan-300 box-glow-cyan'
                }`}
              >
                {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div
                className={`max-w-[78%] rounded-2xl p-3.5 text-xs leading-relaxed ${
                  isUser
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-tr-none'
                    : 'glass-panel border-cyan-500/30 text-slate-200 rounded-tl-none'
                }`}
              >
                <div className="font-orbitron text-[10px] text-cyan-400 mb-1">
                  {isUser ? profile.name : 'System Coach'}
                </div>
                <p className="whitespace-pre-wrap">{msg.content}</p>

                {msg.pendingAction && (
                  <div className="mt-3 pt-3 border-t border-cyan-500/30 space-y-2">
                    <div className="font-orbitron text-[10px] text-amber-300 font-bold flex items-center space-x-1">
                      <Sparkles className="w-3 h-3 text-amber-400 animate-pulse" />
                      <span>[ PENDING SYSTEM ACTION ]</span>
                    </div>
                    <div className="text-xs text-slate-300">{msg.pendingAction.label}</div>
                    <button
                      onClick={() => onExecuteAction(msg.pendingAction!.type, msg.pendingAction!.payload)}
                      className="w-full py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-orbitron font-bold text-xs hover:brightness-110 transition-all flex items-center justify-center space-x-1 box-glow-cyan"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Apply This Change</span>
                    </button>
                  </div>
                )}
                <div className="text-[9px] text-slate-500 font-orbitron mt-1.5 text-right">{msg.timestamp}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Suggestion Chips */}
      <div className="py-2 flex space-x-2 overflow-x-auto scrollbar-none">
        {suggestionChips.map((chip, idx) => (
          <button
            key={idx}
            onClick={() => onSendMessage(chip)}
            className="whitespace-nowrap px-3 py-1 rounded-xl bg-slate-900/80 border border-cyan-500/30 text-cyan-300 font-orbitron text-[11px] hover:bg-cyan-500/10 transition-all"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Input Bar */}
      <form onSubmit={handleSend} className="flex items-center space-x-2 pt-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask AI Coach (English, Bangla, Banglish)..."
          className="flex-1 bg-slate-900/90 border border-cyan-500/40 rounded-xl px-4 py-3 text-xs text-white font-orbitron focus:outline-none focus:border-cyan-400 box-glow-cyan"
        />
        <button
          type="submit"
          className="p-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-bold hover:brightness-110 transition-all box-glow-cyan"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
