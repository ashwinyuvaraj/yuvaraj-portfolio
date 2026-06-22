import { motion } from 'framer-motion';
import { BadgeCheck } from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import { certifications } from '../data/portfolio';

export default function Certifications() {
  return (
    <div className="container-page py-24 lg:py-28">
      <SectionHeading
        eyebrow="Credentials"
        title="Certifications"
        description="Structured learning that backs the hands-on project work."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
        {certifications.map((cert, i) => (
          <motion.div
            key={cert.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="glass-panel p-6 hover:-translate-y-1 transition-transform duration-300"
          >
            <span className="w-10 h-10 rounded-lg bg-violet/10 dark:bg-lavender/10 flex items-center justify-center text-violet dark:text-lavender">
              <BadgeCheck size={19} />
            </span>
            <h3 className="font-display font-semibold mt-4 leading-snug">{cert.title}</h3>
            <p className="text-sm text-violet/70 dark:text-slate/70 mt-1.5">{cert.issuer}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
