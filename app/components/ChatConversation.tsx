'use client';
import { useEffect, useRef, useState } from 'react';
import ChatInput from './ChatInput';
import ChatMessage from './ChatMessage';
import type { Message } from '../types';

const INITIAL: Message = {
  id: 'boot',
  role: 'system',
  content:
    'RAG_SYSTEM INITIALIZED.\n\nUPLINK READY. AWAITING QUERY. REQUEST DATA VIA THE ACQUISITION NODE TO EXPAND THE KNOWLEDGE BASE.',
};

export default function ChatConversation() {
  const [messages, setMessages] = useState<Message[]>([INITIAL]);
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, thinking]);

  const addMessage = (msg: Message) =>
    setMessages((prev) => [...prev, msg]);

  return (
    <section className="flex h-screen min-w-0 flex-1 flex-col">
      {/* Top status bar */}
      <header className="flex items-center justify-between border-b border-line px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="clip-btn border border-primary/50 bg-primary/10 px-2 py-0.5 font-body text-[10px] tracking-[0.25em] text-primary neon-primary">
            LINKED
          </span>
          <span className="font-body text-[11px] tracking-[0.2em] text-text-dim">
            SECURE UPLINK // SESSION 001
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_#00FF41]" />
          <span className="font-body text-[10px] tracking-[0.3em] text-primary neon-primary">
            ONLINE
          </span>
        </div>
      </header>

      {/* Conversation */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-6 py-8">
        <div className="mx-auto flex max-w-3xl flex-col gap-6">
          {messages.map((m) => (
            <ChatMessage key={m.id} message={m} />
          ))}

          {thinking && (
            <div className="flex w-full flex-col items-start msg-in">
              <div className="mb-1 flex items-center gap-2">
                <span className="h-px w-6 bg-current text-primary" />
                <span className="font-body text-[10px] tracking-[0.3em] text-primary neon-primary">
                  &gt; PROCESSING
                </span>
              </div>
              <div className="border border-primary/30 bg-primary/[0.04] px-5 py-4 clip-panel">
                <p className="typing-dots">
                  <span /><span /><span />
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Input dock */}
      <div className="flex justify-center px-6 pb-6 pt-2">
        <ChatInput
          onNewMessage={addMessage}
          onStreamStart={() => setThinking(true)}
          onStreamEnd={() => setThinking(false)}
        />
      </div>
    </section>
  );
}
