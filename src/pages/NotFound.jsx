import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, RadioTower } from 'lucide-react';
import SignalTrace from '../components/ui/SignalTrace';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-md"
      >
        <RadioTower size={28} className="mx-auto text-violet dark:text-lavender mb-4" />
        <p className="section-label mb-3">Signal lost</p>
        <h1 className="text-6xl font-display font-bold text-indigo dark:text-paper">404</h1>
        <SignalTrace className="w-48 h-12 mx-auto my-6 text-violet/40 dark:text-lavender/30" />
        <p className="text-violet/80 dark:text-slate/85">
          This page didn't respond. It may have been moved, renamed, or never connected.
        </p>
        <Link to="/" className="btn-primary mt-8">
          <Home size={16} /> Back to base
        </Link>
      </motion.div>
    </div>
  );
}
