import { motion } from 'framer-motion';
import { Code2, Globe, BrainCircuit, Cpu, Database, Wrench } from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import { skillGroups } from '../data/portfolio';

const icons = {
  Programming: Code2,
  Web: Globe,
  'AI & ML': BrainCircuit,
  'Embedded Systems & IoT': Cpu,
  Database: Database,
  Tools: Wrench,
};

export default function Skills() {
  return (
    <div className="container-page py-24 lg:py-28">
      <SectionHeading
        eyebrow="Capabilities"
        title="Skills & toolkit"
        description="From model training to soldering the board it runs on — the full stack of building intelligent physical systems."
      />

      <div className="grid sm:grid-cols-2 gap-6 mt-12">
        {skillGroups.map((group, gi) => {
          const Icon = icons[group.category] || Code2;
          return (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: gi * 0.06 }}
              className="glass-panel p-6"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="w-10 h-10 rounded-lg bg-violet/10 dark:bg-lavender/10 flex items-center justify-center text-violet dark:text-lavender">
                  <Icon size={19} />
                </span>
                <h3 className="font-display font-semibold text-lg">{group.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {group.skills.map((skill, si) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: gi * 0.06 + si * 0.03 }}
                    whileHover={{ y: -2 }}
                    className="chip cursor-default hover:border-violet hover:text-indigo dark:hover:text-paper hover:bg-violet/10 dark:hover:bg-lavender/10 transition-colors"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
