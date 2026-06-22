import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import { navLinks } from './navLinks';
import ThemeToggle from '../ui/ThemeToggle';
import { profile } from '../../data/portfolio';

export default function Sidebar() {
  return (
    <aside className="hidden lg:flex fixed top-0 left-0 h-screen w-64 flex-col justify-between border-r border-violet/15 dark:border-lavender/10 bg-paper/80 dark:bg-ink/80 backdrop-blur-xl z-30">
      <div>
        {/* Identity */}
        <div className="px-7 pt-9 pb-6">
          <NavLink to="/" className="flex items-center gap-2 group">
            <span className="relative flex w-9 h-9 items-center justify-center rounded-lg bg-indigo dark:bg-lavender">
              <span className="font-display font-bold text-sm text-paper dark:text-indigo">YT</span>
            </span>
            <span className="font-display font-semibold text-base tracking-tight group-hover:text-violet transition-colors">
              {profile.name}
            </span>
          </NavLink>
          <p className="section-label mt-3">AI Engineer · IoT Dev</p>
        </div>

        {/* Nav — styled as labeled device ports */}
        <nav className="px-4 flex flex-col gap-1" aria-label="Primary">
          {navLinks.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `group relative flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-violet/10 dark:bg-lavender/10 text-indigo dark:text-lavender'
                    : 'text-violet/70 dark:text-slate/80 hover:bg-violet/5 dark:hover:bg-lavender/5 hover:text-indigo dark:hover:text-lavender'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="sidebar-active-indicator"
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-full bg-indigo dark:bg-lavender"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <Icon size={17} strokeWidth={2} />
                  <span>{label}</span>
                  {isActive && <span className="node-dot ml-auto" />}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Footer */}
      <div className="px-7 pb-7 flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="w-9 h-9 rounded-lg flex items-center justify-center border border-violet/20 dark:border-lavender/15 text-violet dark:text-slate hover:text-indigo dark:hover:text-lavender hover:border-violet/50 transition-colors"
          >
            <Mail size={15} />
          </a>
          <a
            href="https://github.com/ashwinyuvaraj"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-9 h-9 rounded-lg flex items-center justify-center border border-violet/20 dark:border-lavender/15 text-violet dark:text-slate hover:text-indigo dark:hover:text-lavender hover:border-violet/50 transition-colors"
          >
            <Github size={15} />
          </a>
          <a
            href="https://linkedin.com/in/ashwinyuvaraj"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-9 h-9 rounded-lg flex items-center justify-center border border-violet/20 dark:border-lavender/15 text-violet dark:text-slate hover:text-indigo dark:hover:text-lavender hover:border-violet/50 transition-colors"
          >
            <Linkedin size={15} />
          </a>
        </div>
        <div className="flex items-center justify-between">
          <span className="section-label">Theme</span>
          <ThemeToggle />
        </div>
      </div>
    </aside>
  );
}
