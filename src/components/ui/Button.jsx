'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import styles from './Button.module.css';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  disabled = false,
  href,
  ...props
}) {
  const buttonVariants = {
    hover: {
      scale: 1.05,
      boxShadow: 'var(--shadow-lg)',
    },
    tap: {
      scale: 0.95,
    },
  };

  const buttonClass = `${styles.button} ${styles[variant]} ${styles[size]}`;

  if (href) {
    return (
      <Link href={href}>
        <motion.div
          className={buttonClass}
          variants={buttonVariants}
          whileHover="hover"
          whileTap="tap"
          {...props}
        >
          {children}
        </motion.div>
      </Link>
    );
  }

  return (
    <motion.button
      className={buttonClass}
      onClick={onClick}
      disabled={disabled}
      variants={buttonVariants}
      whileHover="hover"
      whileTap="tap"
      {...props}
    >
      {children}
    </motion.button>
  );
}
