import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, ExternalLink } from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import { projects } from '../data/portfolio';

const categories = ['All', ...new Set(projects.map((p) => p.category))];

export default function Projects() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesCategory = category === 'All' || p.category === category;
      const haystack = `${p.title} ${p.subtitle} ${p.tech.join(' ')}`.toLowerCase();
      const matchesQuery = haystack.includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <div className="container-page py-24 lg:py-28">
      <SectionHeading
        eyebrow="Work"
        title="Projects"
        description="Four systems where perception meets hardware — built, tested, and in one case, presented to Tamil Nadu's startup ecosystem."
      />

      {/* Search + filters */}
      <div className="mt-10 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-violet/50 dark:text-slate/50" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects or tech..."
            aria-label="Search projects"
            className="w-full pl-10 pr-4 py-2.5 rounded-full bg-violet/5 dark:bg-lavender/5 border border-violet/20 dark:border-lavender/15 text-sm placeholder:text-violet/50 dark:placeholder:text-slate/50 focus:outline-none focus:border-violet/60 dark:focus:border-lavender/40 transition-colors"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-mono transition-colors ${
                category === cat
                  ? 'bg-indigo dark:bg-lavender text-paper dark:text-indigo'
                  : 'border border-violet/25 dark:border-lavender/20 text-violet dark:text-slate hover:border-violet/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div className="mt-10 grid sm:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="glass-panel p-7 flex flex-col"
            >
              <div className="flex items-center justify-between">
                <p className="section-label">{project.category}</p>
                {project.presented && (
                  <span className="flex items-center gap-1 text-[11px] font-mono text-violet/70 dark:text-slate/70">
                    <MapPin size={12} /> Presented
                  </span>
                )}
              </div>
              <h3 className="font-display font-semibold text-xl mt-3">{project.title}</h3>
              <p className="text-sm text-violet dark:text-slate mt-1">{project.subtitle}</p>
              <p className="text-sm text-violet/80 dark:text-slate/85 mt-4 leading-relaxed">{project.description}</p>

              <div className="mt-5">
                <p className="text-[11px] font-mono uppercase tracking-wider text-violet/60 dark:text-slate/60 mb-2">Features</p>
                <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5">
                  {project.features.map((f) => (
                    <li key={f} className="text-xs text-violet/75 dark:text-slate/80 flex items-start gap-1.5">
                      <span className="node-dot mt-1.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 mt-6">
                {project.tech.map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>

              {project.presented && (
                <p className="mt-5 pt-5 border-t border-violet/10 dark:border-lavender/10 text-xs font-mono text-violet/70 dark:text-slate/70 flex items-center gap-1.5">
                  <ExternalLink size={12} /> {project.presented}
                </p>
              )}
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <p className="text-violet/70 dark:text-slate/70">No projects match "{query}" in {category}.</p>
        </div>
      )}
    </div>
  );
}
