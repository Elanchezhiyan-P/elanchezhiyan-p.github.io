/**
 * The step before chatting: name, phone and an optional email, sent to Elan through the
 * same private flow as the contact form. Nothing here reaches the AI. As on a
 * sign-in screen, each label rises onto the border of its box when in use.
 */
import React, { useRef, useState } from "react";
import { Mail, Phone, User } from "lucide-react";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { submitLead, TURNSTILE_SITE_KEY } from "@/utils/leads";
import { getChatId } from "@/hooks/useBrainChat";

const FIELDS = [
  { name: "name", label: "Name", icon: User, type: "text", autoComplete: "name", maxLength: 100 },
  { name: "phone", label: "Phone number", icon: Phone, type: "tel", autoComplete: "tel", maxLength: 25 },
  { name: "email", label: "Email (optional)", icon: Mail, type: "email", autoComplete: "email", maxLength: 200 },
] as const;

type Field = (typeof FIELDS)[number]["name"];

const problems: Record<Field, (value: string) => string> = {
  name: (v) => (v.length >= 2 ? "" : "Enter your name."),
  phone: (v) => {
    const digits = v.replace(/\D/g, "").length;
    return /^\+?[\d\s()-]+$/.test(v) && digits >= 7 && digits <= 15 ? "" : "Enter a valid phone number.";
  },
  email: (v) => (!v || /^[^@\s,;]+@[^@\s,;]+\.[^@\s,;]+$/.test(v) ? "" : "Enter a valid email address."),
};

const BUTTON =
  "relative h-10 w-full overflow-hidden rounded-xl text-xs font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:opacity-50";

export const BrainIntake: React.FC<{ onDone: (note: string) => void }> = ({ onDone }) => {
  const [values, setValues] = useState({ name: "", phone: "", email: "" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [token, setToken] = useState("");
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState("");
  const turnstile = useRef<TurnstileInstance>();
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = Object.fromEntries(
      FIELDS.map(({ name }) => [name, problems[name](values[name].trim())]).filter(([, problem]) => problem),
    ) as Partial<Record<Field, string>>;
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      event.currentTarget.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
      return;
    }
    if (!token || sending) return;

    setSending(true);
    setFailure("");
    const name = values.name.trim();
    try {
      const { emailed } = await submitLead(
        {
          name,
          email: values.email.trim(),
          inquiryType: "Chat visitor",
          subject: "Started a chat with Brain",
          message: `Phone: ${values.phone.trim()}\nStarted a chat with Brain on the website.\nChat ID: ${getChatId()}`,
          turnstileToken: token,
        },
        { keepCopy: false },
      );
      if (emailed) return onDone(`Thanks, ${name}. Your details were sent to Elan.`);
      setFailure("We couldn't confirm that your details reached Elan.");
    } catch {
      setFailure("Your details were not sent.");
    }
    setSending(false);
    // A token works once.
    setToken("");
    turnstile.current?.reset();
  };

  return (
    <form noValidate onSubmit={submit} className="flex min-h-0 flex-auto flex-col gap-3 overflow-y-auto px-4 pb-4 pt-3.5">
      <div className="motion-safe:animate-brain-rise">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Hi, I'm Brain</h2>
        <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">An AI assistant for Elan. Share your details first, then ask me more about Elan.</p>
      </div>
      {FIELDS.map(({ name, label, icon: Icon, ...input }, index) => (
        <div key={name} className="motion-safe:animate-brain-rise" style={{ animationDelay: `${100 + index * 80}ms` }}>
          <div className="relative">
            <input
              {...input}
              id={`brain-${name}`}
              name={name}
              // A blank placeholder lets CSS tell an empty box from a filled one.
              placeholder=" "
              required={name !== "email"}
              value={values[name]}
              onChange={(event) => setValues({ ...values, [name]: event.target.value })}
              aria-invalid={!!errors[name]}
              aria-describedby={errors[name] ? `brain-${name}-error` : undefined}
              className="peer block h-10 w-full rounded-xl border border-slate-300 bg-white pl-9 pr-3 text-xs text-gray-900 transition focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/15 aria-[invalid=true]:border-red-500 dark:border-slate-700 dark:bg-slate-900 dark:text-gray-100"
            />
            <Icon aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400 transition peer-focus:scale-125 peer-focus:text-indigo-600 dark:peer-focus:text-indigo-300" />
            <label
              htmlFor={`brain-${name}`}
              className="pointer-events-none absolute left-2.5 top-0 -translate-y-1/2 rounded bg-white px-1 text-[10px] font-semibold text-slate-600 transition-all duration-200 ease-out peer-placeholder-shown:left-8 peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-xs peer-placeholder-shown:font-normal peer-placeholder-shown:text-slate-500 peer-focus:left-2.5 peer-focus:top-0 peer-focus:text-[10px] peer-focus:font-semibold peer-focus:text-indigo-600 motion-reduce:transition-none dark:bg-slate-900 dark:text-slate-300 dark:peer-focus:text-indigo-300"
            >
              {label}
            </label>
          </div>
          {errors[name] && (
            <span id={`brain-${name}-error`} className="mt-1 block pl-3 text-[11px] text-red-700 dark:text-red-400">
              {errors[name]}
            </span>
          )}
        </div>
      ))}
      <Turnstile
        ref={turnstile}
        siteKey={TURNSTILE_SITE_KEY}
        options={{ appearance: "interaction-only", size: "flexible" }}
        onSuccess={setToken}
        onExpire={() => setToken("")}
        onError={() => {
          setToken("");
          setFailure("The spam check didn't load, so your details can't be sent right now.");
        }}
      />
      {failure && (
        <p role="alert" className="text-[11px] text-red-700 dark:text-red-400">
          {failure}
        </p>
      )}
      <button
        type="submit"
        disabled={!token || sending}
        className={`${BUTTON} shrink-0 bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-indigo-500/30 transition-transform motion-safe:enabled:hover:-translate-y-0.5 theme-green:from-green-700 theme-green:to-emerald-700`}
      >
        {token && !sending && (
          <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-white/25 motion-safe:animate-brain-shine motion-reduce:hidden" />
        )}
        {sending ? "Sending..." : token ? "Start chat" : "Checking you're human..."}
      </button>
    </form>
  );
};
