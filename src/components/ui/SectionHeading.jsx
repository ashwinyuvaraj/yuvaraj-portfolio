import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}
    >
      {eyebrow && <p className="section-label mb-3">{eyebrow}</p>}
      <h2 className="text-3xl sm:text-4xl font-display font-semibold tracking-tight text-indigo dark:text-paper">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-violet/80 dark:text-slate/90 leading-relaxed">{description}</p>
      )}
    </motion.div>
  );
}
