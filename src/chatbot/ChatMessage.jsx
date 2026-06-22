// src/chatbot/ChatMessage.jsx
import { motion } from 'framer-motion';

export default function ChatMessage({ message }) {
  const isUser = message.role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className={`flex gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      {/* Avatar — bot only */}
      {!isUser && (
        <div className="shrink-0 w-7 h-7 rounded-full bg-indigo dark:bg-lavender flex items-center justify-center mt-0.5">
          <span className="font-display font-bold text-[10px] text-paper dark:text-indigo">YT</span>
        </div>
      )}

      <div
        className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
          isUser
            ? 'bg-indigo dark:bg-lavender text-paper dark:text-indigo rounded-br-sm font-medium'
            : 'glass rounded-bl-sm text-indigo dark:text-lavender'
        }`}
      >
        {/* Render newlines and bullet points */}
        {message.content.split('\n').map((line, i) => (
          <p key={i} className={i > 0 ? 'mt-1' : ''}>
            {line}
          </p>
        ))}
      </div>

      {/* Avatar — user only */}
      {isUser && (
        <div className="shrink-0 w-7 h-7 rounded-full bg-violet/20 dark:bg-lavender/20 border border-violet/30 dark:border-lavender/20 flex items-center justify-center mt-0.5">
          <span className="font-display font-bold text-[10px] text-violet dark:text-lavender">U</span>
        </div>
      )}
    </motion.div>
  );
}
