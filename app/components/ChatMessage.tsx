import type { Message } from "../types";

const roleMeta: Record<
  Message["role"],
  { tag: string; accent: string; align: string; glow: string }
> = {
  user: {
    tag: "OPERATOR",
    accent: "text-secondary neon-secondary",
    align: "items-end",
    glow: "border-secondary-line bg-secondary/[0.05]",
  },
  assistant: {
    tag: "RAG SYSTEM",
    accent: "text-primary neon-primary",
    align: "items-start",
    glow: "border-line bg-primary/[0.04]",
  },
  system: {
    tag: "SYSTEM",
    accent: "text-alert",
    align: "items-start",
    glow: "border-alert/30 bg-alert/[0.05]",
  },
  error: {
    tag: "FAULT",
    accent: "text-error neon-error",
    align: "items-start",
    glow: "border-error/40 bg-error/[0.06]",
  },
};

export default function ChatMessage({ message }: { message: Message }) {
  const meta = roleMeta[message.role];

  return (
    <div className={`flex w-full flex-col ${meta.align} msg-in`}>
      <div className="mb-1 flex items-center gap-2">
        <span className="h-px w-6 bg-current opacity-60" />
        <span className={`font-body text-[10px] tracking-[0.3em] ${meta.accent}`}>
          &gt; {meta.tag}
        </span>
      </div>

      <div className={`max-w-[78%] border ${meta.glow} px-5 py-4 clip-panel`}>
        <p className="whitespace-pre-wrap font-body text-sm leading-relaxed text-text">
          {message.content}
        </p>
      </div>
    </div>
  );
}
