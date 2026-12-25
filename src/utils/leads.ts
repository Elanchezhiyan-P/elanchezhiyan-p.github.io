import emailjs from "emailjs-com";
import { getAttribution, type Attribution } from "@/utils/attribution";

export interface LeadPayload {
  name: string;
  email: string;
  inquiryType: string;
  subject: string;
  message: string;
  turnstileToken: string;
  offer?: string;
}

const OUTBOX_KEY = "lead_outbox";

/** Public Turnstile site key; the variable lets local tests use Cloudflare's test key. */
export const TURNSTILE_SITE_KEY: string =
  import.meta.env.VITE_TURNSTILE_SITE_KEY || "0x4AAAAAACewOzRpVzmZoHfo";

const EMAILJS = {
  serviceID: "elan_contact_us",
  templateID: "template_contactus",
  userID: "vg0hRqmxIAQA94rHt",
};

const store = async (lead: LeadPayload) => {
  const res = await fetch("/api/lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...lead, attribution: getAttribution() }),
    keepalive: true,
  });
  if (!res.ok) throw new Error(`lead store failed: ${res.status}`);
  return res;
};

const describeSource = (a: Attribution | null) =>
  a
    ? [a.source, a.medium, a.campaign, a.clickId && "click-id", a.landingPath]
        .filter(Boolean)
        .join(" / ")
    : "unknown";

const notify = (lead: LeadPayload) =>
  emailjs.send(
    EMAILJS.serviceID,
    EMAILJS.templateID,
    {
      name: lead.name,
      email: lead.email,
      inquiry_type: lead.inquiryType,
      subject: `[${lead.inquiryType}] ${lead.subject}`,
      message: lead.message,
      source: describeSource(getAttribution()),
      offer: lead.offer ?? "",
      turnstileToken: lead.turnstileToken,
    },
    EMAILJS.userID,
  );

/**
 * Saves a lead to the Google Sheet without emailing anyone. Throws unless the
 * intake Worker confirms the row was written.
 */
export const saveLead = async (lead: LeadPayload) => {
  const { saved } = (await (await store(lead)).json()) as { saved?: boolean };
  if (!saved) throw new Error("lead was not saved");
};

const readOutbox = (): Omit<LeadPayload, "turnstileToken">[] => {
  try {
    return JSON.parse(localStorage.getItem(OUTBOX_KEY) ?? "[]");
  } catch {
    return [];
  }
};

const queueLocally = (lead: LeadPayload) => {
  try {
    // The Turnstile token is single-use, so it is not worth keeping.
    const { turnstileToken: _t, ...rest } = lead;
    localStorage.setItem(
      OUTBOX_KEY,
      JSON.stringify([...readOutbox(), rest].slice(-5)),
    );
  } catch {
    /* storage unavailable */
  }
};

/**
 * Persists the lead server-side AND emails a notification. The submission
 * counts as sent if either succeeds, so a lead is no longer lost when
 * EmailJS fails. If both fail it throws, and a copy is kept in
 * localStorage so the visitor's text is not silently discarded.
 *
 * `emailed` says whether the notification itself went out. The intake
 * Worker answers ok even with no storage configured, so only that is proof
 * the lead can be read.
 */
export const submitLead = async (lead: LeadPayload): Promise<{ emailed: boolean }> => {
  const [stored, emailed] = await Promise.allSettled([
    store(lead),
    notify(lead),
  ]);
  if (stored.status === "rejected" && emailed.status === "rejected") {
    queueLocally(lead);
    throw new Error("Lead could not be sent");
  }
  return { emailed: emailed.status === "fulfilled" };
};
