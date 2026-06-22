import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import { achievements } from '../data/portfolio';

export default function Achievements() {
  return (
    <div className="container-page py-24 lg:py-28">
      <SectionHeading
        eyebrow="Recognition"
        title="Achievements"
        description="Moments where the work reached beyond the workbench."
      />

      <div className="mt-12 space-y-5">
        {achievements.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="glass-panel p-7 flex items-start gap-5"
          >
            <span className="w-12 h-12 rounded-xl bg-violet/10 dark:bg-lavender/10 flex items-center justify-center text-violet dark:text-lavender shrink-0">
              <Trophy size={21} />
            </span>
            <div>
              <h3 className="font-display font-semibold text-lg">{item.title}</h3>
              <p className="text-sm text-violet/80 dark:text-slate/85 mt-2 leading-relaxed">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
