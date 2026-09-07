'use client';
import PdfUploader from './PdfUploader';

export default function Sidebar() {
  const statusLine = (label: string, value: string, tone: string) => (
    <div className="flex items-center justify-between border-b border-line/60 py-1.5 font-body text-[10px] tracking-[0.15em]">
      <span className="text-text-dim">{label}</span>
      <span className={tone}>{value}</span>
    </div>
  );

  return (
    <aside className="flex h-full w-[300px] shrink-0 flex-col border-r border-line bg-bg-deep/60 backdrop-blur-xl">
      {/* Brand */}
      <div className="border-b border-line px-5 py-6">
        <p
          data-text="RAG_SYSTEM"
          className="cyber-text neon-primary font-display text-2xl font-bold tracking-[0.08em] text-primary"
        >
          RAG_SYSTEM
        </p>
        <p className="mt-1 font-body text-[10px] tracking-[0.35em] text-text-dim">
          RAG // QDRANT + OLLAMA
        </p>
      </div>

      {/* Scrollable body */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <p className="mb-3 font-body text-[10px] tracking-[0.3em] text-secondary neon-secondary">
          ▸ DATA ACQUISITION
        </p>
        <PdfUploader />

        <p className="mb-3 mt-8 font-body text-[10px] tracking-[0.3em] text-secondary neon-secondary">
          ▸ SESSION ARCHIVE
        </p>
        <nav className="space-y-1">
          {['Root access', 'Query log', 'Vector index', 'Retrieval cache'].map(
            (item, i) => (
              <button
                key={item}
                type="button"
                className="clip-btn flex w-full items-center gap-3 border border-transparent px-3 py-2 text-left font-body text-[11px] tracking-[0.1em] text-text-dim transition-colors hover:border-line hover:bg-primary/[0.06] hover:text-text"
              >
                <span className="text-primary">{String(i + 1).padStart(2, '0')}</span>
                {item}
              </button>
            ),
          )}
        </nav>
      </div>

      {/* System status */}
      <div className="border-t border-line px-5 py-4">
        {statusLine('CORE', 'ONLINE', 'text-primary neon-primary')}
        {statusLine('VECTOR DB', 'QDRANT', 'text-secondary neon-secondary')}
        {statusLine('MODEL', 'OLLAMA', 'text-alert')}
        <div className="mt-3 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_#00FF41] blink" />
          <span className="font-body text-[9px] tracking-[0.3em] text-text-dim">
            SYSTEM LINKED
          </span>
        </div>
      </div>
    </aside>
  );
}
