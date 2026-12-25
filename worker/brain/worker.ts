import knowledge from "./knowledge.txt";
import { handleChat, type ChatEnv } from "./chat";

export default {
  async fetch(request: Request, env: ChatEnv, ctx: { waitUntil(task: Promise<unknown>): void }): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/chat" && request.method === "POST") {
      return handleChat(request, env, knowledge, (task) => ctx.waitUntil(task));
    }
    return new Response("Not found", { status: 404 });
  },
};
