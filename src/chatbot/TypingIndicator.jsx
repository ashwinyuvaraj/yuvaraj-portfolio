// src/chatbot/TypingIndicator.jsx
import { motion } from 'framer-motion';

const dotVariants = {
  idle: { y: 0, opacity: 0.4 },
  bounce: { y: -4, opacity: 1 },
};

export default function TypingIndicator() {
  return (
    <div className="flex gap-2.5 justify-start">
      {/* Bot avatar */}
      <div className="shrink-0 w-7 h-7 rounded-full bg-indigo dark:bg-lavender flex items-center justify-center mt-0.5">
        <span className="font-display font-bold text-[10px] text-paper dark:text-indigo">YT</span>
      </div>

      <div className="glass px-4 py-3 rounded-2xl rounded-bl-sm flex items-center gap-1">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-violet dark:bg-lavender block"
            variants={dotVariants}
            initial="idle"
            animate="bounce"
            transition={{
              duration: 0.5,
              repeat: Infinity,
              repeatType: 'reverse',
              delay: i * 0.15,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>
    </div>
  );
}
