'use client';

import { motion, LazyMotion, domAnimation } from 'framer-motion';
import Image from 'next/image';
import { Flame, MapPin, Phone, Mail, Facebook, Instagram } from 'lucide-react';
import { sanitizeUrl, sanitizeMailto, sanitizeTel } from '@/utils/security';
import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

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

  const columnVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const menuLinks = [
    { label: 'Entrées', href: '/lacarte/entrees' },
    { label: 'Pasta', href: '/lacarte/pasta' },
    { label: 'Secondi', href: '/lacarte/secondi' },
    { label: 'Desserts', href: '/lacarte/desserts' },
    { label: 'Boissons', href: '/lacarte/boissons' },
  ];

  const infoLinks = [
    { label: 'Réserver', href: '/contact' },
    { label: 'Contact', href: '/contact' },
    { label: 'Mentions légales', href: '/mentions-legales' },
    { label: 'Politique de confidentialité', href: '/politique-de-confidentialite' },
  ];

  const socials = [
    { icon: 'f', label: 'Facebook', href: sanitizeUrl('https://www.facebook.com/profile.php?id=61573018222427') },
    { icon: '📸', label: 'Instagram', href: sanitizeUrl('https://www.instagram.com/diavoletto_ristorante/') },
  ];

  // Sanitize contact URLs
  const googleMapsUrl = sanitizeUrl('https://maps.google.com/?q=45+rue+Isambard,+27530+Ézy-sur-Eure');
  const phoneUrl = sanitizeTel('+33749766915');
  const emailUrl = sanitizeMailto('contact@diavoletto.fr');

  return (
    <motion.footer
      className={styles.footer}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <div className={styles.container}>
        {/* Column 1: Brand */}
        <motion.div className={styles.column} variants={columnVariants}>
          <div className={styles.brand}>
            <div className={styles.logoImageFooter}>
              <Image 
                src="/diavoletto.webp" 
                alt="Il Diavoletto Logo" 
                width={60} 
                height={60}
              />
            </div>
            <h4>IL DIAVOLETTO</h4>
            <p className={styles.tagline}>Restaurant italien</p>
          </div>
        </motion.div>

        {/* Column 2: La Carte */}
        <motion.div className={styles.column} variants={columnVariants}>
          <h5 className={styles.columnTitle}>La Carte</h5>
          <ul className={styles.linksList}>
            {menuLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className={styles.link}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Column 3: Contact */}
        <motion.div className={styles.column} variants={columnVariants}>
          <h5 className={styles.columnTitle}>Contact</h5>
          <ul className={styles.linksList}>
            <li>
              <a
                href={googleMapsUrl}
                className={styles.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MapPin size={16} />
                <span>Adresse</span>
              </a>
            </li>
            <li>
              <a href={phoneUrl} className={styles.link}>
                <Phone size={16} />
                <span>Téléphone</span>
              </a>
            </li>
            <li>
              <a href={emailUrl} className={styles.link}>
                <Mail size={16} />
                <span>Email</span>
              </a>
            </li>
          </ul>
        </motion.div>

        {/* Column 4: Informations */}
        <motion.div className={styles.column} variants={columnVariants}>
          <h5 className={styles.columnTitle}>Informations</h5>
          <ul className={styles.linksList}>
            {infoLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className={styles.link}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Bottom Section */}
      <motion.div
        className={styles.bottom}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className={styles.bottomContent}>
          <p className={styles.copyright}>
            &copy; {currentYear} IL DIAVOLETTO. Tous droits réservés.
          </p>
          <div className={styles.socials}>
            {socials.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                className={styles.social}
                aria-label={social.label}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -4, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                {social.label === 'Facebook' ? <Facebook size={20} /> : <Instagram size={20} />}
              </motion.a>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Mobile CTA */}
      <motion.div
        className={styles.mobileCTA}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        viewport={{ once: true }}
      >
        <motion.a
          href={phoneUrl}
          className={styles.mobileCtaBtn}
          whileTap={{ scale: 0.95 }}
        >
          <Phone size={18} />
          <span>Appeler</span>
        </motion.a>
        <motion.a
          href={googleMapsUrl}
          className={`${styles.mobileCtaBtn} ${styles.secondary}`}
          target="_blank"
          rel="noopener noreferrer"
          whileTap={{ scale: 0.95 }}
        >
          <MapPin size={18} />
          <span>Itinéraire</span>
        </motion.a>
      </motion.div>
    </motion.footer>
  );
}
