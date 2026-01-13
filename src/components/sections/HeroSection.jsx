'use client';

import styles from './HeroSection.module.css';
import { Button } from '../ui';

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <img
        src="/hero-restaurant.webp"
        alt="Restaurant Il Diavoletto"
        className={styles.background}
        fetchPriority="high"
        loading="eager"
        decoding="async"
      />
      <div className={styles.overlay} />

      <div className={styles.content}>
        <h1 className={styles.title}>IL DIAVOLETTO</h1>
        <p className={styles.subtitle}>Diaboliquement bon</p>
        <div className={styles.buttons}>
          <Button variant="primary" size="lg" href="/lacarte">
            Voir la carte
          </Button>
          <Button variant="secondary" size="lg" href="/contact">
            Réserver une table
          </Button>
        </div>
      </div>
    </section>
  );
}
