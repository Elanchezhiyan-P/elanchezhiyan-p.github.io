/**
 * Cloudflare Pages Function: POST /api/lead
 * Stores each contact-form submission in a KV namespace so a lead exists
 * even if the email notification fails.
 *
 * Setup (Cloudflare dashboard → Pages project → Settings → Functions):
 *   - KV namespace binding:  LEADS
 *   - Secret (optional but recommended): TURNSTILE_SECRET
 */
interface Env {
  LEADS: KVNamespace;
  TURNSTILE_SECRET?: string;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });

const clip = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export const onRequestPost = async ({
  request,
  env,
}: {
  request: Request;
  env: Env;
}) => {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }

  const lead = {
    name: clip(body.name, 200),
    email: clip(body.email, 320),
    inquiryType: clip(body.inquiryType, 100),
    subject: clip(body.subject, 300),
    message: clip(body.message, 5000),
  };
  if (!lead.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(lead.email) || !lead.message) {
    return json({ error: "Missing or invalid fields" }, 400);
  }

  if (env.TURNSTILE_SECRET) {
    const form = new FormData();
    form.append("secret", env.TURNSTILE_SECRET);
    form.append("response", clip(body.turnstileToken, 4096));
    const ip = request.headers.get("CF-Connecting-IP");
    if (ip) form.append("remoteip", ip);
    const verify = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      { method: "POST", body: form },
    );
    const result = (await verify.json()) as { success?: boolean };
    if (!result.success) return json({ error: "Verification failed" }, 403);
  }

  const id = `${Date.now()}-${crypto.randomUUID()}`;
  await env.LEADS.put(
    `lead:${id}`,
    JSON.stringify({ ...lead, receivedAt: new Date().toISOString() }),
  );
  return json({ ok: true, id });
};
