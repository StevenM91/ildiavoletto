'use client';

import { motion } from 'framer-motion';
import styles from './contact.module.css';

export default function ContactClient() {
  const contactCards = [
    {
      icon: 'call',
      title: 'Téléphone',
      content: '+33 (0) 7 49 76 69 15',
      detail: 'Disponible de 10h à 20h',
      ctaText: 'Appeler',
      ctaHref: 'tel:+33749766915',
      ctaStyle: 'primary',
    },
    {
      icon: 'mail',
      title: 'Email',
      content: 'contact@diavoletto.fr',
      detail: 'Réponse sous 24h',
      ctaText: 'Envoyer un message',
      ctaHref: 'mailto:contact@diavoletto.fr',
      ctaStyle: 'link',
    },
    {
      icon: 'schedule',
      title: 'Horaires',
      schedule: [
        { days: 'Mardi - Vendredi', hours: ['11h30 - 14h00', '18h30 - 22h00'] },
        { days: 'Samedi', hours: ['11h30 - 14h00', '18h30 - 22h30'] },
        { days: 'Dimanche', hours: ['10h00 - 14h30'] },
      ],
    },
    {
      icon: 'location_on',
      title: 'Adresse',
      content: '45 rue Isambard',
      detail: '27530 Ézy-sur-Eure, France',
      ctaText: 'Itinéraire',
      ctaHref: 'https://maps.app.goo.gl/MSY4DAAYxrs5vsZm9',
      ctaStyle: 'secondary',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 60,
      scale: 0.9,
      rotateX: 15,
      filter: 'blur(10px)',
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      rotateX: 0,
      filter: 'blur(0px)',
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 20,
        mass: 1,
      },
    },
  };

  return (
    <main className={styles.main}>
      {/* Hero Section */}
      <motion.section
        className={styles.hero}
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          type: 'spring',
          stiffness: 80,
          damping: 20,
          duration: 1,
        }}
      >
        <motion.p
          className={styles.heroSubtitle}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Nous Contacter
        </motion.p>
        <motion.h1
          className={styles.heroTitle}
          initial={{ opacity: 0, y: 30, letterSpacing: '10px' }}
          animate={{ opacity: 1, y: 0, letterSpacing: '-2px' }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
        >
          Contact
        </motion.h1>
      </motion.section>

      {/* Contact Cards Grid */}
      <section className={styles.cardsSection}>
        <motion.div
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {contactCards.map((card, index) => (
            <motion.div
              key={index}
              className={styles.card}
              variants={cardVariants}
              whileHover={{
                y: -12,
                scale: 1.03,
                rotateX: -3,
                transition: {
                  type: 'spring',
                  stiffness: 300,
                  damping: 20,
                },
              }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Icon */}
              <motion.div
                className={styles.cardIcon}
                whileHover={{
                  scale: 1.2,
                  rotate: [0, -10, 10, -10, 0],
                  transition: {
                    duration: 0.6,
                    ease: 'easeInOut',
                  },
                }}
              >
                <span className="material-symbols-outlined">{card.icon}</span>
              </motion.div>

              {/* Content */}
              <div className={styles.cardContent}>
                <h2 className={styles.cardTitle}>{card.title}</h2>

                {card.schedule ? (
                  <ul className={styles.schedule}>
                    {card.schedule.map((item, i) => (
                      <li key={i} className={styles.scheduleItem}>
                        <span className={styles.scheduleDays}>{item.days}</span>
                        <div className={styles.scheduleHours}>
                          {item.hours.map((hour, j) => (
                            <span key={j} className={styles.scheduleHour}>{hour}</span>
                          ))}
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <>
                    <p className={styles.cardText}>{card.content}</p>
                    {card.detail && <p className={styles.cardDetail}>{card.detail}</p>}
                  </>
                )}
              </div>

              {/* CTA Button */}
              {card.ctaText && (
                <motion.a
                  href={card.ctaHref}
                  target={card.ctaHref.startsWith('http') ? '_blank' : undefined}
                  rel={card.ctaHref.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className={`${styles.cardCTA} ${styles[card.ctaStyle]}`}
                  whileHover={{
                    scale: 1.05,
                    y: -3,
                    boxShadow:
                      card.ctaStyle === 'primary'
                        ? '0 16px 36px rgba(223, 155, 38, 0.5)'
                        : '0 12px 28px rgba(0, 0, 0, 0.15)',
                    transition: {
                      type: 'spring',
                      stiffness: 400,
                      damping: 15,
                    },
                  }}
                  whileTap={{ scale: 0.95, y: 0 }}
                >
                  <span>{card.ctaText}</span>
                  <motion.span
                    className="material-symbols-outlined"
                    whileHover={{
                      x: card.ctaStyle === 'link' ? 5 : 0,
                      rotate: card.ctaStyle === 'link' ? 0 : 15,
                      transition: { duration: 0.3 },
                    }}
                  >
                    {card.ctaStyle === 'link' ? 'arrow_forward' : 'arrow_outward'}
                  </motion.span>
                </motion.a>
              )}
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Map Section */}
      <motion.section
        className={styles.mapSection}
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          type: 'spring',
          stiffness: 80,
          damping: 20,
          delay: 0.6,
        }}
      >
        <motion.div
          className={styles.mapContainer}
          whileHover={{ scale: 1.01 }}
          transition={{ duration: 0.3 }}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2622.5!2d1.419!3d48.867!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDjCsDUyJzAxLjIiTiAxwrAyNScwOC40IkU!5e0!3m2!1sfr!2sfr!4v1234567890"
            className={styles.map}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Carte Il Diavoletto"
          />

          {/* Map Overlay Card */}
          <motion.div
            className={styles.mapCard}
            initial={{ opacity: 0, x: -30, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{
              type: 'spring',
              stiffness: 120,
              damping: 20,
              delay: 0.9,
            }}
            whileHover={{
              scale: 1.05,
              transition: { type: 'spring', stiffness: 400, damping: 15 },
            }}
          >
            <div className={styles.mapCardIcon}>
              <span className="material-symbols-outlined">restaurant</span>
            </div>
            <div>
              <p className={styles.mapCardTitle}>Il Diavoletto</p>
              <p className={styles.mapCardAddress}>45 rue Isambard, Ézy-sur-Eure</p>
            </div>
          </motion.div>
        </motion.div>
      </motion.section>
    </main>
  );
}
