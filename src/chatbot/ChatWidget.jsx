// src/chatbot/ChatWidget.jsx
// Root orchestrator — mounts the floating button + chat panel.
// Drop this into Layout.jsx (or App.jsx) once and it works everywhere.

import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import ChatButton from './ChatButton';
import ChatWindow from './ChatWindow';

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);

  // Close on Escape key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && isOpen) setIsOpen(false);
    };

    window.addEventListener('keydown', handleEsc);

    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen]);

  // Trap scroll on mobile when open
  useEffect(() => {
    if (window.innerWidth < 640) {
      document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const toggle = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <>
      {/* Mobile backdrop */}
      <AnimatePresence>
        {isOpen && (
          <div
            className="fixed inset-0 z-30 bg-ink/20 dark:bg-ink/40 backdrop-blur-sm sm:hidden"
            onClick={close}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Chat window */}
      <AnimatePresence>
        {isOpen && (
          <ChatWindow
            key="chat-window"
            onClose={close}
          />
        )}
      </AnimatePresence>

      {/* Floating button - only show when closed */}
      {!isOpen && (
        <ChatButton
          isOpen={isOpen}
          onClick={toggle}
        />
      )}
    </>
  );
}