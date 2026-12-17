import { handleLead } from "../functions/api/lead";

type LeadEnv = Parameters<typeof handleLead>[0]["env"];

export default {
  async fetch(request: Request, env: LeadEnv): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/lead" && request.method === "POST") {
      return handleLead({ request, env });
    }
    return new Response("Not found", { status: 404 });
  },
};
