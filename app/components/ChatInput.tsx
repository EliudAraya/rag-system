'use client';
import { useState } from 'react';
import type { Message } from '../types';

interface ChatInputProps {
  onNewMessage: (msg: Message) => void;
  onStreamStart: () => void;
  onStreamEnd: () => void;
}

export default function ChatInput({
  onNewMessage,
  onStreamStart,
  onStreamEnd,
}: ChatInputProps) {
  const [value, setValue] = useState('');
  const [loading, setLoading] = useState(false);

  const canSend = value.trim().length > 0 && !loading;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!canSend) return;

    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: value.trim(),
    };
    onNewMessage(userMsg);
    setValue('');
    setLoading(true);
    onStreamStart();

    try {
      const res = await fetch('/api/askme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: userMsg.content }),
      });
      const data = await res.json();
      onNewMessage({
        id: crypto.randomUUID(),
        role: res.ok ? 'assistant' : 'error',
        content: typeof data === 'string' ? data : (data?.error ?? 'Request failed'),
      });
    } catch {
      onNewMessage({
        id: crypto.randomUUID(),
        role: 'error',
        content: 'Failed to reach the terminal core. Check connection.',
      });
    } finally {
      setLoading(false);
      onStreamEnd();
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative w-full max-w-3xl border border-line bg-bg-panel/80 backdrop-blur-xl clip-panel"
    >
      <div className="status-strip absolute top-0 left-0 w-1/3" />

      <div className="flex items-end gap-3 p-3">
        <span className="neon-primary pb-2 font-body text-sm text-primary select-none">
          &gt;
        </span>
        <textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              e.currentTarget.form?.requestSubmit();
            }
          }}
          rows={1}
          placeholder="// TRANSMIT QUERY TO RAG SYSTEM..."
          className="max-h-40 min-h-10 flex-1 resize-none bg-transparent font-body text-sm leading-6 text-text placeholder:text-text-dim focus:outline-none"
        />

        <button
          type="submit"
          disabled={!canSend}
          className="clip-btn group relative flex h-11 w-11 shrink-0 items-center justify-center border border-primary/50 bg-primary/10 text-primary transition-all hover:bg-primary hover:text-bg disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-primary/10 disabled:hover:text-primary"
          aria-label="Send message"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          >
            <path
              d="M3 12L21 4l-6 16-3-6-6-2z"
              fill="currentColor"
            />
            <path d="M12 14l9-10" stroke="currentColor" />
          </svg>
        </button>
      </div>

      <div className="flex items-center justify-between border-t border-line px-4 py-1.5">
        <span className="font-body text-[9px] tracking-[0.25em] text-text-dim">
          ENTER=SEND&nbsp;&nbsp;|&nbsp;&nbsp;SHIFT+ENTER=NEWLINE
        </span>
        <span className={`font-body text-[9px] tracking-[0.25em] ${loading ? 'text-primary neon-primary blink' : 'text-text-dim'}`}>
          {loading ? 'PROCESSING...' : 'STANDBY'}
        </span>
      </div>
    </form>
  );
}
