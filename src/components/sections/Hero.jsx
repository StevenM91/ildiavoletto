'use client';

import { motion } from 'framer-motion';
import styles from './Hero.module.css';
import { Button } from '../ui';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section className={styles.hero}>
      <motion.div
        className={styles.content}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 variants={itemVariants}>Il Diavoletto</motion.h1>
        <motion.p className={styles.subtitle} variants={itemVariants}>
          L'Authenticité Italienne à Votre Table
        </motion.p>
        <motion.p className={styles.description} variants={itemVariants}>
          Découvrez notre cuisine tradition­nelle préparée avec passion et les meilleures
          matières premières.
        </motion.p>

        <motion.div className={styles.buttons} variants={itemVariants}>
          <Button variant="primary" size="lg" href="/lacarte">
            Voir le Menu
          </Button>
          <Button variant="secondary" size="lg" href="/contact">
            Réserver
          </Button>
        </motion.div>
      </motion.div>

      <motion.div
        className={styles.backgroundAnimation}
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, 5, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: 'reverse',
        }}
      />
    </section>
  );
}
