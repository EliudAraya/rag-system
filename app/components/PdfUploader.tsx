'use client';
import { useRef, useState } from 'react';

const ALLOWED_EXT = ['pdf', 'txt', 'md'];
const MAX_SIZE = 10 * 1024 * 1024; // 10MB

type Status = 'idle' | 'dragging' | 'uploading' | 'success' | 'error';

export default function PdfUploader() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [fileName, setFileName] = useState<string>('');
  const [detail, setDetail] = useState<string>('');
  const [isOpen, setIsOpen] = useState(true);

  const busy = status === 'uploading';
  const accent =
    status === 'success'
      ? 'primary'
      : status === 'error'
        ? 'error'
        : status === 'dragging'
          ? 'secondary'
          : 'primary';

  const validate = (file: File): string | null => {
    const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
    if (!ALLOWED_EXT.includes(ext)) {
      return 'UNSUPPORTED FORMAT. ACCEPTED: .pdf / .txt / .md';
    }
    if (file.size > MAX_SIZE) {
      return 'EXCEEDS 10MB UPLOAD LIMIT';
    }
    return null;
  };

  const handleFile = async (file: File) => {
    const reason = validate(file);
    if (reason) {
      setDetail(reason);
      setStatus('error');
      return;
    }

    setFileName(file.name);
    setStatus('uploading');

    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/loaddata', { method: 'POST', body: formData });
      const data = await res.json();

      if (res.ok && data?.success) {
        setDetail(
          `${data.chunksInserted} CHUNKS INDEXED INTO QDRANT // ${data.fileName}`,
        );
        setStatus('success');
      } else {
        setDetail(data?.error ?? 'UPLOAD FAILED');
        setStatus('error');
      }
    } catch {
      setDetail('NETWORK/TERMINAL FAULT');
      setStatus('error');
    }
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setStatus('idle');
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const tone = (name: string) => {
    if (name === 'primary') return {
      border: 'border-primary/50',
      text: 'text-primary neon-primary',
      bg: 'bg-primary/[0.06]',
      hover: 'hover:bg-primary/[0.12]',
      icon: 'text-primary',
    };
    if (name === 'secondary') return {
      border: 'border-secondary/60',
      text: 'text-secondary neon-secondary',
      bg: 'bg-secondary/[0.08]',
      hover: 'hover:bg-secondary/[0.15]',
      icon: 'text-secondary',
    };
    if (name === 'error') return {
      border: 'border-error/60',
      text: 'text-error neon-error',
      bg: 'bg-error/[0.07]',
      hover: 'hover:bg-error/[0.12]',
      icon: 'text-error',
    };
    return {
      border: 'border-primary/50',
      text: 'text-primary neon-primary',
      bg: 'bg-primary/[0.06]',
      hover: 'hover:bg-primary/[0.12]',
      icon: 'text-primary',
    };
  };

  const t = tone(accent);

  const dropSignal =
    status === 'dragging'
      ? 'animate-pulse'
      : status === 'uploading'
        ? 'opacity-60'
        : '';

  const metaText = (() => {
    switch (status) {
      case 'uploading': return 'INDEXING INTO QDRANT...';
      case 'success': return 'UPLINK COMPLETE';
      case 'error': return 'UPLINK FAILED';
      default: return 'DRAG & DROP // OR CLICK TO CONNECT';
    }
  })();

  return (
    <div className="mb-6 w-full max-w-3xl">
      <button
        type="button"
        onClick={() => setIsOpen((o) => !o)}
        className="flex w-full items-center justify-between border border-line bg-bg-panel/80 px-4 py-3 text-left clip-panel transition-colors hover:bg-bg-elevated"
      >
        <span className="font-body text-xs tracking-[0.3em] text-text-dim">
          &gt; DATA ACQUISITION NODE
        </span>
        <span className={`font-body text-xs text-primary neon-primary ${isOpen ? '' : 'blink'}`}>
          {isOpen ? '▾' : '▸'}
        </span>
      </button>

      {isOpen && (
        <div className="glitch-in mt-2 border border-line bg-bg-panel/60 p-2 clip-panel">
          <div
            role="button"
            tabIndex={0}
            onDragOver={(e) => { e.preventDefault(); setStatus('dragging'); }}
            onDragLeave={() => setStatus('idle')}
            onDrop={onDrop}
            onClick={() => inputRef.current?.click()}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click(); }}
            className={`group flex cursor-pointer flex-col items-center justify-center gap-3 border border-dashed ${t.border} ${t.bg} ${t.hover} px-6 py-10 text-center transition-colors ${dropSignal}`}
          >
            <div className={`flex h-14 w-14 items-center justify-center border ${t.border} ${t.icon} clip-panel`}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 16V4m0 0L7 9m5-5l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M4 20h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>

            <p className={`font-display text-base font-semibold tracking-wide ${t.text}`}>
              {busy ? (
                <span className="typing-dots"><span /><span /><span /></span>
              ) : (
                metaText
              )}
            </p>

            <p className="font-body text-[10px] tracking-[0.25em] text-text-dim">
              FORMATS: PDF / TXT / MD &nbsp;•&nbsp; MAX 10MB
            </p>
          </div>

          {fileName && (
            <div className={`mt-2 flex items-center justify-between border ${accent === 'error' ? 'border-error/40' : 'border-line'} px-4 py-2 clip-btn`}>
              <span className="truncate font-body text-xs text-text">
                <span className={t.text}>{busy ? '▮' : '▸'}</span>&nbsp; {fileName}
              </span>
              <span className={`shrink-0 font-body text-[10px] tracking-[0.2em] ${t.text}`}>
                {status === 'uploading' ? 'PENDING' : status === 'success' ? 'LINKED' : 'FAULT'}
              </span>
            </div>
          )}

          {(status === 'success' || status === 'error') && detail && (
            <p className={`mt-2 px-1 font-body text-[10px] tracking-[0.15em] ${accent === 'error' ? 'text-error' : 'text-primary'}`}>
              {detail}
            </p>
          )}

          <input
            ref={inputRef}
            type="file"
            accept=".pdf,.txt,.md,application/pdf,text/plain,text/markdown"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFile(file);
              e.currentTarget.value = '';
            }}
          />
        </div>
      )}
    </div>
  );
}
