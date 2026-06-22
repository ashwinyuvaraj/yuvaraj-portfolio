import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2 } from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import { experience } from '../data/portfolio';

export default function Experience() {
  return (
    <div className="container-page py-24 lg:py-28">
      <SectionHeading
        eyebrow="Track record"
        title="Experience"
        description="Roles that combined hands-on engineering with the discipline of operating real programs."
      />

      <div className="mt-12 space-y-6">
        {experience.map((job, i) => (
          <motion.div
            key={job.company}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="glass-panel p-7 sm:p-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-lg bg-violet/10 dark:bg-lavender/10 flex items-center justify-center text-violet dark:text-lavender shrink-0">
                  <Briefcase size={19} />
                </span>
                <div>
                  <h3 className="font-display font-semibold text-lg">{job.role}</h3>
                  <p className="text-sm text-violet dark:text-slate">{job.company}</p>
                </div>
              </div>
            </div>
            <ul className="mt-6 grid sm:grid-cols-2 gap-x-6 gap-y-3">
              {job.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-violet/85 dark:text-slate/90">
                  <CheckCircle2 size={15} className="text-violet dark:text-lavender mt-0.5 shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
