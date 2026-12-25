/** The input bar: one rounded field holding the text box, voice controls and send. */
import React, { useEffect, useRef, useState } from "react";
import { Mic, SendHorizontal } from "lucide-react";
import { useVoiceInput } from "@/hooks/useSpeech";

const BUTTON =
  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 motion-safe:active:scale-95 disabled:opacity-40";
const QUIET = "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800";

interface Props {
  isMobile: boolean;
  busy: boolean;
  onSend: (text: string) => void;
  /** Called before the mic opens, to stop anything being read aloud. */
  onListen: () => void;
}

export const BrainComposer: React.FC<Props> = ({ isMobile, busy, onSend, onListen }) => {
  const [draft, setDraft] = useState("");
  const voice = useVoiceInput(onSend);
  const input = useRef<HTMLInputElement>(null);

  // Focus on desktop only: on a phone it would open the keyboard over the chat.
  useEffect(() => {
    if (!isMobile) input.current?.focus();
  }, [isMobile]);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (busy || !draft.trim()) return;
    onSend(draft);
    setDraft("");
  };

  return (
    <div className="px-3 pt-2">
      {(voice.listening || voice.error) && (
        <p className="mb-2 px-2 text-xs text-slate-600 motion-safe:animate-brain-rise dark:text-slate-400" role="status">
          {voice.listening ? "Listening..." : voice.error}
        </p>
      )}
      <form
        onSubmit={submit}
        className="flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 p-1 pl-4 shadow-lg shadow-slate-900/5 transition-shadow duration-200 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/15 dark:border-slate-700 dark:bg-slate-950 theme-green:focus-within:border-green-600 theme-green:focus-within:ring-green-500/15"
      >
        <input
          ref={input}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          maxLength={500}
          aria-label="Your question"
          placeholder="Ask Brain"
          className="h-9 min-w-0 flex-1 bg-transparent text-xs text-slate-900 placeholder:text-xs placeholder:text-slate-500 focus:outline-none dark:text-slate-100"
        />
        {voice.supported && (
          <button
            type="button"
            onClick={() => {
              onListen();
              if (voice.listening) voice.stop();
              else voice.start();
            }}
            disabled={busy}
            aria-pressed={voice.listening}
            aria-label={voice.listening ? "Stop listening" : "Ask by voice"}
            className={`${BUTTON} ${voice.listening ? "bg-red-600 text-white motion-safe:animate-pulse" : QUIET}`}
          >
            <Mic className="h-[18px] w-[18px]" />
          </button>
        )}
        <button
          type="submit"
          disabled={busy || !draft.trim()}
          aria-label="Send"
          className={`${BUTTON} bg-gradient-to-br from-blue-600 to-indigo-600 text-white hover:shadow-lg hover:shadow-indigo-500/40 motion-safe:enabled:hover:-rotate-12 theme-green:from-green-700 theme-green:to-emerald-700`}
        >
          <SendHorizontal className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
};
