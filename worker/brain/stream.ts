/** Turns Gemini's server-sent events into the reply's plain text, piece by piece. */

interface Chunk {
  candidates?: { content?: { parts?: { text?: string; thought?: boolean }[] } }[];
}

export const replyText = (data: Chunk) =>
  (data.candidates?.[0]?.content?.parts ?? [])
    .filter((part) => !part.thought)
    .map((part) => part.text ?? "")
    .join("");

export const textStream = (
  upstream: ReadableStream<Uint8Array>,
  /** Sent instead when Google returns no text at all. */
  fallback: string,
  /** Given the whole reply once it has ended, or what arrived if the visitor left. */
  onEnd: (reply: string) => void,
) => {
  const reader = upstream.getReader();
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = "";
  let reply = "";

  const textIn = (line: string) => {
    if (!line.startsWith("data:")) return "";
    try {
      return replyText(JSON.parse(line.slice(5)) as Chunk);
    } catch {
      return "";
    }
  };

  return new ReadableStream<Uint8Array>({
    async pull(controller) {
      for (;;) {
        let done = false;
        try {
          const read = await reader.read();
          done = read.done;
          buffer += done ? decoder.decode() + "\n" : decoder.decode(read.value, { stream: true });
        } catch (error) {
          console.error("Gemini stream failed", error instanceof Error ? error.name : error);
          onEnd(reply);
          controller.error(error);
          return;
        }
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        const text = lines.map((line) => textIn(line.trim())).join("");
        if (text) {
          reply += text;
          controller.enqueue(encoder.encode(text));
        }
        if (done) {
          if (!reply.trim()) controller.enqueue(encoder.encode((reply = fallback)));
          onEnd(reply.trim());
          controller.close();
          return;
        }
        if (text) return;
      }
    },
    cancel() {
      onEnd(reply.trim());
      return reader.cancel();
    },
  });
};
