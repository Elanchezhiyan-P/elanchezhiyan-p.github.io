/** What sits under Brain's replies: project cards, contact buttons and further questions. */
import React from "react";
import { Link } from "react-router-dom";
import { CalendarClock, FileText, MessageCircle } from "lucide-react";
import { caseStudies } from "@/data/caseStudies";
import { PHONE_NUMBER } from "@/components/WhatsAppLink";

const RING = "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600";

/** Cards for the case studies a reply links to or names. */
export const BrainProjectCards: React.FC<{ reply: string; onOpen: () => void }> = ({ reply, onOpen }) => {
  const found = caseStudies
    .filter((study) => reply.includes(`/projects/${study.slug}`) || reply.includes(study.name))
    .slice(0, 2);
  return (
    <>
      {found.map((study) => (
        <Link
          key={study.slug}
          to={`/projects/${study.slug}/`}
          onClick={onOpen}
          className={`flex w-full items-center gap-2.5 overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 transition hover:border-blue-400 hover:shadow-md motion-safe:animate-brain-rise dark:border-slate-700 dark:bg-slate-800 theme-green:hover:border-green-500 ${RING}`}
        >
          <img src={`/previews/${study.slug}.png`} alt="" loading="lazy" className="h-12 w-20 shrink-0 rounded-lg object-cover" />
          <span className="min-w-0">
            <span className="block text-xs font-semibold text-slate-900 dark:text-slate-100">{study.name}</span>
            <span className="line-clamp-2 text-[11px] leading-snug text-slate-600 dark:text-slate-400">{study.headline}</span>
          </span>
        </Link>
      ))}
    </>
  );
};

const ACTIONS = [
  { label: "Book a call", href: "https://topmate.io/elanchezhiyan_poosamani/1648346", Icon: CalendarClock },
  { label: "WhatsApp", href: `https://wa.me/${PHONE_NUMBER}`, Icon: MessageCircle },
  { label: "Resume", href: "/resume/Elanchezhiyan_P.pdf", Icon: FileText },
];

export const BrainActions: React.FC = () => (
  <div className="flex flex-wrap gap-1.5 motion-safe:animate-brain-rise">
    {ACTIONS.map(({ label, href, Icon }) => (
      <a
        key={label}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-1 rounded-full bg-slate-900 px-2 py-1.5 text-[11px] font-medium text-white transition hover:bg-blue-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-blue-300 theme-green:hover:bg-green-700 ${RING}`}
      >
        <Icon className="h-3 w-3" />
        {label}
      </a>
    ))}
  </div>
);
