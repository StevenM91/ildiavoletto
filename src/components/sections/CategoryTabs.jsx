'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './CategoryTabs.module.css';

export default function CategoryTabs() {
  const pathname = usePathname();

  const categories = [
    { label: 'Entrées', slug: 'entrees' },
    { label: 'Pasta', slug: 'pasta' },
    { label: 'Secondi', slug: 'secondi' },
    { label: 'Desserts', slug: 'desserts' },
    { label: 'Boissons', slug: 'boissons' },
  ];

  const isActive = (slug) => pathname === `/lacarte/${slug}`;

  const tabVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 200,
        damping: 20,
      },
    },
  };

  return (
    <motion.nav
      className={styles.tabs}
      initial="hidden"
      animate="visible"
      variants={tabVariants}
    >
      <div className={styles.container}>
        {categories.map((cat) => (
          <Link key={cat.slug} href={`/lacarte/${cat.slug}`}>
            <motion.div
              className={`${styles.tab} ${isActive(cat.slug) ? styles.active : ''}`}
              whileHover={{ color: 'var(--color-bronze)' }}
              whileTap={{ scale: 0.95 }}
            >
              {cat.label}
            </motion.div>
          </Link>
        ))}
      </div>
    </motion.nav>
  );
}
