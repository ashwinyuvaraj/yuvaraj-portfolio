import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import useTheme from '../../hooks/useTheme';

export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`relative w-14 h-8 rounded-full border border-violet/30 dark:border-lavender/20 bg-violet/10 dark:bg-lavender/10 flex items-center px-1 transition-colors ${className}`}
    >
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className="w-6 h-6 rounded-full bg-indigo dark:bg-lavender flex items-center justify-center text-paper dark:text-indigo"
        style={{ marginLeft: isDark ? '24px' : '0px' }}
      >
        {isDark ? <Moon size={13} /> : <Sun size={13} />}
      </motion.span>
    </button>
  );
}
