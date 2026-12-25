import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { BrainLauncher } from "@/components/BrainLauncher";
import { BrainPanel } from "@/components/BrainPanel";
import { useBrainChat } from "@/hooks/useBrainChat";

interface FloatingChatbotProps {
  /** On phones and tablets the character is small and sits above the bottom navigation. */
  isMobile?: boolean;
}

/** Length of the closing transition (see tailwind.config.ts). */
const CLOSE_MS = 180;

export const FloatingChatbot: React.FC<FloatingChatbotProps> = ({
  isMobile = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const chat = useBrainChat();
  // Keeps the window in the page while its closing transition plays.
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (isOpen) {
      setShown(true);
      return;
    }
    const timer = setTimeout(() => setShown(false), CLOSE_MS);
    return () => clearTimeout(timer);
  }, [isOpen]);
  const launcher = useRef<HTMLButtonElement>(null);
  const close = () => {
    setIsOpen(false);
    launcher.current?.focus();
  };

  return (
    <>
      <BrainLauncher ref={launcher} isMobile={isMobile} isOpen={isOpen} onToggle={() => setIsOpen(!isOpen)} />
      {/* Chat window: rendered in the body so no parent can clip it. */}
      {(isOpen || shown) && createPortal(
        <BrainPanel isMobile={isMobile} closing={!isOpen} chat={chat} onClose={close} />,
        document.body,
      )}
    </>
  );
};
