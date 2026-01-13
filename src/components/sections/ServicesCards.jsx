'use client';

import { motion } from 'framer-motion';
import styles from './ServicesCards.module.css';

export default function ServicesCards() {
  const services = [
    {
      icon: '🍽️',
      title: 'La carte',
      description: 'Explorez notre sélection complète de plats italiens authentiques.',
      cta: 'Voir la carte',
      href: '/lacarte',
    },
    {
      icon: '🛍️',
      title: 'À emporter',
      description: 'Savourez nos spécialités à emporter. Qualité garantie, commandez dès maintenant.',
      cta: 'Commander',
      href: '#',
    },
    {
      icon: '🕐',
      title: 'Horaires',
      description: 'Mardi - Dimanche',
      details: 'Mardi - Vendredi : 11h30 - 14h00 · 18h30 - 22h00 | Samedi : 11h30 - 14h00 · 18h30 - 22h30 | Dimanche : 10h00 - 14h30',
      cta: 'Réserver',
      href: '/contact',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
    whileHover: {
      y: -8,
      boxShadow: '0 20px 40px rgba(223, 155, 38, 0.15)',
    },
  };

  const headerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className={styles.section}>
      <motion.div
        className={styles.header}
        variants={headerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        <motion.h2
          animate={{ color: ['var(--color-bronze)', 'var(--color-bronze-light)', 'var(--color-bronze)'] }}
          transition={{ duration: 6, repeat: Infinity }}
        >
          Nos Services
        </motion.h2>
        <motion.div
          className={styles.divider}
          initial={{ width: 0 }}
          whileInView={{ width: 64 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        />
      </motion.div>

      <motion.div
        className={styles.grid}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {services.map((service, idx) => (
          <motion.div
            key={idx}
            className={styles.card}
            variants={cardVariants}
            whileHover="whileHover"
          >
            <motion.div
              className={styles.iconBg}
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <span className={styles.icon}>{service.icon}</span>
            </motion.div>

            <div className={styles.cardContent}>
              <motion.h3
                initial={{ color: 'var(--color-white)' }}
                whileHover={{ color: 'var(--color-bronze)' }}
                transition={{ duration: 0.3 }}
              >
                {service.title}
              </motion.h3>
              <p>{service.description}</p>
              {service.details && <p className={styles.details}>{service.details}</p>}

              <motion.a
                href={service.href}
                className={styles.cta}
                whileHover={{ x: 4 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                {service.cta}{' '}
                <motion.span
                  animate={{ x: [0, 3, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </motion.a>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
