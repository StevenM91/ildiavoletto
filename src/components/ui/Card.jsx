'use client';

import { motion } from 'framer-motion';
import styles from './Card.module.css';

export default function Card({
  children,
  variant = 'default',
  hover = true,
  ...props
}) {
  const cardVariants = {
    hover: {
      y: -5,
      boxShadow: 'var(--shadow-lg)',
    },
  };

  return (
    <motion.div
      className={`${styles.card} ${styles[variant]}`}
      variants={hover ? cardVariants : {}}
      whileHover={hover ? 'hover' : {}}
      {...props}
    >
      {children}
    </motion.div>
  );
}
