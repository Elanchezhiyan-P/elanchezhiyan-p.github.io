/** The scrolling part of the chat: greeting, suggestions, messages and typing dots. */
import React, { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { ArrowUpRight, Square, Volume2 } from "lucide-react";
import type { BrainMessage } from "@/hooks/useBrainChat";
import type { useReadAloud } from "@/hooks/useSpeech";
import { BrainActions, BrainProjectCards } from "@/components/BrainReplyExtras";
import { followUps, openingSuggestions } from "@/utils/brainSuggestions";

// Only these hosts become links, whatever a reply contains.
const LINK = /(https:\/\/(?:www\.)?(?:codebyelan\.in|github\.com|linkedin\.com|[\w-]+\.medium\.com|topmate\.io|wa\.me)(?:\/[^\s)\]]*)?|info@codebyelan\.in)/g;

// Booking addresses end in an account name and number, so they show as words.
const linkLabel = (href: string) =>
  href.startsWith("https://topmate.io/") ? "booking page" : href.replace(/^https:\/\/(www\.)?/, "");

const withLinks = (text: string) =>
  text.split(LINK).map((part, i) => {
    if (i % 2 === 0) return part;
    const href = part.replace(/[.,;:!?]+$/, "");
    const rest = part.slice(href.length);
    return (
      <React.Fragment key={i}>
        <a
          href={href.startsWith("https://") ? href : `mailto:${href}`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-blue-700 underline underline-offset-2 [overflow-wrap:anywhere] dark:text-blue-300 theme-green:text-green-700 theme-green:dark:text-green-300"
        >
          {linkLabel(href)}
        </a>
        {rest}
      </React.Fragment>
    );
  });

const RISE = "motion-safe:animate-brain-rise";

const Suggestions: React.FC<{ questions: string[]; onAsk: (question: string) => void }> = ({ questions, onAsk }) => (
  <div className="flex flex-wrap gap-1.5 pt-1">
    {questions.map((question, index) => (
      <button
        key={question}
        type="button"
        onClick={() => onAsk(question)}
        style={{ animationDelay: `${150 + index * 90}ms` }}
        className={`group inline-flex items-center gap-1 rounded-full border border-indigo-200 bg-indigo-50/60 px-3 py-1.5 text-left text-[11px] font-medium text-indigo-900 transition hover:border-indigo-400 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 motion-safe:hover:-translate-y-0.5 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 theme-green:border-green-200 theme-green:bg-green-50 theme-green:text-green-900 theme-green:dark:border-slate-700 theme-green:dark:bg-slate-800 theme-green:dark:text-slate-100 ${RISE}`}
      >
        {question}
        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-50 transition-transform duration-200 group-hover:opacity-100 motion-safe:group-hover:translate-x-0.5" />
      </button>
    ))}
  </div>
);
const BUBBLE = "whitespace-pre-line break-words px-3.5 py-2 text-xs leading-relaxed rounded-2xl";

const BotRow: React.FC<{ children: React.ReactNode; last?: boolean }> = ({ children, last }) => (
  <div data-last={last ? "" : undefined} className={`flex min-w-0 max-w-[88%] flex-col items-start gap-1 ${RISE}`}>
    {children}
  </div>
);

const BOT_BUBBLE = `${BUBBLE} origin-bottom-left motion-safe:animate-brain-pop rounded-bl-md bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100`;

interface Props {
  messages: BrainMessage[];
  busy: boolean;
  note: string;
  reader: ReturnType<typeof useReadAloud>;
  onAsk: (question: string) => void;
  onClose: () => void;
}

export const BrainConversation: React.FC<Props> = ({ messages, busy, note, reader, onAsk, onClose }) => {
  const log = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const last = messages[messages.length - 1];
  const asked = messages.filter((m) => m.role === "user").map((m) => m.text);
  // Offered under a finished reply, not under a notice or one still arriving.
  const answered = !busy && last?.role === "model" && !last.failed;

  // Show the start of a new reply, and the end of everything else.
  useEffect(() => {
    const box = log.current;
    if (!box) return;
    const last = box.querySelector<HTMLElement>("[data-last]");
    const reply = !busy && messages[messages.length - 1]?.role === "model" && last;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    box.scrollTo({ top: reply ? reply.offsetTop - 12 : box.scrollHeight, behavior: smooth ? "smooth" : "auto" });
  }, [messages, busy]);

  return (
    <div
      ref={log}
      aria-live="polite"
      // Read out once the reply is complete, not on every piece of it.
      aria-busy={busy}
      className="relative min-h-0 flex-1 space-y-2.5 overflow-y-auto overscroll-contain px-3.5 py-4"
    >
      {note && (
        <p role="status" className="mx-auto w-fit rounded-full bg-slate-200/70 px-3 py-1 text-center text-[11px] text-slate-700 dark:bg-slate-800 dark:text-slate-300">
          {note}
        </p>
      )}
      <BotRow>
        <div className={BOT_BUBBLE}>
          Hi, I'm Brain, an AI assistant for Elan. You can ask me more about Elan.
        </div>
      </BotRow>

      {messages.length === 0 && <Suggestions questions={openingSuggestions(pathname)} onAsk={onAsk} />}

      {messages.map((message, index) =>
        message.role === "user" ? (
          <div key={index} className={`flex justify-end ${RISE}`}>
            <div className={`${BUBBLE} max-w-[85%] origin-bottom-right rounded-br-md motion-safe:animate-brain-pop bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-indigo-500/20 theme-green:from-green-700 theme-green:to-emerald-700`}>
              {message.text}
            </div>
          </div>
        ) : (
          <BotRow key={index} last={index === messages.length - 1}>
            <div className={BOT_BUBBLE}>{withLinks(message.text)}</div>
            {!(busy && index === messages.length - 1) && !message.failed && (
              <BrainProjectCards reply={message.text} onOpen={onClose} />
            )}
            {reader.supported && !(busy && index === messages.length - 1) && (
              <button
                type="button"
                onClick={() => reader.toggle(index, message.text)}
                className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] text-slate-500 transition-colors hover:bg-slate-200/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:text-slate-400 dark:hover:bg-slate-800"
                aria-label={reader.speaking === index ? "Stop reading" : "Read aloud"}
              >
                {reader.speaking === index ? <Square className="h-3 w-3" /> : <Volume2 className="h-3.5 w-3.5" />}
                {reader.speaking === index ? "Stop" : "Listen"}
              </button>
            )}
          </BotRow>
        ),
      )}

      {answered && (
        <div className="space-y-1.5">
          <BrainActions />
          <Suggestions questions={followUps(asked[asked.length - 1] ?? "", last.text, asked)} onAsk={onAsk} />
        </div>
      )}

      {busy && last?.role === "user" && (
        <BotRow>
          <div className={`${BOT_BUBBLE} flex items-center gap-1 py-3.5`} role="status" aria-label="Brain is typing">
            {[0, 0.15, 0.3].map((delay) => (
              <span
                key={delay}
                className="block h-1.5 w-1.5 rounded-full bg-slate-400 motion-safe:animate-bounce"
                style={{ animationDelay: `${delay}s` }}
              />
            ))}
          </div>
        </BotRow>
      )}
    </div>
  );
};
