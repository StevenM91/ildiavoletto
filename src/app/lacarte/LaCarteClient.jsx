'use client';

import { motion, LazyMotion, domAnimation } from 'framer-motion';
import dynamic from 'next/dynamic';
import styles from './lacarte.module.css';

// Lazy load CategoryTabs
const CategoryTabs = dynamic(() => import('@/components/sections/CategoryTabs'), {
  loading: () => <div style={{ minHeight: '200px' }} />,
});

export default function LaCarteClient() {
  const categories = [
    {
      slug: 'entrees',
      title: 'Entrées',
      materialIcon: 'tapas',
      description: 'Pour commencer : Burrata des Pouilles, charcuteries fines et légumes marinés',
      image: '/antipasti.webp',
    },
    {
      slug: 'pasta',
      title: 'Pasta',
      materialIcon: 'dinner_dining',
      description: 'Pâtes artisanales faites maison chaque matin. Recettes classiques et de saison',
      image: '/pasta.webp',
    },
    {
      slug: 'secondi',
      title: 'Secondi',
      materialIcon: 'restaurant_menu',
      description: "Sélection premium de viandes et poissons cuisinés à l'italienne",
      image: '/secondi.webp',
    },
    {
      slug: 'desserts',
      title: 'Desserts',
      materialIcon: 'icecream',
      description: 'La touche sucrée indispensable : Tiramisu classique, Panna Cotta et glaces',
      image: '/dessert.webp',
    },
    {
      slug: 'boissons',
      title: 'Boissons',
      materialIcon: 'local_bar',
      description: 'Cocktails signature, Spritz variés, bières artisanales et softs italiens',
      image: '/Boissons.webp',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      scale: 0.9,
      rotateX: 10,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      rotateX: 0,
      transition: {
        type: 'spring',
        stiffness: 120,
        damping: 18,
        mass: 0.8,
      },
    },
  };

  return (
    <>
      <CategoryTabs />
      <main className={styles.main}>
        <div className={styles.container}>
          {/* Page Heading */}
          <motion.div
            className={styles.header}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1>La Carte</h1>
            <div className={styles.headerSubtitle}>
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>picture_as_pdf</span>
              <span>Menus officiels fournis en PDF</span>
            </div>
          </motion.div>

          {/* Grid of Cards */}
          <motion.div
            className={styles.grid}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {categories.map((cat) => (
              <motion.a
                key={cat.slug}
                href={`/lacarte/${cat.slug}`}
                className={styles.card}
                variants={cardVariants}
                whileHover={{
                  y: -12,
                  scale: 1.02,
                  rotateX: -2,
                  transition: {
                    type: 'spring',
                    stiffness: 300,
                    damping: 20,
                  },
                }}
                whileTap={{ scale: 0.98 }}
              >
                <div className={styles.cardGradient}></div>

                {/* Icon Container */}
                <motion.div
                  className={styles.cardIcon}
                  whileHover={{
                    scale: 1.15,
                    rotate: 5,
                    transition: {
                      type: 'spring',
                      stiffness: 400,
                      damping: 15,
                    },
                  }}
                >
                  <span className="material-symbols-outlined">{cat.materialIcon}</span>
                </motion.div>

                {/* Text Content */}
                <div className={styles.cardContent}>
                  <h3 className={styles.cardTitle}>{cat.title}</h3>
                  <p className={styles.cardDescription}>{cat.description}</p>
                </div>

                {/* CTA Button */}
                <motion.button
                  className={styles.cardCTA}
                  whileHover={{
                    scale: 1.05,
                    y: -2,
                    boxShadow: '0 12px 28px rgba(223, 155, 38, 0.45)',
                    transition: { type: 'spring', stiffness: 400, damping: 15 },
                  }}
                  whileTap={{ scale: 0.95, y: 0 }}
                >
                  <span className="material-symbols-outlined">arrow_forward</span>
                </motion.button>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </main>
    </>
  );
}
