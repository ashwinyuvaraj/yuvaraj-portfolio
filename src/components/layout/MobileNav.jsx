import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';
import { navLinks } from './navLinks';
import ThemeToggle from '../ui/ThemeToggle';
import { profile } from '../../data/portfolio';

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const [lastPath, setLastPath] = useState(location.pathname);

  // Close the panel when the route changes, without a setState-in-effect
  // cascade: this is React's documented "adjusting state when a prop
  // changes" pattern — compare and update during render.
  if (location.pathname !== lastPath) {
    setLastPath(location.pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      {/* Top bar */}
      <header className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-5 py-4 bg-paper/85 dark:bg-ink/85 backdrop-blur-xl border-b border-violet/15 dark:border-lavender/10">
        <NavLink to="/" className="flex items-center gap-2">
          <span className="flex w-8 h-8 items-center justify-center rounded-lg bg-indigo dark:bg-lavender">
            <span className="font-display font-bold text-xs text-paper dark:text-indigo">YT</span>
          </span>
          <span className="font-display font-semibold text-sm">{profile.name}</span>
        </NavLink>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          className="w-9 h-9 flex items-center justify-center rounded-lg border border-violet/20 dark:border-lavender/15 text-indigo dark:text-lavender"
        >
          <Menu size={18} />
        </button>
      </header>

      {/* Slide-in panel */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-ink/50 backdrop-blur-sm z-40"
              aria-hidden="true"
            />
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              className="fixed top-0 right-0 h-screen w-[78%] max-w-xs z-50 bg-paper dark:bg-ink border-l border-violet/15 dark:border-lavender/10 flex flex-col justify-between"
              aria-label="Mobile"
            >
              <div>
                <div className="flex items-center justify-between px-6 pt-6 pb-4">
                  <span className="section-label">Navigate</span>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close menu"
                    className="w-9 h-9 flex items-center justify-center rounded-lg border border-violet/20 dark:border-lavender/15 text-indigo dark:text-lavender"
                  >
                    <X size={18} />
                  </button>
                </div>
                <div className="flex flex-col px-4 gap-1">
                  {navLinks.map(({ to, label, icon: Icon }, i) => (
                    <motion.div
                      key={to}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * i + 0.1 }}
                    >
                      <NavLink
                        to={to}
                        end={to === '/'}
                        className={({ isActive }) =>
                          `flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium transition-colors ${
                            isActive
                              ? 'bg-violet/10 dark:bg-lavender/10 text-indigo dark:text-lavender'
                              : 'text-violet/70 dark:text-slate/80'
                          }`
                        }
                      >
                        <Icon size={17} />
                        <span>{label}</span>
                      </NavLink>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="px-6 pb-8 flex flex-col gap-5">
                <div className="flex items-center gap-3">
                  <a href={`mailto:${profile.email}`} aria-label="Email" className="w-9 h-9 rounded-lg flex items-center justify-center border border-violet/20 dark:border-lavender/15 text-violet dark:text-slate">
                    <Mail size={15} />
                  </a>
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="w-9 h-9 rounded-lg flex items-center justify-center border border-violet/20 dark:border-lavender/15 text-violet dark:text-slate">
                    <Github size={15} />
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-9 h-9 rounded-lg flex items-center justify-center border border-violet/20 dark:border-lavender/15 text-violet dark:text-slate">
                    <Linkedin size={15} />
                  </a>
                </div>
                <div className="flex items-center justify-between">
                  <span className="section-label">Theme</span>
                  <ThemeToggle />
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
