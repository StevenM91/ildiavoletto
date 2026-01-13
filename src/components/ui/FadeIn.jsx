'use client';

import { motion } from 'framer-motion';

export default function FadeIn({
  children,
  duration = 0.5,
  delay = 0,
  direction = 'up',
}) {
  const directions = {
    up: { initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 } },
    down: { initial: { opacity: 0, y: -30 }, animate: { opacity: 1, y: 0 } },
    left: { initial: { opacity: 0, x: -30 }, animate: { opacity: 1, x: 0 } },
    right: { initial: { opacity: 0, x: 30 }, animate: { opacity: 1, x: 0 } },
  };

  const { initial, animate } = directions[direction];

  return (
    <motion.div
      initial={initial}
      whileInView={animate}
      transition={{ duration, delay }}
      viewport={{ once: true }}
    >
      {children}
    </motion.div>
  );
}
