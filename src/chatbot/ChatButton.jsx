// src/chatbot/ChatButton.jsx
import { motion } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';

export default function ChatButton({ isOpen, onClick }) {
  return (
    <motion.button
      onClick={onClick}
      aria-label={isOpen ? 'Close AI Assistant' : 'Open AI Assistant'}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      className={`
        fixed bottom-6 right-6 z-50
        w-14 h-14
        rounded-full
        flex items-center justify-center
        shadow-[0_8px_32px_rgba(41,41,102,0.28)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.5)]
        transition-colors duration-300
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2
        ${isOpen
          ? 'bg-violet/90 dark:bg-lavender/90 text-paper dark:text-indigo'
          : 'bg-indigo dark:bg-lavender text-paper dark:text-indigo'
        }
      `}
    >
      {/* Pulse ring — only when closed */}
      {!isOpen && (
        <span className="absolute inset-0 rounded-full bg-indigo dark:bg-lavender animate-ping opacity-20 pointer-events-none" />
      )}

      <motion.span
        key={isOpen ? 'close' : 'open'}
        initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
        transition={{ duration: 0.2 }}
      >
        {isOpen ? <X size={22} strokeWidth={2.5} /> : <MessageCircle size={22} strokeWidth={2} />}
      </motion.span>
    </motion.button>
  );
}
