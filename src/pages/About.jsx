import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import { profile, education, timeline } from '../data/portfolio';

export default function About() {
  return (
    <div className="container-page py-24 lg:py-28">
      <SectionHeading eyebrow="About" title="The engineer behind the boards" />

      <div className="grid lg:grid-cols-3 gap-12 mt-12">
        <div className="lg:col-span-2 space-y-5 text-violet/85 dark:text-slate/90 leading-relaxed">
          <p>{profile.summary}</p>
          <p>{profile.longSummary}</p>
          <p>
            What draws me to this intersection of AI and IoT is the moment a model's prediction
            becomes a physical action — a boat changing course, a bin opening its correct
            compartment, a valve closing before water is wasted. I care about systems that work
            outside the lab, on real hardware, in unreliable conditions.
          </p>
        </div>

        {/* Education card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-panel p-6 h-fit"
        >
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-lg bg-violet/10 dark:bg-lavender/10 flex items-center justify-center text-violet dark:text-lavender">
              <GraduationCap size={19} />
            </span>
            <p className="section-label">Education</p>
          </div>
          <h3 className="font-display font-semibold text-lg mt-4">{education.degree}</h3>
          <p className="text-sm text-violet/75 dark:text-slate/80 mt-1">{education.institution}</p>
          <div className="flex items-center justify-between mt-5 pt-5 border-t border-violet/10 dark:border-lavender/10">
            <span className="font-mono text-xs text-violet/70 dark:text-slate/70">{education.duration}</span>
            <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-violet/10 dark:bg-lavender/10 text-violet dark:text-lavender">
              CGPA {education.cgpa}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Career timeline */}
      <div className="mt-24">
        <SectionHeading eyebrow="Journey" title="Career timeline" />
        <div className="mt-12 relative pl-8 sm:pl-10">
          <div className="absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-px bg-violet/20 dark:bg-lavender/15" />
          <div className="space-y-10">
            {timeline.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="relative"
              >
                <span className="absolute -left-8 sm:-left-10 top-1.5 w-3.5 h-3.5 rounded-full bg-paper dark:bg-ink border-2 border-violet dark:border-lavender" />
                <p className="font-mono text-xs text-violet dark:text-slate">{item.year}</p>
                <h3 className="font-display font-semibold text-lg mt-1">{item.title}</h3>
                <p className="text-sm text-violet/70 dark:text-slate/70 mt-0.5">{item.org}</p>
                <p className="text-sm text-violet/80 dark:text-slate/85 mt-2 leading-relaxed max-w-xl">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
