'use client';

import { motion } from 'framer-motion';
import styles from './InfoStrip.module.css';

export default function InfoStrip() {
  const infoItems = [
    {
      icon: '📍',
      label: 'Adresse',
      value: '45 rue Isambard, 27530 Ézy-sur-Eure',
    },
    {
      icon: '📞',
      label: 'Téléphone',
      value: '+ 33 (0) 7 49 76 69 15',
    },
    {
      icon: '✉️',
      label: 'Email',
      value: 'contact@diavoletto.fr',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  const iconVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        type: 'spring',
        stiffness: 150,
        damping: 15,
        delay: 0.1,
      },
    },
  };

  return (
    <motion.div
      className={styles.strip}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
    >
      <div className={styles.container}>
        {infoItems.map((item, idx) => (
          <motion.div key={idx} className={styles.item} variants={itemVariants}>
            <motion.span className={styles.icon} variants={iconVariants}>
              {item.icon}
            </motion.span>
            <div className={styles.content}>
              <span className={styles.label}>{item.label}</span>
              <motion.span
                className={styles.value}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                {item.value}
              </motion.span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
