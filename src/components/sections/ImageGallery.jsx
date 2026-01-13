'use client';

import styles from './ImageGallery.module.css';

export default function ImageGallery() {
  const images = [
    { src: '/antipasti.webp', alt: 'Antipasti italiens frais' },
    { src: '/pasta.webp', alt: 'Pasta fraîche maison' },
    { src: '/secondi.webp', alt: 'Plats secondi' },
    { src: '/dessert.webp', alt: 'Desserts italiens' },
  ];

  return (
    <section className={styles.gallery}>
      {images.map((image, idx) => (
        <div key={idx} className={styles.imageWrapper}>
          <img
            src={image.src}
            alt={image.alt}
            className={styles.image}
            loading="lazy"
            decoding="async"
          />
        </div>
      ))}
    </section>
  );
}
