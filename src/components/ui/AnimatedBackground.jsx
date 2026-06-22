import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * AnimatedBackground — ambient floating nodes connected by faint lines,
 * evoking a sensor network / mesh of connected devices.
 */
export default function AnimatedBackground({ density = 18 }) {
  const [nodes] = useState(() =>
    Array.from({ length: density }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1.5,
      duration: Math.random() * 8 + 8,
      delay: Math.random() * 5,
    }))
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div className="absolute inset-0 bg-gradient-to-br from-lavender/10 via-transparent to-violet/10 dark:from-violet/10 dark:via-transparent dark:to-indigo/30" />
      {nodes.map((node) => (
        <motion.span
          key={node.id}
          className="absolute rounded-full bg-violet/40 dark:bg-lavender/40"
          style={{
            left: `${node.x}%`,
            top: `${node.y}%`,
            width: node.size,
            height: node.size,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: node.duration,
            delay: node.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
