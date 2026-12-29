/** The conversation with Brain. It lasts while the page stays open. */
import { useRef, useState } from "react";
import type { TurnstileInstance } from "@marsidev/react-turnstile";

export interface BrainMessage {
  role: "user" | "model";
  text: string;
  /** A notice from the site rather than a reply; it is not sent back. */
  failed?: boolean;
}

const CONTACT = "https://codebyelan.in/contact/";

const notices: Record<number, string> = {
  401: `I couldn't run the spam check. Please refresh the page, or reach Elan here: ${CONTACT}`,
  429: "I'm getting a lot of questions right now. Please try again in a minute.",
  451: `Chat isn't available in your region yet. You can reach Elan here: ${CONTACT}`,
};
const offline = `I can't answer right now. You can reach Elan here: ${CONTACT}`;

/** Remembers for this tab that the details step is done; holds no details. */
const INTAKE_KEY = "brain_intake";

const intakeDone = () => {
  try {
    return sessionStorage.getItem(INTAKE_KEY) === "done";
  } catch {
    return false;
  }
};

/** A random id, kept for the tab, linking saved messages to the intake. */
let memoryId = "";
export const getChatId = (): string => {
  if (memoryId) return memoryId;
  try {
    memoryId = sessionStorage.getItem("brain_chat_id") ?? "";
    if (!memoryId) sessionStorage.setItem("brain_chat_id", (memoryId = crypto.randomUUID()));
  } catch {
    memoryId = memoryId || String(Date.now());
  }
  return memoryId;
};

export interface Intake {
  done: boolean;
  /** Shown above the chat: whether the details were sent. */
  note: string;
}

export const useBrainChat = () => {
  const [intake, setIntake] = useState<Intake>(() => ({ done: intakeDone(), note: "" }));
  const finishIntake = (note: string) => {
    try {
      sessionStorage.setItem(INTAKE_KEY, "done");
    } catch {
      /* storage unavailable */
    }
    setIntake({ done: true, note });
  };
  const [messages, setMessages] = useState<BrainMessage[]>([]);
  const [busy, setBusy] = useState(false);
  /** The spam check widget in the chat window, and the pass it has earned. */
  const checker = useRef<TurnstileInstance>();
  const pass = useRef("");

  const send = async (question: string) => {
    const text = question.trim().slice(0, 500);
    if (!text || busy) return;
    const history: BrainMessage[] = [...messages, { role: "user", text }];
    setMessages(history);
    setBusy(true);
    let answer: BrainMessage = { role: "model", text: offline, failed: true };
    try {
      const post = (token?: string) =>
        fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chatId: getChatId(),
            pass: pass.current || undefined,
            token,
            stream: true,
            // Only the recent ones: the Worker refuses a large request.
            messages: history
              .filter((m) => !m.failed)
              .slice(-8)
              .map(({ role, text }) => ({ role, text: text.slice(0, 1500) })),
          }),
          signal: AbortSignal.timeout(25_000),
        });
      let response = await post();
      // No pass yet, or it ran out: take a token from the widget and ask again.
      if (response.status === 401) {
        const token = await checker.current?.getResponsePromise(15_000).catch(() => undefined);
        if (token) {
          response = await post(token);
          // A token works once; get the next one ready.
          checker.current?.reset();
        }
      }
      const streamed = response.ok && response.headers.get("Content-Type")?.startsWith("text/plain");
      if (streamed && response.body) {
        pass.current = response.headers.get("X-Brain-Pass") ?? pass.current;
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let reply = "";
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          reply += decoder.decode(value, { stream: true });
          if (!reply.trim()) continue;
          // Kept as the answer, so what arrived stays if the connection drops.
          answer = { role: "model", text: reply };
          setMessages([...history, answer]);
        }
      } else {
        const data = await response.json().catch(() => null);
        if (typeof data?.pass === "string") pass.current = data.pass;
        if (response.ok && typeof data?.reply === "string") answer = { role: "model", text: data.reply };
        else answer.text = notices[response.status] ?? offline;
      }
    } catch {
      // Offline or timed out: the notice above stands.
    }
    setMessages([...history, answer]);
    setBusy(false);
  };

  return { messages, busy, send, intake, finishIntake, checker };
};
