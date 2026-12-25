import React, { Suspense, lazy, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  Sun,
  Moon,
  Settings,
  Github,
  Linkedin,
  Mail,
  Facebook,
  Instagram,
  Home,
  User,
  FolderOpen,
  BookOpen,
  MessageSquare,
  Phone,
  Briefcase,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { NewsletterSignup } from "./NewsletterSignup";
import { onIdle, onFirstInteractionOrDelay } from "@/utils/idle";
import { normalizePath } from "@/utils/routePath";

// Decorative and floating widgets are not needed for first paint: load them as
// separate chunks once the browser is idle, so they never compete with the
// hero for main-thread time.
const FloatingSocialSidebar = lazy(() =>
  import("./FloatingSocialSidebar").then((m) => ({ default: m.FloatingSocialSidebar })),
);
const FloatingChatbot = lazy(() =>
  import("./FloatingChatbot").then((m) => ({ default: m.FloatingChatbot })),
);
const WhatsAppLink = lazy(() =>
  import("./WhatsAppLink").then((m) => ({ default: m.WhatsAppLink })),
);
const ParticleBackground = lazy(() =>
  import("./ParticleBackground").then((m) => ({ default: m.ParticleBackground })),
);
const ThemeSettings = lazy(() =>
  import("./ThemeSettings").then((m) => ({ default: m.ThemeSettings })),
);

const useIdle = (timeout = 2500) => {
  const [idle, setIdle] = useState(false);
  useEffect(() => onIdle(() => setIdle(true), timeout), [timeout]);
  return idle;
};

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [isMobile, setIsMobile] = useState(() => typeof window !== "undefined" && window.innerWidth < 768);
  const [isCompactNav, setIsCompactNav] = useState(() => typeof window !== "undefined" && window.innerWidth < 1200);
  const location = useLocation();
  const idle = useIdle();
  const [showParticles, setShowParticles] = useState(false);
  useEffect(() => onFirstInteractionOrDelay(() => setShowParticles(true)), []);

  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/Elanchezhiyan-P",
      label: "GitHub",
      color:
        "bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800",
    },
    {
      icon: Linkedin,
      href: "https://linkedin.com/in/Elanchezhiyan-P",
      label: "LinkedIn",
      color:
        "bg-white dark:bg-gray-900 text-blue-700 dark:text-blue-400 border border-blue-300 dark:border-blue-700 hover:bg-blue-100 dark:hover:bg-blue-800",
    },
    {
      icon: Mail,
      href: "mailto:info@codebyelan.in",
      label: "Email",
      color:
        "bg-white dark:bg-gray-900 text-red-600 dark:text-red-400 border border-red-300 dark:border-red-700 hover:bg-red-100 dark:hover:bg-red-800",
    },
  ];

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    }

    // Initialize theme color
    const savedThemeColor = localStorage.getItem("themeColor") || "blue";
    const root = document.documentElement;
    root.classList.remove("theme-blue", "theme-green");
    if (savedThemeColor === "green") {
      root.style.setProperty("--primary", "142 69% 58%");
      root.style.setProperty("--primary-foreground", "355 7% 97%");
      root.classList.add("theme-green");
    } else {
      root.style.setProperty("--primary", "217.2 91.2% 59.8%");
      root.style.setProperty("--primary-foreground", "222.2 84% 4.9%");
      root.classList.add("theme-blue");
    }

    const checkMobile = () => { setIsMobile(window.innerWidth < 768); setIsCompactNav(window.innerWidth < 1200); };

    window.addEventListener("resize", checkMobile);

    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  const navigation = [
    { name: "Home", href: "/", icon: Home },
    { name: "About", href: "/about/", icon: User },
    { name: "Projects", href: "/projects/", icon: FolderOpen },
    { name: "Services", href: "/services/", icon: Briefcase },
    { name: "Blog", href: "/blog/", icon: BookOpen },
    { name: "Testimonials", href: "/testimonials/", icon: MessageSquare },
    { name: "Contact", href: "/contact/", icon: Phone },
  ];

  // A page inside a section, such as a case study, keeps its section marked.
  const isActive = (path: string) => {
    const current = normalizePath(location.pathname);
    const target = normalizePath(path);
    return current === target || (target !== "/" && current.startsWith(`${target}/`));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50/70 dark:from-slate-900 dark:to-slate-950 theme-green:from-green-50 theme-green:to-emerald-50/70 theme-green:dark:from-green-950 theme-green:dark:to-slate-950 transition-colors duration-500">
      {showParticles && (
        <Suspense fallback={null}>
          <ParticleBackground />
        </Suspense>
      )}

      {/* Desktop Header */}
      {!isCompactNav && (
        <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 dark:bg-black/80 border-b border-gray-200/50 dark:border-gray-700/50 shadow-lg shadow-blue-500/5 theme-green:shadow-green-500/5 dark:shadow-blue-500/10 theme-green:dark:shadow-green-500/10 transition-all duration-300">
          <div className="container mx-auto px-6 py-4 flex items-center justify-between">
            {/* Logo */}
            <Link
              to="/"
              className="text-2xl font-extrabold bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 theme-green:from-green-700 theme-green:dark:from-green-400 theme-green:via-emerald-700 theme-green:dark:via-emerald-400 theme-green:to-teal-700 theme-green:dark:to-teal-400 bg-clip-text text-transparent tracking-wide hover:scale-105 transition-transform duration-300 animate-gradient"
            >
              Elanchezhiyan P
            </Link>

            {/* Nav Links */}
            <nav className="flex items-center space-x-6">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`group relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isActive(item.href)
                      ? "text-blue-700 dark:text-blue-400 theme-green:text-green-700 theme-green:dark:text-green-400 bg-blue-50 dark:bg-blue-900/20 theme-green:bg-green-50 theme-green:dark:bg-green-900/20"
                      : "text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 theme-green:hover:text-green-600 theme-green:dark:hover:text-green-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                  }`}
                >
                  <item.icon className={`w-4 h-4 transition-transform duration-300 ${isActive(item.href) ? 'scale-110' : 'group-hover:scale-110'}`} />
                  <span className="relative">
                    {item.name}
                    {isActive(item.href) && (
                      <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-indigo-600 theme-green:from-green-600 theme-green:to-emerald-600 rounded-full"></span>
                    )}
                  </span>
                </Link>
              ))}
            </nav>

            {/* Controls */}
            <div className="flex items-center space-x-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleDarkMode}
                className="rounded-full p-2 hover:bg-blue-100 dark:hover:bg-blue-900 theme-green:hover:bg-green-100 theme-green:dark:hover:bg-green-900 transition"
                aria-label="Toggle dark mode"
              >
                {isDarkMode ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowSettings(true)}
                className="hidden rounded-full p-2 hover:bg-blue-100 dark:hover:bg-blue-900 theme-green:hover:bg-green-100 theme-green:dark:hover:bg-green-900 transition"
                aria-label="Open settings"
              >
                <Settings className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </header>
      )}

      {/* Mobile Header */}
      {isCompactNav && (
        <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-white/85 dark:bg-black/85 border-b border-gray-200/50 dark:border-gray-700/50 shadow-lg shadow-blue-500/5 theme-green:shadow-green-500/5 dark:shadow-blue-500/10 theme-green:dark:shadow-green-500/10">
          <div className="container mx-auto px-3 sm:px-6 py-4 flex items-center justify-between">
            <div className="flex items-center w-full min-w-0">
              <Link
                to="/"
                className="text-base font-bold bg-gradient-to-r from-blue-700 to-indigo-700 theme-green:from-green-700 theme-green:dark:from-green-400 theme-green:to-emerald-700 theme-green:dark:to-emerald-400 bg-clip-text text-transparent tracking-wide dark:text-white whitespace-nowrap flex-shrink-0"
                style={{
                  WebkitTextStroke: "0.5px #222",
                  textShadow: "0 1px 8px rgba(0,0,0,0.25)",
                }}
              >
                Elanchezhiyan P
              </Link>
              <div className="flex-1 min-w-0" />
              {/* Social Icons flush right */}
              <div className="flex items-center gap-1 ml-1 sm:gap-2 sm:ml-2 flex-shrink-0">
                {socialLinks.map(({ icon: Icon, href, label, color }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`rounded-full p-2 transition ${color}`}
                    aria-label={label}
                    style={{ lineHeight: 0 }}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
              <div className="flex items-center gap-1 ml-1 sm:gap-2 sm:ml-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={toggleDarkMode}
                  className="rounded-full p-2 hover:bg-blue-100 dark:hover:bg-blue-900 theme-green:hover:bg-green-100 theme-green:dark:hover:bg-green-900 transition"
                  aria-label="Toggle dark mode"
                >
                  {isDarkMode ? (
                    <Sun className="w-5 h-5" />
                  ) : (
                    <Moon className="w-5 h-5" />
                  )}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowSettings(true)}
                  className="hidden rounded-full p-2 hover:bg-blue-100 dark:hover:bg-blue-900 theme-green:hover:bg-green-100 theme-green:dark:hover:bg-green-900 transition"
                  aria-label="Open settings"
                >
                  <Settings className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </header>
      )}

      {/* Main Content */}
      <main
        className={
          isCompactNav ? "pt-20 pb-2 px-4" : "pt-0 pb-2 px-8 max-w-6xl mx-auto"
        }
      >
        {children}
      </main>

      {/* Mobile Bottom Navigation */}
      {isCompactNav && (
        <nav className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-[max(0.5rem,env(safe-area-inset-left))] right-[max(0.5rem,env(safe-area-inset-right))] sm:left-[max(1rem,env(safe-area-inset-left))] sm:right-[max(1rem,env(safe-area-inset-right))] z-40 bg-white/90 dark:bg-black/90 backdrop-blur-md rounded-3xl shadow-lg flex justify-around items-center py-2.5 px-0 gap-px sm:px-2 sm:gap-0 border border-gray-200 dark:border-gray-700">
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className={`flex flex-col items-center justify-center text-xs font-semibold transition-colors duration-300 min-w-0 flex-1 ${
                isActive(item.href)
                  ? "text-blue-700 dark:text-blue-400 theme-green:text-green-700 theme-green:dark:text-green-400"
                  : "text-gray-700 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 theme-green:hover:text-green-600 theme-green:dark:hover:text-green-400"
              }`}
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              <item.icon className="w-5 h-5 mb-0.5 flex-shrink-0" />
              <span className="text-[10px] leading-tight text-center truncate w-full">{item.name === "Testimonials" ? "Reviews" : item.name}</span>
            </Link>
          ))}
        </nav>
      )}

      {/* Footer */}
      <footer className={`bg-gray-900 dark:bg-black/95 backdrop-blur-sm text-gray-300 ${isCompactNav ? 'py-4 pb-40' : 'py-6 md:py-8'} mt-2`}>
        <div className={`container mx-auto px-4 md:px-6 ${isMobile ? 'space-y-3' : 'grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6'}`}>
          {isMobile ? (
            <>
              {/* Mobile: Compact single column layout */}
              <div className="text-center">
                <h3 className="text-lg font-extrabold mb-1 bg-gradient-to-r from-blue-500 to-indigo-500 theme-green:from-green-500 theme-green:dark:from-green-400 theme-green:to-emerald-500 theme-green:dark:to-emerald-400 bg-clip-text text-transparent">
                  Elanchezhiyan P
                </h3>
                <p className="text-xs text-gray-400 mb-2">
                  Team Lead and Full Stack .NET Developer building scalable Azure and AI solutions.
                </p>
              </div>
              
              {/* Quick Links - Horizontal on mobile */}
              <div>
                <h4 className="font-semibold mb-2 text-center text-xs">Quick Links</h4>
                <div className="flex flex-wrap justify-center gap-2">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      className="text-xs hover:text-blue-400 theme-green:hover:text-green-400 transition-colors px-1.5 py-0.5"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Social & Contact - Compact */}
              <div className="flex flex-col items-center gap-2 w-full px-4">
                <NewsletterSignup variant="footer" />
                <Link
                  to="/contact/"
                  className="px-3 py-1.5 bg-blue-700 hover:bg-blue-800 theme-green:bg-green-700 theme-green:hover:bg-green-800 text-white rounded-lg transition-colors text-xs font-semibold"
                >
                  Contact Me
                </Link>
              </div>
            </>
          ) : (
            <>
              {/* Desktop: Original 4-column layout */}
              <div>
                <h3 className="whitespace-nowrap text-base lg:text-xl font-extrabold mb-1.5 md:mb-2 bg-gradient-to-r from-blue-500 to-indigo-500 theme-green:from-green-500 theme-green:dark:from-green-400 theme-green:to-emerald-500 theme-green:dark:to-emerald-400 bg-clip-text text-transparent">
                  Elanchezhiyan P
                </h3>
                <p className="text-xs md:text-sm leading-relaxed max-w-xs">
                  Team Lead and Full Stack .NET Developer building scalable, maintainable Azure and AI
                  solutions.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2 md:mb-3 text-xs md:text-sm">Quick Links</h4>
                <ul className="space-y-1 md:space-y-1.5">
                  {navigation.map((item) => (
                    <li key={item.name}>
                      <Link
                        to={item.href}
                        className="text-xs md:text-sm hover:text-blue-400 theme-green:hover:text-green-400 transition-colors"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <NewsletterSignup variant="footer" />
              <div>
                <h4 className="font-semibold mb-2 md:mb-3 text-xs md:text-sm">Get In Touch</h4>
                <p className="text-xs md:text-sm mb-1.5">Have a .NET or Azure system to build or fix?</p>
                <Link
                  to="/contact/"
                  className="inline-block mt-1.5 md:mt-2 px-3 md:px-4 py-1 md:py-1.5 bg-blue-700 hover:bg-blue-800 theme-green:bg-green-700 theme-green:hover:bg-green-800 text-white rounded-lg transition-colors text-xs md:text-sm font-semibold"
                >
                  Contact Me
                </Link>
              </div>
            </>
          )}
        </div>

        <div className={`${isMobile ? 'mt-3 pt-3' : 'mt-4 md:mt-6 pt-3 md:pt-4'} border-t border-gray-800 text-center text-xs md:text-sm text-gray-400 select-none`}>
          &copy; {new Date().getFullYear()} Elanchezhiyan P. All rights
          reserved.
        </div>
      </footer>

      {/* Floating Components */}
      {idle && !isCompactNav && (
        <Suspense fallback={null}>
          <FloatingSocialSidebar />
          <FloatingChatbot />
        </Suspense>
      )}

      {/* On phones and tablets: WhatsApp bottom left, chat bottom right, above the navigation. */}
      {idle && isCompactNav && (
        <Suspense fallback={null}>
          <WhatsAppLink />
          <FloatingChatbot isMobile />
        </Suspense>
      )}

      {/* Theme Settings Panel */}
      {showSettings && (
        <Suspense fallback={null}>
          <ThemeSettings onClose={() => setShowSettings(false)} />
        </Suspense>
      )}
    </div>
  );
};
