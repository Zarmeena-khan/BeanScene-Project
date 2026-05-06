'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useChat } from '@/context/ChatContext';

export function FloatingChatButton() {
  const { openChat } = useChat();

  return (
    <button
      onClick={openChat}
      className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-brown-dark text-cream rounded-full shadow-2xl hover:bg-brown-mid transition-all duration-300 flex items-center justify-center group"
      aria-label="Open chat"
    >
      {/* Pulse Animation Ring */}
      <span className="absolute inset-0 rounded-full bg-brown-dark animate-ping opacity-75"></span>

      {/* Icon */}
      <MessageCircle size={24} className="relative z-10" />
    </button>
  );
}

export default FloatingChatButton;
