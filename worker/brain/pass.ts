/**
 * The spam check for chat. A Turnstile token works only once, so passing it
 * earns a signed pass that covers the visitor's next messages. The pass is tied
 * to their IP address, so it is no use to anyone else.
 */
const PASS_MS = 30 * 60 * 1000;

const encoder = new TextEncoder();

const signingKey = (secret: string) =>
  crypto.subtle.importKey("raw", encoder.encode(`brain-chat:${secret}`), { name: "HMAC", hash: "SHA-256" }, false, [
    "sign",
    "verify",
  ]);

const signed = (expires: string, ip: string) => encoder.encode(`${expires}|${ip}`);

export const issuePass = async (secret: string, ip: string, now = Date.now()) => {
  const expires = String(now + PASS_MS);
  const signature = await crypto.subtle.sign("HMAC", await signingKey(secret), signed(expires, ip));
  return `${expires}.${Array.from(new Uint8Array(signature), (b) => b.toString(16).padStart(2, "0")).join("")}`;
};

export const passIsValid = async (secret: string, pass: string, ip: string, now = Date.now()) => {
  const [, expires, hex] = /^(\d{1,15})\.([0-9a-f]{64})$/.exec(pass) ?? [];
  if (!expires || Number(expires) < now) return false;
  const signature = Uint8Array.from(hex.match(/../g) ?? [], (byte) => parseInt(byte, 16));
  return crypto.subtle.verify("HMAC", await signingKey(secret), signature, signed(expires, ip));
};

/** Asks Cloudflare whether the token is genuine. Any failure counts as not passed. */
export const turnstilePassed = async (secret: string, token: string, ip: string) => {
  if (!token) return false;
  const form = new URLSearchParams({ secret, response: token });
  if (ip) form.set("remoteip", ip);
  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: form,
      signal: AbortSignal.timeout(8000),
    });
    return ((await response.json()) as { success?: boolean }).success === true;
  } catch {
    return false;
  }
};
