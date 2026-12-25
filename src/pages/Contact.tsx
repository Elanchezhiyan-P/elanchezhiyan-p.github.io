import React, { useState, useCallback, useEffect, useRef, lazy, Suspense } from "react";
import { motion, useReducedMotion } from "@/lib/motion";
import { hasPrerenderedContent } from "@/utils/prerendered";
import { onFirstInteractionOrDelay } from "@/utils/idle";
import {
  ArrowUpRight,
  Briefcase,
  Handshake,
  Laptop,
  Linkedin,
  Lightbulb,
  Mail,
  MessageCircle,
  Phone,
  Plus,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Helmet } from "react-helmet-async";
import { submitLead, TURNSTILE_SITE_KEY } from "@/utils/leads";
import { offers } from "@/data/offers";
import { useSearchParams } from "react-router-dom";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { trackContactFormSubmit, trackBookCall } from "@/utils/analytics";
import { getAttribution } from "@/utils/attribution";
import { EXPERTISE_DOMAINS } from "@/data/technicalExpertise";
import { fadeUp, stagger } from "@/components/homeMotion";
import AvatarImage from "@/assets/elan-avatar-lit-320.webp";

const LocationMap = lazy(() => import("@/components/LocationMap"));

const FIELD =
  "w-full border-0 border-b-2 border-slate-300 bg-transparent px-0 py-2 text-base text-slate-900 transition-colors placeholder:text-slate-500 focus:border-blue-700 focus:outline-none focus:ring-0 dark:border-slate-600 dark:text-white dark:placeholder:text-slate-400 dark:focus:border-blue-400 theme-green:focus:border-green-700 theme-green:dark:focus:border-green-400";
const FIELD_LABEL = "block text-sm font-semibold text-slate-700 dark:text-slate-200";
const LINK_HOVER =
  "transition-colors hover:text-blue-700 dark:hover:text-blue-300 theme-green:hover:text-green-700 theme-green:dark:hover:text-green-300";
const FOCUS_RING =
  "rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 theme-green:focus-visible:ring-green-500";

const INQUIRY_TYPES = [
  { value: "Job Opportunity", icon: Briefcase },
  { value: "Freelance Project", icon: Laptop },
  { value: "Collaboration", icon: Handshake },
  { value: "Consultation", icon: Lightbulb },
  { value: "Other", icon: MessageCircle },
];
const ACCENT_ICON =
  "shrink-0 text-blue-700 dark:text-blue-300 theme-green:text-green-700 theme-green:dark:text-green-300";

/** Current time in Coimbatore. Set after mount so the pre-rendered HTML never holds a stale time. */
const useLocalTime = () => {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const update = () =>
      setTime(
        new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "numeric",
          minute: "2-digit",
        }).format(new Date()),
      );
    update();
    const timer = setInterval(update, 30_000);
    return () => clearInterval(timer);
  }, []);
  return time;
};

/** Postage stamp with the avatar, cancelled by a Coimbatore postmark. */
const Stamp: React.FC<{ animate: boolean }> = ({ animate }) => (
  <div className="relative h-32 w-32 shrink-0 sm:h-40 sm:w-44" aria-hidden="true">
    <div className="absolute right-0 top-0 h-40 w-44 origin-top-right scale-75 sm:scale-100">
      <div className="absolute right-0 top-0 rotate-2 drop-shadow-md">
        <div className="stamp-edge bg-slate-200 p-2.5 dark:bg-white">
          <div className="relative h-[8.25rem] w-24 overflow-hidden bg-gradient-to-b from-blue-600 to-indigo-900 theme-green:from-green-600 theme-green:to-emerald-900">
            <img
              src={AvatarImage}
              alt=""
              width={320}
              height={460}
              className="absolute left-1/2 top-3 w-[8.5rem] max-w-none -translate-x-1/2"
            />
            <span className="absolute inset-x-0 bottom-0 bg-indigo-950/80 py-1 text-center font-mono text-[9px] font-semibold text-white theme-green:bg-emerald-950/80">
              codebyelan.in
            </span>
          </div>
        </div>
      </div>
      <motion.svg
        viewBox="0 0 120 120"
        className="absolute -left-3 top-10 h-28 w-28 text-slate-700 dark:text-slate-200"
        initial={animate ? { opacity: 0, scale: 1.6, rotate: -24 } : false}
        animate={{ opacity: 0.85, scale: 1, rotate: -14 }}
        transition={{ delay: 0.7, duration: 0.25, ease: "easeIn" }}
      >
        <defs>
          <path id="postmark-top" d="M 19 60 A 41 41 0 0 1 101 60" />
          <path id="postmark-bottom" d="M 12 60 A 48 48 0 0 0 108 60" />
        </defs>
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="60" cy="60" r="57" />
          <circle cx="60" cy="60" r="34" />
        </g>
        <g fill="currentColor" className="font-mono" fontSize="10.5" fontWeight="600" textAnchor="middle">
          <text letterSpacing="1.5">
            <textPath href="#postmark-top" startOffset="50%">COIMBATORE</textPath>
          </text>
          <text letterSpacing="1.5">
            <textPath href="#postmark-bottom" startOffset="50%">TAMIL NADU</textPath>
          </text>
          <text x="60" y="57">11.0 N</text>
          <text x="60" y="71">77.0 E</text>
        </g>
      </motion.svg>
    </div>
  </div>
);

/**
 * The subject suggestions reuse the same 6 capability domains defined for
 * the Technical Expertise section (single source of truth) — Data &
 * Persistence is left out here since it reads more as a skill than
 * something someone would reach out about.
 */
const HELP_DOMAIN_IDS = [
  "cloud-azure",
  "dotnet-backend",
  "api-integration",
  "architecture-practices",
  "devops-reliability",
];
const helpDomains = HELP_DOMAIN_IDS.map((id) =>
  EXPERTISE_DOMAINS.find((d) => d.id === id)
).filter((d): d is (typeof EXPERTISE_DOMAINS)[number] => !!d);

/**
 * FAQ — every answer here is either directly supported elsewhere in the
 * portfolio (tech stack, freelance/client project history) or deliberately
 * reworded to drop unverifiable specifics (no invented timelines, pricing,
 * or "packages") that the original copy claimed without any backing data.
 */
const FAQS = [
  {
    question: "What technologies do you specialize in?",
    answer:
      "Azure, .NET Core, and cloud architecture — backend systems, APIs, and integrations, with React on the frontend where needed.",
  },
  {
    question: "What type of projects do you work on?",
    answer:
      "Enterprise APIs and web applications, CRM and third-party integrations, and cloud-native systems on Azure — see the Projects page for specifics.",
  },
  {
    question: "Do you work with remote teams?",
    answer:
      "Yes — I've worked remotely with clients and on freelance projects throughout my career.",
  },
  {
    question: "What's your typical project timeline?",
    answer:
      "It depends on scope and complexity. I'll give you a realistic estimate once we've discussed the requirements, rather than a generic number.",
  },
  {
    question: "Do you provide ongoing support after delivery?",
    answer:
      "I'm open to ongoing support and maintenance work where it makes sense for the project — happy to discuss what that looks like for yours.",
  },
];

const Contact = () => {
  const prefersReducedMotion = useReducedMotion();
  const [skipIntro] = useState(() => prefersReducedMotion || hasPrerenderedContent());
  const formMountTime = useRef(Date.now());
  const [searchParams] = useSearchParams();
  const requestedOffer = offers.find((o) => o.id === searchParams.get("offer"));
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    inquiryType: requestedOffer ? "Consultation" : "",
    subject: requestedOffer ? requestedOffer.name : "",
    message: "",
    company: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const turnstileRef = useRef<TurnstileInstance>();
  // The spam check downloads about 850 KB, so it waits until the visitor starts
  // using the page; it is ready well before a message can be written.
  const [loadTurnstile, setLoadTurnstile] = useState(false);
  useEffect(() => onFirstInteractionOrDelay(() => setLoadTurnstile(true), 10000), []);
  const { toast } = useToast();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const scrollToForm = useCallback(() => {
    const nameField = document.getElementById("name");
    nameField?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "center",
    });
    nameField?.focus();
  }, [prefersReducedMotion]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setFormError(null);

      const timeTaken = Date.now() - formMountTime.current;
      const companyFilled = formData.company.trim() !== "";

      if (companyFilled || timeTaken < 3000) {
        return;
      }

      if (!isValidEmail(formData.email)) {
        setFormError(
          "Please enter a valid email address and avoid using disposable/test email services.",
        );
        toast({
          title: "Invalid email address!",
          description:
            "Please enter a valid email address and avoid using disposable/test email services.",
          variant: "destructive",
        });
        return;
      }

      if (!turnstileToken) {
        setFormError("Please complete the verification before sending.");
        return;
      }

      setIsSubmitting(true);

      try {
        await submitLead({
          name: formData.name,
          email: formData.email,
          inquiryType: formData.inquiryType,
          subject: formData.subject,
          message: formData.message,
          turnstileToken,
          offer: requestedOffer?.id,
        });

        trackContactFormSubmit(getAttribution(), requestedOffer?.id);
        toast({
          title: "Message sent successfully!",
          description:
            "Thank you for reaching out. I'll get back to you soon.",
        });
        setFormData({
          name: "",
          email: "",
          inquiryType: "",
          subject: "",
          message: "",
          company: "",
        });
        setTurnstileToken(null);
        if (turnstileRef.current) {
          turnstileRef.current.reset();
        }
      } catch (error) {
        setFormError(
          "Failed to send message. Please try again later or contact me directly.",
        );
        toast({
          title: "Failed to send message.",
          description: "Please try again later or contact me directly.",
          variant: "destructive",
        });
      } finally {
        setIsSubmitting(false);
      }
    },
    [formData, toast, turnstileToken, requestedOffer?.id],
  );

  const localTime = useLocalTime();

  const pickTopic = (title: string) => {
    setFormData((data) => ({ ...data, subject: title }));
    scrollToForm();
  };

  const contactInfo = [
    { icon: Mail, label: "Projects", value: "info@codebyelan.in", href: "mailto:info@codebyelan.in" },
    { icon: Briefcase, label: "Job opportunities", value: "elanche97@gmail.com", href: "mailto:elanche97@gmail.com" },
    { icon: Phone, label: "Phone", value: "+91 9942644999", href: "tel:+919942644999" },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Elanchezhiyan-P",
      href: "https://linkedin.com/in/Elanchezhiyan-P",
      external: true,
    },
  ];

  // Email validation function
  const isValidEmail = (email: string) => {
    // Basic email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return false;
    // Block test/disposable domains
    const blockedDomains = [
      "mailinator.com",
      "guerrillamail.com",
      "10minutemail.com",
      "tempmail.com",
      "yopmail.com",
      "trashmail.com",
      "fakeinbox.com",
      "getnada.com",
      "dispostable.com",
      "mintemail.com",
      "spamgourmet.com",
      "sharklasers.com",
      "maildrop.cc",
      "moakt.com",
      "mytemp.email",
      "throwawaymail.com",
      "mailnesia.com",
      "mailcatch.com",
      "mail-temp.com",
      "emailondeck.com",
      "temp-mail.org",
      "temp-mail.io",
      "temp-mail.xyz",
      "temp-mail.com",
      "temp-mail.net",
      "temp-mail.info",
      "temp-mail.biz",
      "temp-mail.us",
      "temp-mail.co",
      "temp-mail.cc",
      "temp-mail.top",
      "temp-mail.site",
      "temp-mail.store",
      "temp-mail.world",
      "temp-mail.space",
      "temp-mail.online",
      "temp-mail.email",
      "temp-mail.cloud",
      "temp-mail.lol",
      "temp-mail.fun",
      "temp-mail.today",
      "temp-mail.pro",
      "temp-mail.app",
      "temp-mail.page",
      "temp-mail.tech",
      "temp-mail.systems",
      "temp-mail.services",
      "temp-mail.tools",
      "temp-mail.website",
      "temp-mail.zone",
      "temp-mail.group",
      "temp-mail.team",
      "temp-mail.company",
      "temp-mail.center",
      "temp-mail.city",
      "temp-mail.club",
      "temp-mail.community",
      "temp-mail.cool",
      "temp-mail.expert",
      "temp-mail.family",
      "temp-mail.games",
      "temp-mail.guru",
      "temp-mail.house",
      "temp-mail.life",
      "temp-mail.love",
      "temp-mail.media",
      "temp-mail.money",
      "temp-mail.news",
      "temp-mail.party",
      "temp-mail.press",
      "temp-mail.pub",
      "temp-mail.rest",
      "temp-mail.run",
      "temp-mail.shop",
      "temp-mail.show",
      "temp-mail.site",
      "temp-mail.social",
      "temp-mail.store",
      "temp-mail.tech",
      "temp-mail.today",
      "temp-mail.tools",
      "temp-mail.top",
      "temp-mail.trade",
      "temp-mail.tv",
      "temp-mail.us",
      "temp-mail.vip",
      "temp-mail.work",
      "temp-mail.world",
      "temp-mail.xyz",
      "tempmail.net",
      "tempmail.org",
      "tempmail.us",
      "tempmail.xyz",
      "tempmail.email",
      "tempmail.lol",
      "tempmail.fun",
      "tempmail.today",
      "tempmail.pro",
      "tempmail.app",
      "tempmail.page",
      "tempmail.tech",
      "tempmail.systems",
      "tempmail.services",
      "tempmail.tools",
      "tempmail.website",
      "tempmail.zone",
      "tempmail.group",
      "tempmail.team",
      "tempmail.company",
      "tempmail.center",
      "tempmail.city",
      "tempmail.club",
      "tempmail.community",
      "tempmail.cool",
      "tempmail.expert",
      "tempmail.family",
      "tempmail.games",
      "tempmail.guru",
      "tempmail.house",
      "tempmail.life",
      "tempmail.love",
      "tempmail.media",
      "tempmail.money",
      "tempmail.news",
      "tempmail.party",
      "tempmail.press",
      "tempmail.pub",
      "tempmail.rest",
      "tempmail.run",
      "tempmail.shop",
      "tempmail.show",
      "tempmail.site",
      "tempmail.social",
      "tempmail.store",
      "tempmail.tech",
      "tempmail.today",
      "tempmail.tools",
      "tempmail.top",
      "tempmail.trade",
      "tempmail.tv",
      "tempmail.us",
      "tempmail.vip",
      "tempmail.work",
      "tempmail.world",
      "tempmail.xyz",
    ];
    const domain = email.split("@")[1]?.toLowerCase();
    if (domain && blockedDomains.includes(domain)) return false;
    return true;
  };

  // Check if all mandatory fields are filled and email is valid
  const isFormValid =
    formData.name.trim() !== "" &&
    formData.email.trim() !== "" &&
    formData.inquiryType !== "" &&
    formData.subject.trim() !== "" &&
    formData.message.trim() !== "" &&
    isValidEmail(formData.email);

  return (
    <>
      <Helmet>
        <title>Contact - Elanchezhiyan P | Let's Build Something</title>
        <meta
          name="description"
          content="Get in touch with Elanchezhiyan P, a Team Lead and Full Stack .NET Developer, about cloud architecture, backend engineering, API integrations, or technical consulting."
        />
        <meta
          name="keywords"
          content="Contact Elanchezhiyan P, .NET Developer, Azure Developer, Solution Architect, Technical Consulting"
        />
        <meta
          property="og:title"
          content="Contact - Elanchezhiyan P | Let's Build Something"
        />
        <meta
          property="og:description"
          content="Get in touch about cloud architecture, backend engineering, API integrations, or technical consulting."
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://codebyelan.in/contact/" />
      </Helmet>

      <div className="container mx-auto max-w-6xl px-4 py-8 md:py-14">
        <motion.header
          initial={skipIntro ? false : "hidden"}
          animate="show"
          variants={stagger(0.08)}
          className="mb-8 flex flex-col gap-5 md:mb-10 lg:flex-row lg:items-end lg:justify-between"
        >
          <motion.h1
            variants={fadeUp}
            className="font-plex text-4xl font-bold leading-[1.1] tracking-tight text-slate-900 dark:text-white md:text-6xl"
          >
            Drop me a line
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="max-w-md text-base leading-relaxed text-slate-600 dark:text-slate-300"
          >
            Tell me what you're building or where you're stuck. Prefer to talk?{" "}
            <a
              href="https://topmate.io/elanchezhiyan_poosamani"
              target="_blank"
              rel="noopener noreferrer"
              onClick={trackBookCall}
              className={`font-semibold text-blue-700 underline underline-offset-4 dark:text-blue-300 theme-green:text-green-700 theme-green:dark:text-green-300 ${FOCUS_RING}`}
            >
              Book a call
            </a>
          </motion.p>
        </motion.header>

        {/* Postcard: message on the left, address side on the right */}
        <motion.form
          onSubmit={handleSubmit}
          aria-label="Send a message"
          initial={skipIntro ? false : { opacity: 0, y: 24, rotate: -1 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="airmail-edge relative rounded-2xl p-2.5 shadow-xl shadow-slate-900/10 md:p-3.5"
        >
          <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  className="absolute opacity-0 pointer-events-none h-0 w-0"
                  aria-hidden="true"
                />
          <div className="grid grid-cols-[minmax(0,1fr)] rounded-lg bg-white dark:bg-slate-900 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
            <div className="flex flex-col p-5 md:p-9">
              <label
                htmlFor="message"
                className="mb-3 font-plex text-2xl font-semibold text-slate-900 dark:text-white"
              >
                Hi Elan,
                <span className="sr-only"> (your message)</span>
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={8}
                className="ruled-paper min-h-64 w-full flex-1 resize-none border-0 bg-transparent p-0 text-base text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-0 dark:text-white dark:placeholder:text-slate-400"
                placeholder="We're building..."
              />
            </div>

            <div className="border-t-2 border-dashed border-slate-300 p-5 dark:border-slate-700 md:p-9 lg:border-l-2 lg:border-t-0">
              <div className="mb-4 flex items-start justify-between gap-3">
                <p className="pt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  <span className="block font-semibold text-slate-900 dark:text-white">
                    To: Elanchezhiyan P
                  </span>
                  Coimbatore, India
                  <span className="block min-h-6">{localTime && `${localTime} there now`}</span>
                </p>
                <Stamp animate={!prefersReducedMotion} />
              </div>

              <div className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={FIELD_LABEL}>From</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className={FIELD}
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className={FIELD_LABEL}>Reply to</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className={FIELD}
                      placeholder="you@company.com"
                    />
                  </div>
                </div>
                <div className="space-y-5">
                  <div>
                    <label htmlFor="inquiryType" className={FIELD_LABEL}>Type</label>
                    <Select
                      name="inquiryType"
                      value={formData.inquiryType}
                      onValueChange={(inquiryType) =>
                        setFormData((data) => ({ ...data, inquiryType }))
                      }
                    >
                      <SelectTrigger
                        id="inquiryType"
                        className={`${FIELD} h-11 rounded-none focus:ring-offset-0 data-[placeholder]:text-slate-500 data-[state=open]:border-blue-700 dark:data-[placeholder]:text-slate-400 dark:data-[state=open]:border-blue-400 theme-green:data-[state=open]:border-green-700 theme-green:dark:data-[state=open]:border-green-400`}
                      >
                        <SelectValue placeholder="Choose one" />
                      </SelectTrigger>
                      <SelectContent
                        position="popper"
                        sideOffset={6}
                        className="w-[var(--radix-select-trigger-width)] rounded-xl border-slate-300 bg-white shadow-xl [&_[data-radix-select-viewport]]:min-w-0 dark:border-slate-700 dark:bg-slate-900"
                      >
                        {INQUIRY_TYPES.map(({ value, icon: Icon }) => (
                          <SelectItem
                            key={value}
                            value={value}
                            className="rounded-lg py-3 text-base focus:bg-blue-50 focus:text-blue-900 dark:focus:bg-blue-950 dark:focus:text-blue-100 theme-green:focus:bg-green-50 theme-green:focus:text-green-900 theme-green:dark:focus:bg-green-950 theme-green:dark:focus:text-green-100"
                          >
                            <span className="flex items-center gap-3">
                              <Icon className={`h-5 w-5 ${ACCENT_ICON}`} aria-hidden="true" />
                              {value}
                            </span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label htmlFor="subject" className={FIELD_LABEL}>Subject</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className={FIELD}
                      placeholder="What it's about"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  {loadTurnstile && (
                    <Turnstile
                      ref={turnstileRef}
                      siteKey={TURNSTILE_SITE_KEY}
                      options={{ appearance: "interaction-only" }}
                      onSuccess={(token) => {
                        setTurnstileToken(token);
                        setFormError(null);
                      }}
                      onExpire={() => {
                        setTurnstileToken(null);
                        setFormError(
                          "Verification expired. Please complete the verification again.",
                        );
                      }}
                      onError={() => {
                        setTurnstileToken(null);
                        setFormError(
                          "Verification failed. Please refresh the page and try again.",
                        );
                      }}
                    />
                  )}
                  {formError && (
                    <p role="alert" className="text-sm text-red-700 dark:text-red-400">
                      {formError}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting || !isFormValid || !turnstileToken}
                  className="w-full bg-blue-700 font-semibold text-white hover:bg-blue-800 theme-green:bg-green-700 theme-green:hover:bg-green-800"
                  size="lg"
                >
                  {isSubmitting ? (
                    "Sending..."
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" aria-hidden="true" />
                      Send message
                    </>
                  )}
                </Button>
                {!isFormValid && (
                  <p className="text-center text-xs text-slate-600 dark:text-slate-300">
                    Fill in both sides of the card to send it.
                  </p>
                )}
              </div>
            </div>
          </div>
        </motion.form>

        {/* Direct contact details */}
        <section aria-label="Other ways to reach me" className="mb-14 mt-8 md:mb-20">
          <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
            {contactInfo.map((info) => (
              <li key={info.label} className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-500/20 theme-green:bg-green-100 theme-green:dark:bg-green-500/20">
                  <info.icon className={`h-5 w-5 ${ACCENT_ICON}`} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="block text-sm text-slate-600 dark:text-slate-300">{info.label}</span>
                  <a
                    href={info.href}
                    target={info.external ? "_blank" : undefined}
                    rel={info.external ? "noopener noreferrer" : undefined}
                    className={`inline-flex min-h-9 items-center gap-1 break-all font-semibold text-slate-900 dark:text-white ${LINK_HOVER} ${FOCUS_RING}`}
                  >
                    {info.value}
                    {info.external && <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <div className="mb-14 grid gap-12 md:mb-20 lg:grid-cols-2 lg:gap-16">
          <section aria-labelledby="help-heading">
            <h2
              id="help-heading"
              className="mb-2 font-plex text-2xl font-bold text-slate-900 dark:text-white md:text-3xl"
            >
              Not sure what to write?
            </h2>
            <p className="mb-5 text-sm text-slate-600 dark:text-slate-300">
              Pick a topic I can help with and it becomes your subject line.
            </p>
            <ul className="border-t border-slate-300 dark:border-slate-700">
              {helpDomains.map((domain) => (
                <li key={domain.id} className="border-b border-slate-300 dark:border-slate-700">
                  <button
                    type="button"
                    onClick={() => pickTopic(domain.title)}
                    className={`group flex w-full items-start justify-between gap-4 py-4 text-left ${FOCUS_RING}`}
                  >
                    <span>
                      <span className="block font-semibold text-slate-900 transition-colors group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-300 theme-green:group-hover:text-green-700 theme-green:dark:group-hover:text-green-300">
                        {domain.title}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {domain.description}
                      </span>
                    </span>
                    <Plus
                      className="mt-0.5 h-5 w-5 shrink-0 text-blue-700 dark:text-blue-300 theme-green:text-green-700 theme-green:dark:text-green-300"
                      aria-hidden="true"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="faq-heading">
            <h2
              id="faq-heading"
              className="mb-5 font-plex text-2xl font-bold text-slate-900 dark:text-white md:text-3xl"
            >
              Before you ask
            </h2>
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="mb-3 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-colors data-[state=open]:border-blue-300 theme-green:data-[state=open]:border-green-300 dark:border-slate-800 dark:bg-slate-900 dark:data-[state=open]:border-blue-700 theme-green:dark:data-[state=open]:border-green-700 last:mb-0">
                <AccordionTrigger className="text-left text-sm font-semibold text-slate-800 dark:text-slate-100 px-5 py-4 md:text-base hover:no-underline data-[state=open]:text-blue-700 theme-green:data-[state=open]:text-green-700 dark:data-[state=open]:text-blue-300 theme-green:dark:data-[state=open]:text-green-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 theme-green:focus-visible:ring-green-500">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed px-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          </section>
        </div>

        <section aria-labelledby="map-heading">
          <h2
            id="map-heading"
            className="mb-4 font-plex text-2xl font-bold text-slate-900 dark:text-white md:text-3xl"
          >
            Based in Coimbatore, working remotely
          </h2>
          <Suspense fallback={<div className="h-56 rounded-xl bg-slate-100 dark:bg-slate-800" />}>
            <LocationMap />
          </Suspense>
        </section>
      </div>
    </>
  );
};

export default Contact;
