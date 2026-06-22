import { motion } from 'framer-motion';

/**
 * SignalTrace — the site's signature element.
 * An oscilloscope/PCB-trace line that draws itself in, echoing
 * the sensor-signal world this engineer actually works in.
 */
export default function SignalTrace({ className = '', strokeWidth = 2, animate = true, nodeAt = true }) {
  const path = 'M0,40 L60,40 L80,10 L110,70 L140,20 L170,55 L200,40 L260,40 L290,15 L320,40 L400,40';

  return (
    <svg
      viewBox="0 0 400 80"
      className={className}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <motion.path
        d={path}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={animate ? { pathLength: 0, opacity: 0 } : false}
        whileInView={animate ? { pathLength: 1, opacity: 1 } : false}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: 'easeInOut' }}
      />
      {nodeAt && (
        <motion.circle
          cx="290"
          cy="15"
          r="4"
          fill="currentColor"
          initial={animate ? { scale: 0, opacity: 0 } : false}
          whileInView={animate ? { scale: 1, opacity: 1 } : false}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 1.4 }}
        />
      )}
    </svg>
  );
}
