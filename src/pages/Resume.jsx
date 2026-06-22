import { motion } from 'framer-motion';
import { Download, FileText } from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import { profile, education, experience, skillGroups } from '../data/portfolio';

export default function Resume() {
  return (
    <div className="container-page py-24 lg:py-28">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <SectionHeading eyebrow="Resume" title="Resume" description="A quick preview, or download the full PDF." />
        <a
          href="/resume/Yuvaraj-T-Resume.pdf"
          download
          className="btn-primary shrink-0"
        >
          <Download size={16} /> Download Resume
        </a>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mt-12 glass-panel p-8 sm:p-12 max-w-3xl"
      >
        <div className="flex items-center gap-3 mb-8 pb-8 border-b border-violet/10 dark:border-lavender/10">
          <span className="w-12 h-12 rounded-xl bg-indigo dark:bg-lavender flex items-center justify-center text-paper dark:text-indigo font-display font-bold">
            YT
          </span>
          <div>
            <h2 className="font-display font-semibold text-2xl">{profile.name}</h2>
            <p className="text-violet dark:text-slate text-sm">{profile.title}</p>
            <p className="font-mono text-xs text-violet/60 dark:text-slate/60 mt-1">{profile.email} · {profile.phone}</p>
          </div>
        </div>

        <section className="mb-8">
          <p className="section-label mb-2">Summary</p>
          <p className="text-sm text-violet/85 dark:text-slate/90 leading-relaxed">{profile.summary}</p>
        </section>

        <section className="mb-8">
          <p className="section-label mb-2">Education</p>
          <p className="font-medium text-sm">{education.degree}</p>
          <p className="text-sm text-violet/70 dark:text-slate/70">{education.institution} · {education.duration} · CGPA {education.cgpa}</p>
        </section>

        <section className="mb-8">
          <p className="section-label mb-3">Experience</p>
          <div className="space-y-4">
            {experience.map((job) => (
              <div key={job.company}>
                <p className="font-medium text-sm">{job.role} — {job.company}</p>
                <ul className="mt-1 space-y-0.5">
                  {job.points.slice(0, 2).map((p) => (
                    <li key={p} className="text-xs text-violet/75 dark:text-slate/80">· {p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <p className="section-label mb-3">Core Skills</p>
          <div className="flex flex-wrap gap-2">
            {skillGroups.flatMap((g) => g.skills).slice(0, 14).map((s) => (
              <span key={s} className="chip">{s}</span>
            ))}
          </div>
        </section>
      </motion.div>

      <div className="mt-6 flex items-center gap-2 text-xs text-violet/60 dark:text-slate/60 font-mono">
        <FileText size={13} />
        
      </div>
    </div>
  );
}
