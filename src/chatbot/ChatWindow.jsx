// src/chatbot/ChatWindow.jsx
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, X, Sparkles } from 'lucide-react';
import ChatMessage from './ChatMessage';
import TypingIndicator from './TypingIndicator';

const WELCOME_MESSAGE = {
  role: 'assistant',
  content: "Hi! I'm Yuvaraj's AI assistant. Ask me anything about his projects, skills, experience, or how to get in touch! 👋",
  id: 'welcome',
};

const QUICK_PROMPTS = [
  "What projects has he built?",
  "What are his skills?",
  "How can I contact him?",
  "Tell me about Hydrabug",
];

async function sendMessage(message, history) {
  const res = await fetch('/.netlify/functions/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, history }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Request failed');
  }

  const data = await res.json();
  return data.reply;
}

export default function ChatWindow({ onClose }) {
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Focus input on mount
  useEffect(() => {
    setTimeout(() => inputRef.current?.focus(), 300);
  }, []);

  const handleSend = async (text) => {
    const userText = (text || input).trim();
    if (!userText || isLoading) return;

    setInput('');
    setError(null);

    const userMsg = {
    role: 'user',
    content: userText,
    id: crypto.randomUUID(),
  };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setIsLoading(true);

    // Pass conversation history (excluding welcome message)
    const history = updatedMessages
      .filter((m) => m.id !== 'welcome')
      .map((m) => ({ role: m.role, content: m.content }));

    try {
      const reply = await sendMessage(userText, history.slice(0, -1));
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: reply, id: Date.now() + 1 },
      ]);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const showQuickPrompts = messages.length === 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 24, scale: 0.96 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className={`
        fixed z-40
        /* Desktop: bottom-right panel */
        bottom-24 right-6
        w-[360px] max-w-[calc(100vw-24px)]
        /* Mobile: full-width bottom sheet */
        max-sm:bottom-0 max-sm:right-3 max-sm:left-3 max-sm:w-full max-sm:rounded-b-none
        /* Sizing */
        h-[520px]
        max-sm:h-[80vh]
        /* Glassmorphism matching the portfolio */
        glass-panel
        flex flex-col overflow-hidden
      `}
      role="dialog"
      aria-label="AI Portfolio Assistant"
      aria-modal="true"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-violet/15 dark:border-lavender/10 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-indigo dark:bg-lavender flex items-center justify-center">
            <span className="font-display font-bold text-xs text-paper dark:text-indigo">YT</span>
          </div>
          <div>
            <p className="font-display font-semibold text-sm text-indigo dark:text-lavender leading-none">
              Yuvaraj's Assistant
            </p>
            <p className="section-label text-[10px] mt-0.5 flex items-center gap-1">
              <Sparkles size={9} />
              Powered by Gemini AI
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          aria-label="Close chat"
          className="w-8 h-8 rounded-full hover:bg-violet/10 dark:hover:bg-lavender/10 flex items-center justify-center text-violet/60 dark:text-slate/60 hover:text-indigo dark:hover:text-lavender transition-colors"
        >
          <X size={16} strokeWidth={2.5} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3 scrollbar-thin">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))}

          {isLoading && (
            <motion.div
              key="typing"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <TypingIndicator />
            </motion.div>
          )}

          {error && (
            <motion.div
              key="error"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center"
            >
              <p className="text-xs text-red-500 dark:text-red-400 bg-red-50 dark:bg-red-900/20 px-3 py-2 rounded-xl border border-red-200 dark:border-red-800/40">
                {error}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quick prompts — only on first load */}
        <AnimatePresence>
          {showQuickPrompts && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-2 mt-1"
            >
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => handleSend(prompt)}
                  className="chip text-[11px] px-2.5 py-1.5 hover:bg-violet/15 dark:hover:bg-lavender/15 hover:border-violet/50 dark:hover:border-lavender/40 transition-all duration-200 cursor-pointer text-left"
                >
                  {prompt}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="shrink-0 px-3 py-3 border-t border-violet/15 dark:border-lavender/10">
        <div className="flex items-end gap-2 glass rounded-xl px-3 py-2">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about Yuvaraj…"
            rows={1}
            disabled={isLoading}
            className="flex-1 resize-none bg-transparent text-sm text-indigo dark:text-lavender placeholder-violet/40 dark:placeholder-slate/40 focus:outline-none leading-relaxed max-h-24 disabled:opacity-50"
            style={{ fieldSizing: 'content' }}
          />
          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || isLoading}
            aria-label="Send message"
            className="w-8 h-8 rounded-full bg-indigo dark:bg-lavender text-paper dark:text-indigo flex items-center justify-center shrink-0 transition-all duration-200 hover:bg-violet dark:hover:bg-slate disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-[0_0_16px_rgba(92,92,153,0.4)]"
          >
            <Send size={14} strokeWidth={2.5} />
          </button>
        </div>
        <p className="text-center text-[10px] text-violet/30 dark:text-slate/30 mt-1.5">
          Press Enter to send · Shift+Enter for newline
        </p>
      </div>
    </motion.div>
  );
}
