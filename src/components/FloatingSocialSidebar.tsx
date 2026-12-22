import React, { useState } from "react";
import { Github, Linkedin, Mail, Plus } from "lucide-react";
import { trackWhatsAppClick } from "@/utils/analytics";

export const FloatingSocialSidebar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/Elanchezhiyan-P",
      label: "GitHub",
      hoverColor:
        "hover:bg-gray-800 hover:shadow-gray-500/25 dark:hover:bg-gray-700 dark:hover:shadow-gray-400/25",
    },
    {
      icon: Linkedin,
      href: "https://linkedin.com/in/Elanchezhiyan-P",
      label: "LinkedIn",
      hoverColor:
        "hover:bg-blue-700 hover:shadow-blue-500/25 dark:hover:bg-blue-600 dark:hover:shadow-blue-400/25 theme-green:hover:bg-green-700 theme-green:hover:shadow-green-500/25 theme-green:dark:hover:bg-green-600 theme-green:dark:hover:shadow-green-400/25",
    },
    {
      icon: Mail,
      href: "mailto:info@codebyelan.in",
      label: "Email",
      hoverColor:
        "hover:bg-red-600 hover:shadow-red-500/25 dark:hover:bg-red-500 dark:hover:shadow-red-400/25",
    },
    {
      icon: () => (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
          <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75S24 8.83 24 12z" />
        </svg>
      ),
      href: "https://medium.com/@elanchezhiyan-p",
      label: "Medium",
      hoverColor:
        "hover:bg-green-600 hover:shadow-green-500/25 dark:hover:bg-green-500 dark:hover:shadow-green-400/25",
    },
    { icon: () => (<svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>), href: "https://wa.me/919942644999?text=Hi%20Elanchezhiyan!%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.", label: "WhatsApp", hoverColor: "hover:bg-green-600 hover:shadow-green-500/25 dark:hover:bg-green-500 dark:hover:shadow-green-400/25" },
  ];

  const offsets = [[0, -160], [60, -148], [115, -115], [150, -65], [165, -10]];
  return (
    <div
      className="fixed bottom-6 left-6 z-40 hidden md:block"
      onKeyDown={(event) => { if (event.key === "Escape") { event.currentTarget.querySelector("button")?.focus(); setIsOpen(false); } }}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsOpen(false); }}
      >
          <button
          type="button"
          aria-label={isOpen ? "Close social links" : "Open social links"}
          aria-expanded={isOpen}
          aria-controls="social-links-menu"
          onClick={() => setIsOpen((open) => !open)}
          className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 theme-green:bg-green-700 text-white shadow-lg transition-colors hover:bg-blue-700 theme-green:hover:bg-green-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 theme-green:focus-visible:outline-green-500"
          >
          <span aria-hidden="true" className={`text-3xl font-light leading-none transition-transform duration-300 motion-reduce:transition-none ${isOpen ? "rotate-45" : ""}`}>+</span>
          </button>
        <div id="social-links-menu" aria-hidden={!isOpen}>
          {socialLinks.map(({ icon: Icon, href, label, hoverColor }, index) => (
            <a
              key={label} href={href} target="_blank" rel="noopener noreferrer"
              aria-label={label} title={label} tabIndex={isOpen ? 0 : -1}
              className={`absolute bottom-1 left-1 flex h-12 w-12 items-center justify-center rounded-full border border-blue-200 theme-green:border-green-200 bg-white text-slate-700 shadow-lg transition-all duration-300 motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 theme-green:focus-visible:outline-green-500 dark:border-slate-600 dark:bg-slate-800 dark:text-white hover:text-white ${hoverColor} ${isOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
              style={{ transform: isOpen ? `translate(${offsets[index][0]}px, ${offsets[index][1]}px)` : "translate(0, 0)" }}
              onClick={() => { if (label === "WhatsApp") trackWhatsAppClick(); setIsOpen(false); }}
              >
                <Icon className="h-5 w-5" />
                </a>

          ))}
          </div>
          </div>
          );
          };
