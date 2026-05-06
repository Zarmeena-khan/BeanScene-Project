'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Coffee, MessageCircle, Sparkles, X, Minimize2 } from 'lucide-react';
import { useChat } from '@/context/ChatContext';

export function ChatWidget() {
  const { messages, sendMessage, isTyping, isOpen, closeChat } = useChat();
  const [inputValue, setInputValue] = useState('');
  const [isMinimized, setIsMinimized] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;
    await sendMessage(inputValue);
    setInputValue('');
  };

  const quickReplies = [
    { text: 'Suggest a Coffee', icon: Coffee },
    { text: 'I Need Energy', icon: Sparkles },
    { text: 'Something Cold', icon: Coffee },
    { text: 'Desi Twist', icon: Sparkles },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-0 right-0 md:bottom-6 md:right-6 z-50 w-full h-full md:w-96 md:h-[500px] bg-white md:rounded-2xl shadow-2xl border-0 md:border-2 border-brown-dark flex flex-col animate-fadeUp" style={{ maxHeight: isMinimized ? 'auto' : '100vh' }}>
      {/* Header */}
      <div className="bg-brown-dark text-cream rounded-t-none md:rounded-t-2xl p-4 flex items-center justify-between">
        <div>
          <h3 className="font-semibold flex items-center gap-2 text-base md:text-lg">
            <Coffee size={18} />
            Bean Buddy
          </h3>
          <p className="text-xs text-cream text-opacity-80">Your Coffee Guide</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="hidden md:block p-1 hover:bg-brown-mid rounded transition-colors"
          >
            <Minimize2 size={18} />
          </button>
          <button
            onClick={closeChat}
            className="p-2 hover:bg-brown-mid rounded transition-colors"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-surface2">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center text-text-warm">
                <Coffee size={32} className="mb-2 opacity-50" />
                <p className="text-sm">Hello! I'm Bean Buddy. Ask me about coffee!</p>
              </div>
            ) : (
              <>
                {messages.map(msg => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] md:max-w-[80%] px-3 md:px-4 py-2 rounded-2xl text-sm md:text-base ${
                        msg.type === 'user'
                          ? 'bg-brown-dark text-cream rounded-br-none'
                          : msg.type === 'error'
                          ? 'bg-red-100 text-red-800 rounded-bl-none'
                          : 'bg-white text-text-dark border border-brown-dark/20 rounded-bl-none'
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </>
            )}
            {isTyping && (
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-brown-dark rounded-full animate-blink"></span>
                <span className="w-2 h-2 bg-brown-dark rounded-full animate-blink" style={{ animationDelay: '0.2s' }}></span>
                <span className="w-2 h-2 bg-brown-dark rounded-full animate-blink" style={{ animationDelay: '0.4s' }}></span>
              </div>
            )}
          </div>

          {/* Quick Replies */}
          {messages.length === 0 && (
            <div className="px-4 py-3 border-t border-brown-dark/20 bg-white space-y-2">
              <p className="text-xs text-text-warm font-semibold">Quick Tips</p>
              <div className="grid grid-cols-2 gap-2">
                {quickReplies.map((reply, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setInputValue(reply.text);
                      handleSendMessage();
                    }}
                    className="text-xs px-2 py-2 bg-surface2 border border-brown-dark/20 text-brown-dark rounded-lg hover:bg-brown-dark hover:text-cream transition-colors min-h-[44px]"
                  >
                    {reply.text}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="border-t border-brown-dark/20 p-3 md:p-4 flex gap-2 bg-white rounded-b-none md:rounded-b-2xl">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              placeholder="Ask about coffee..."
              className="flex-1 px-3 py-2 md:py-3 border border-brown-dark/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-warm text-sm md:text-base min-h-[44px]"
            />
            <button
              onClick={handleSendMessage}
              disabled={isTyping || !inputValue.trim()}
              className="px-3 py-2 md:py-3 bg-brown-dark text-cream rounded-lg hover:bg-brown-mid transition-colors disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px] min-w-[44px] flex items-center justify-center"
            >
              <Sparkles size={18} />
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default ChatWidget;
