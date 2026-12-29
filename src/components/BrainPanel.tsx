/** The chat window: header, then the details form or the conversation and input. */
import React from "react";
import { Link } from "react-router-dom";
import { Mail, X } from "lucide-react";
import { Turnstile } from "@marsidev/react-turnstile";
import { TURNSTILE_SITE_KEY } from "@/utils/leads";
import Avatar from "@/assets/chatbot-seated.webp";
import type { useBrainChat } from "@/hooks/useBrainChat";
import { useReadAloud } from "@/hooks/useSpeech";
import { BrainComposer } from "@/components/BrainComposer";
import { BrainConversation } from "@/components/BrainConversation";
import { BrainIntake } from "@/components/BrainIntake";

interface BrainPanelProps {
  isMobile: boolean;
  /** Playing its closing transition; it is removed straight after. */
  closing: boolean;
  chat: ReturnType<typeof useBrainChat>;
  onClose: () => void;
}

export const BrainPanel: React.FC<BrainPanelProps> = ({ isMobile, closing, chat, onClose }) => {
  const { messages, busy, send, intake, finishIntake, checker } = chat;
  const reader = useReadAloud();

  return (
    <div
      role="dialog"
      aria-label="Chat with Brain"
      aria-hidden={closing || undefined}
      onKeyDown={(event) => event.key === "Escape" && onClose()}
      // Keeps what visitors type out of session recordings.
      data-clarity-mask="true"
      className={`fixed z-50 flex origin-bottom-right flex-col overflow-hidden border border-white/10 bg-slate-950 text-left shadow-[0_30px_70px_-15px_rgba(30,27,75,0.55)] ${
        closing ? "pointer-events-none motion-safe:animate-brain-out" : "motion-safe:animate-brain-in"
      } ${
        // Between the header and the bottom navigation; it has its own close button.
        isMobile
          ? "bottom-[calc(6rem+env(safe-area-inset-bottom))] right-3 w-[min(19rem,calc(100vw-1.5rem))] rounded-3xl"
          : "bottom-32 right-6 w-[22rem] rounded-[1.75rem]"
      } ${
        // The form is only as tall as its fields; the conversation needs a fixed height to scroll in.
        intake.done
          ? isMobile
            ? "h-[min(440px,calc(100dvh-12rem-env(safe-area-inset-bottom)))]"
            : "h-[min(580px,calc(100dvh-9rem))]"
          : isMobile
            ? "max-h-[calc(100dvh-12rem-env(safe-area-inset-bottom))]"
            : "max-h-[calc(100dvh-9rem)]"
      }`}
    >
      <header className={`relative flex items-center gap-3 px-4 text-white ${isMobile ? "pb-6 pt-3" : "pb-8 pt-4"}`}>
        {/* Soft lights drifting behind the title. */}
        <span aria-hidden="true" className="pointer-events-none absolute -left-6 -top-10 h-28 w-28 rounded-full bg-indigo-500/60 blur-2xl motion-safe:animate-brain-aurora theme-green:bg-emerald-500/50" />
        <span aria-hidden="true" className="pointer-events-none absolute -top-8 right-10 h-24 w-24 rounded-full bg-fuchsia-500/40 blur-2xl [animation-delay:-4.5s] motion-safe:animate-brain-aurora theme-green:bg-lime-500/30" />
        <span className="relative shrink-0">
          <span aria-hidden="true" className="absolute -inset-0.5 rounded-full bg-[conic-gradient(from_0deg,#60a5fa,#a78bfa,#f472b6,#60a5fa)] [animation-duration:5s] motion-safe:animate-spin theme-green:bg-[conic-gradient(from_0deg,#34d399,#a3e635,#2dd4bf,#34d399)]" />
          <img src={Avatar} alt="" className={`relative rounded-full bg-slate-900 object-contain ${isMobile ? "h-9 w-9" : "h-11 w-11"}`} />
        </span>
        <div className="relative flex min-w-0 flex-col">
          <span className="text-sm font-semibold leading-tight tracking-tight">Brain</span>
          <span className="flex items-center gap-1.5 text-[11px] text-slate-300">
            <span aria-hidden="true" className="relative flex h-1.5 w-1.5">
              <span className="absolute inset-0 rounded-full bg-emerald-400 motion-safe:animate-ping" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            <span className="truncate">AI assistant for Elan</span>
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="relative ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-slate-200 transition hover:bg-white/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white motion-safe:hover:rotate-90"
        >
          <X className="h-4 w-4" />
        </button>
      </header>
      <div className="relative -mt-4 flex min-h-0 flex-auto flex-col overflow-hidden rounded-t-[1.5rem] bg-white dark:bg-slate-900">
        {/* A thin band of colour moving along the top of the sheet. */}
        <span aria-hidden="true" className="h-0.5 shrink-0 bg-[linear-gradient(90deg,#60a5fa,#a78bfa,#f472b6,#60a5fa)] bg-[length:200%_100%] motion-safe:animate-brain-flow theme-green:bg-[linear-gradient(90deg,#34d399,#a3e635,#2dd4bf,#34d399)]" />

      {!intake.done ? (
        <BrainIntake onDone={finishIntake} />
      ) : (
        <div className="flex min-h-0 flex-1 flex-col motion-safe:animate-brain-rise">
          <BrainConversation messages={messages} busy={busy} note={intake.note} reader={reader} onAsk={(q) => void send(q)} onClose={onClose} />
          <div>
            {/* Stays out of sight unless Cloudflare needs the visitor to tick a box. */}
            <div className="px-3">
              <Turnstile ref={checker} siteKey={TURNSTILE_SITE_KEY} options={{ appearance: "interaction-only", size: "flexible" }} />
            </div>
            <BrainComposer isMobile={isMobile} busy={busy} onSend={(text) => void send(text)} onListen={reader.stop} />
            <div className="flex justify-center py-1.5">
              <Link
                to="/contact/"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-600 transition-colors hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-300 theme-green:hover:text-green-700"
              >
                <Mail className="h-3 w-3" />
                Contact Elan directly
              </Link>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
};
