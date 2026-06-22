import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Download, MessageCircle, ArrowRight, Boxes, ScanEye, Radio } from 'lucide-react';
import AnimatedBackground from '../components/ui/AnimatedBackground';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import SignalTrace from '../components/ui/SignalTrace';
import SectionHeading from '../components/ui/SectionHeading';
import useTypingEffect from '../hooks/useTypingEffect';
import { profile, stats, projects } from '../data/portfolio';

const roles = ['AI Engineer', 'IoT Developer', 'Computer Vision Builder', 'Embedded Systems Designer'];

const focusAreas = [
  { icon: ScanEye, label: 'Computer Vision', detail: 'CNNs, YOLO, and OpenCV pipelines for real-time perception.' },
  { icon: Boxes, label: 'Embedded Systems', detail: 'ESP32, STM32, and Raspberry Pi hardware brought to life.' },
  { icon: Radio, label: 'Connected Devices', detail: 'LoRa and MQTT networks for off-grid, real-world reliability.' },
];

export default function Home() {
  const typed = useTypingEffect(roles, { pause: 1600 });

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden">
        <AnimatedBackground density={22} />
        <div className="container-page relative z-10 py-24 lg:py-0">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="section-label flex items-center gap-2 mb-6"
          >
            <span className="node-dot" /> Available for opportunities
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold tracking-tight text-indigo dark:text-paper"
          >
            {profile.name}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 h-10 flex items-center"
          >
            <span className="text-xl sm:text-2xl font-mono text-violet dark:text-slate">
              {typed}
              <span className="inline-block w-[2px] h-6 bg-violet dark:bg-lavender ml-1 animate-blink align-middle" />
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 max-w-xl text-violet/85 dark:text-slate/90 leading-relaxed"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link to="/resume" className="btn-primary">
              <Download size={16} /> Download Resume
            </Link>
            <Link to="/contact" className="btn-secondary">
              <MessageCircle size={16} /> Contact Me
            </Link>
          </motion.div>

          {/* Signal trace divider */}
          <div className="mt-14 text-violet/40 dark:text-lavender/30 w-full max-w-md">
            <SignalTrace className="w-full h-10" />
          </div>

          {/* Animated counters */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-xl mt-2">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl sm:text-3xl font-display font-semibold text-indigo dark:text-lavender">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-xs text-violet/70 dark:text-slate/70 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Focus areas */}
      <section className="container-page py-20">
        <SectionHeading
          eyebrow="What I build"
          title="Three domains, one practice"
          description="AI and IoT aren't separate disciplines in my work — they meet at the sensor, where perception becomes action."
        />
        <div className="grid sm:grid-cols-3 gap-6 mt-12">
          {focusAreas.map((area, i) => (
            <motion.div
              key={area.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-panel p-6 hover:-translate-y-1 transition-transform duration-300"
            >
              <area.icon size={22} className="text-violet dark:text-lavender" />
              <h3 className="font-display font-semibold text-lg mt-4">{area.label}</h3>
              <p className="text-sm text-violet/75 dark:text-slate/80 mt-2 leading-relaxed">{area.detail}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured projects */}
      <section className="container-page py-20">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <SectionHeading eyebrow="Selected work" title="A few systems I've built" />
          <Link to="/projects" className="text-sm font-medium text-violet dark:text-lavender inline-flex items-center gap-1.5 hover:gap-2.5 transition-all">
            View all projects <ArrowRight size={15} />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 gap-6 mt-12">
          {projects.slice(0, 2).map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link to="/projects" className="block glass-panel p-7 h-full hover:-translate-y-1 transition-transform duration-300 group">
                <p className="section-label">{project.category}</p>
                <h3 className="font-display font-semibold text-xl mt-3 group-hover:text-violet dark:group-hover:text-lavender transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-violet/75 dark:text-slate/80 mt-2">{project.subtitle}</p>
                <div className="flex flex-wrap gap-2 mt-5">
                  {project.tech.slice(0, 4).map((t) => (
                    <span key={t} className="chip">{t}</span>
                  ))}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
