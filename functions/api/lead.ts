/**
 * POST /api/lead handler. The site is served from GitHub Pages, so this runs
 * as a Cloudflare Worker routed at codebyelan.in/api/lead (see worker/).
 * Optionally stores each submission in a KV namespace, copies it to a Google
 * Sheet and sends a Telegram alert, so a lead exists even if the email
 * notification fails.
 *
 * Setup (see worker/wrangler.toml):
 *   - Optional KV namespace binding: LEADS
 *   - Secret (optional but recommended): TURNSTILE_SECRET
 *   - Optional Google Sheet copy: SHEETS_WEBHOOK_URL and SHEETS_SECRET
 *     (see scripts/google-sheet-lead-script.gs)
 *   - Optional Telegram alert: TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID
 */
interface Env {
  LEADS?: KVNamespace;
  TURNSTILE_SECRET?: string;
  SHEETS_WEBHOOK_URL?: string;
  SHEETS_SECRET?: string;
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_CHAT_ID?: string;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });

const clip = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

const ATTRIBUTION_FIELDS = [
  "source",
  "medium",
  "campaign",
  "term",
  "content",
  "clickId",
  "referrer",
  "landingPath",
  "capturedAt",
] as const;

const cleanAttribution = (raw: unknown) => {
  if (!raw || typeof raw !== "object") return null;
  const src = raw as Record<string, unknown>;
  return Object.fromEntries(
    ATTRIBUTION_FIELDS.map((k) => [k, clip(src[k], 300)]),
  );
};

export const handleLead = async ({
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
    offer: clip(body.offer, 100),
    attribution: cleanAttribution(body.attribution),
  };
  // Chat visitors may leave the email out; they always give a phone number.
  const emailOk = lead.email
    ? /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(lead.email)
    : lead.inquiryType === "Chat visitor";
  if (!lead.name || !emailOk || !lead.message) {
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
  await env.LEADS?.put(
    `lead:${id}`,
    JSON.stringify({ ...lead, receivedAt: new Date().toISOString() }),
  );

  // Best-effort extras. The lead is already stored above, so a failure in
  // either must never fail the request.
  const a = lead.attribution;
  const alert = [
    "New website lead",
    `Name: ${lead.name}`,
    `Email: ${lead.email}`,
    lead.offer ? `Service: ${lead.offer}` : null,
    lead.inquiryType ? `Type: ${lead.inquiryType}` : null,
    lead.subject ? `Subject: ${lead.subject}` : null,
    a?.source
      ? `Source: ${[a.source, a.medium, a.campaign].filter(Boolean).join(" / ")}`
      : null,
    "",
    lead.message.slice(0, 600),
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

  const extras: Promise<unknown>[] = [];
  /** Whether the row reached the Google Sheet; the chat form relies on this, as it sends no email. */
  let saved = false;

  if (env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID) {
    extras.push(
      fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text: alert }),
        signal: AbortSignal.timeout(5000),
      }).catch(() => undefined),
    );
  }

  if (env.SHEETS_WEBHOOK_URL) {
    extras.push(
      fetch(env.SHEETS_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          secret: env.SHEETS_SECRET ?? "",
          id,
          receivedAt: new Date().toISOString(),
          ...lead,
        }),
        signal: AbortSignal.timeout(10_000),
      })
        .then(async (res) => {
          saved = ((await res.json()) as { ok?: boolean }).ok === true;
        })
        .catch(() => undefined),
    );
  }

  await Promise.all(extras);

  return json({ ok: true, id, saved });
};
