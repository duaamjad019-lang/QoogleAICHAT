import React, { useState, useRef, useEffect, useCallback } from 'react';
import { type Message, Sender } from '../types';
import { getChatResponse } from '../services/geminiService';
import ChatMessage from './ChatMessage';
import { SendIcon, SpinnerIcon, AiIcon } from './icons';

const ChatScreen: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'initial',
      sender: Sender.AI,
      text: "Hello! I'm QOOGLE, your AI assistant. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = useCallback(async () => {
    const trimmedInput = input.trim();
    if (!trimmedInput || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      sender: Sender.User,
      text: trimmedInput,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const response = await getChatResponse(trimmedInput);
    
    const aiMessage: Message = {
      id: (Date.now() + 1).toString(),
      sender: Sender.AI,
      text: response.text,
      sources: response.sources,
    };
    
    setMessages((prev) => [...prev, aiMessage]);
    setIsLoading(false);
  }, [input, isLoading]);

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-4xl mx-auto bg-slate-900">
      <header className="flex items-center p-4 border-b border-slate-700 sticky top-0 bg-slate-900/80 backdrop-blur-md z-10">
        <AiIcon className="w-8 h-8 text-cyan-400" />
        <h1 className="text-xl font-bold ml-3 text-slate-200">QOOGLE AI Chat</h1>
      </header>

      <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
        {isLoading && (
            <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                <AiIcon className="w-5 h-5 text-white" />
            </div>
            <div className="flex items-center space-x-2 p-3 rounded-lg bg-slate-800">
                <SpinnerIcon className="w-5 h-5 text-slate-400" />
                <span className="text-slate-400 text-sm">QOOGLE is thinking...</span>
            </div>
            </div>
        )}
        <div ref={chatEndRef} />
      </main>

      <footer className="p-4 md:p-6 border-t border-slate-700 sticky bottom-0 bg-slate-900">
        <div className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask QOOGLE anything..."
            className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 pr-12 text-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none"
            rows={1}
            style={{ minHeight: '48px', maxHeight: '200px' }}
            onInput={(e) => {
                const target = e.target as HTMLTextAreaElement;
                target.style.height = 'auto';
                target.style.height = `${target.scrollHeight}px`;
            }}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-2 rounded-full bg-cyan-600 text-white hover:bg-cyan-700 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors"
          >
            <SendIcon className="w-5 h-5" />
          </button>
        </div>
      </footer>
    </div>
  );
};

export default ChatScreen;