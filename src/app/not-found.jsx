'use client';

import Link from 'next/link';
import styles from './not-found.module.css';

export default function NotFound() {
  return (
    <main className={styles.main}>
      {/* Subtle Background Pattern */}
      <div className={styles.backgroundPattern} />

      {/* Central Card */}
      <div className={styles.card}>
        
        {/* Decorative Icon */}
        <div className={styles.decorativeIcon}>
          🍝
        </div>

        {/* Error Code */}
        <h1 className={styles.errorCode}>
          404
        </h1>

        {/* Message */}
        <div className={styles.messageContainer}>
          <h2>Oups ! Page introuvable</h2>
          <p>
            Il semble que ce plat ne soit plus à la carte. 
            <br className="hidden sm:block" />
            Peut-être préférez-vous consulter nos suggestions ?
          </p>
        </div>

        {/* Divider */}
        <div className={styles.divider} />

        {/* Action Buttons */}
        <div className={styles.buttonsContainer}>
          <Link 
            href="/"
            className={styles.primaryButton}
          >
            <svg className={styles.buttonIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Retour à l'accueil
          </Link>
          <Link 
            href="/lacarte"
            className={styles.secondaryButton}
          >
            <span>🍽️</span>
            Voir la carte
          </Link>
        </div>

        {/* Help Link */}
        <p className={styles.helpText}>
          Besoin d'aide ? 
          <Link href="/contact" className={styles.helpLink}>
            Contactez-nous
          </Link>
        </p>
      </div>
    </main>
  );
}
