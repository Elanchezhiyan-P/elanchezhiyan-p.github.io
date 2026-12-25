/**
 * Voice for the chat, using only what the browser has built in: speech
 * recognition for the mic (not in every browser) and speech synthesis to read
 * a reply aloud when asked.
 */
import { useCallback, useEffect, useRef, useState } from "react";

interface Recognition {
  lang: string;
  interimResults: boolean;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  abort(): void;
}

const recognitionClass = (): (new () => Recognition) | undefined => {
  if (typeof window === "undefined") return undefined;
  const w = window as unknown as Record<string, unknown>;
  return (w.SpeechRecognition ?? w.webkitSpeechRecognition) as (new () => Recognition) | undefined;
};

export const useVoiceInput = (onText: (text: string) => void) => {
  const [listening, setListening] = useState(false);
  const [error, setError] = useState("");
  const current = useRef<Recognition | null>(null);

  const stop = useCallback(() => {
    current.current?.abort();
    current.current = null;
    setListening(false);
  }, []);

  useEffect(() => stop, [stop]);

  const start = () => {
    const Recognizer = recognitionClass();
    if (!Recognizer) return;
    stop();
    const recognition = new Recognizer();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      const text = event.results[0]?.[0]?.transcript.trim();
      if (text) onText(text);
    };
    recognition.onerror = (event) => {
      if (event.error === "aborted") return;
      setError(
        event.error === "not-allowed" || event.error === "service-not-allowed"
          ? "Microphone access is blocked. You can type instead."
          : "I didn't catch that. Try again or type it.",
      );
    };
    recognition.onend = () => setListening(false);
    current.current = recognition;
    setError("");
    setListening(true);
    recognition.start();
  };

  return { supported: !!recognitionClass(), listening, error, start, stop };
};

const canSpeak = () => typeof window !== "undefined" && "speechSynthesis" in window;

export const useReadAloud = () => {
  /** Index of the message being read, if any. */
  const [speaking, setSpeaking] = useState<number | null>(null);

  const stop = useCallback(() => {
    if (canSpeak()) window.speechSynthesis.cancel();
    setSpeaking(null);
  }, []);

  useEffect(() => stop, [stop]);

  const toggle = (index: number, text: string) => {
    const wasSpeaking = speaking === index;
    stop();
    if (wasSpeaking || !canSpeak()) return;
    // Links are for reading, not for hearing.
    const utterance = new SpeechSynthesisUtterance(text.replace(/https?:\/\/\S+/g, "the link shown"));
    utterance.lang = /[\u0B80-\u0BFF]/.test(text) ? "ta-IN" : "en-IN";
    const done = () => setSpeaking((value) => (value === index ? null : value));
    utterance.onend = done;
    utterance.onerror = done;
    setSpeaking(index);
    window.speechSynthesis.speak(utterance);
  };

  return { supported: canSpeak(), speaking, toggle, stop };
};
