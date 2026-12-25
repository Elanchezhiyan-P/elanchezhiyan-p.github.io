/**
 * The character that opens the chat. It floats gently, holds still while
 * pointed at or focused, and does not move at all when the visitor asks for
 * reduced motion.
 */
import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import Character from "@/assets/chatbot-seated.webp";

interface BrainLauncherProps {
  isMobile: boolean;
  isOpen: boolean;
  onToggle: () => void;
}

const HOLD = "group-hover:[animation-play-state:paused] group-focus-visible:[animation-play-state:paused]";

export const BrainLauncher = React.forwardRef<HTMLButtonElement, BrainLauncherProps>(
  ({ isMobile, isOpen, onToggle }, ref) => {
    // The invitation shows once, briefly, and only where there is room for it.
    const [invite, setInvite] = useState(!isMobile);
    useEffect(() => {
      const timer = setTimeout(() => setInvite(false), 9000);
      return () => clearTimeout(timer);
    }, []);

    return (
      <button
        ref={ref}
        type="button"
        onClick={() => {
          setInvite(false);
          onToggle();
        }}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-label={isOpen ? "Close chat" : "Chat with Brain"}
        className={`group fixed flex items-end justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
          isMobile ? "bottom-[calc(6rem+env(safe-area-inset-bottom))] right-4 z-40 h-14 w-14" : "bottom-6 right-6 z-50 h-16 w-16 min-[1200px]:h-24 min-[1200px]:w-24"
        }`}
      >
        {isOpen ? (
          <span className="flex h-12 w-12 items-center justify-center self-center rounded-full bg-blue-600 theme-green:bg-green-700 text-white shadow-lg">
            <X className="h-5 w-5" />
          </span>
        ) : (
          <span className="block h-full w-full">
            {invite && (
              <span
                aria-hidden="true"
                className="absolute bottom-full right-0 mb-2 whitespace-nowrap rounded-2xl rounded-br-none border border-blue-100 bg-white px-3 py-2 text-xs font-semibold text-gray-800 shadow-lg dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
              >
                Hi, I'm Brain. Ask me about Elan
              </span>
            )}
            <img
              src={Character}
              alt=""
              width={192}
              height={192}
              className={`h-full w-full object-contain drop-shadow-lg motion-safe:animate-float ${HOLD}`}
            />
          </span>
        )}
      </button>
    );
  },
);
BrainLauncher.displayName = "BrainLauncher";
