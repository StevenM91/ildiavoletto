'use client';

import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import CategoryTabs from '@/components/sections/CategoryTabs';
import { sanitizeUrl } from '@/utils/security';
import styles from '../lacarte.module.css';

export default function CategoryContent({ category }) {
  const [isImageExpanded, setIsImageExpanded] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const scrollAreaRef = useRef(null);
  const dragOrigin = useRef({ x: 0, y: 0, scrollLeft: 0, scrollTop: 0 });

  const clampZoom = (value) => Math.min(3, Math.max(1, value));

  const changeZoom = (delta) => {
    setZoom((prev) => clampZoom(prev + delta));
  };

  const closeModal = () => {
    setIsImageExpanded(false);
    setZoom(1);
    setIsDragging(false);
  };

  const zoomButtonStyle = {
    backgroundColor: 'rgba(0,0,0,0.65)',
    color: 'white',
    border: '1px solid rgba(255,255,255,0.25)',
    borderRadius: '8px',
    width: '42px',
    height: '38px',
    fontSize: '16px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backdropFilter: 'blur(6px)',
  };

  const handlePointerDown = (e) => {
    if (!scrollAreaRef.current || zoom <= 1) return;
    setIsDragging(true);
    dragOrigin.current = {
      x: e.clientX,
      y: e.clientY,
      scrollLeft: scrollAreaRef.current.scrollLeft,
      scrollTop: scrollAreaRef.current.scrollTop,
    };
  };

  const handlePointerMove = (e) => {
    if (!isDragging || !scrollAreaRef.current || zoom <= 1) return;
    const dx = e.clientX - dragOrigin.current.x;
    const dy = e.clientY - dragOrigin.current.y;
    scrollAreaRef.current.scrollLeft = dragOrigin.current.scrollLeft - dx;
    scrollAreaRef.current.scrollTop = dragOrigin.current.scrollTop - dy;
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  if (!category) {
    return (
      <main style={{ padding: '2rem', textAlign: 'center' }}>
        <h1>Catégorie non trouvée</h1>
      </main>
    );
  }

  return (
    <>
      <CategoryTabs />
      <main className={styles.main}>
        <div className={styles.container}>
          {/* Page Heading */}
          <motion.div
            className={styles.header}
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ 
              type: 'spring',
              stiffness: 100,
              damping: 20,
              duration: 0.8 
            }}
          >
            <h1>{category.title}</h1>
          </motion.div>

          {/* Image Display - Clickable */}
          <div
            className={styles.imageContainer}
            onClick={() => {
              setZoom(1);
              setIsImageExpanded(true);
            }}
            style={{ cursor: 'pointer' }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ 
                type: 'spring',
                stiffness: 100,
                damping: 20,
                delay: 0.2 
              }}
              whileHover={{ scale: 1.05 }}
            >
              <Image
                src={category.image}
                alt={category.title}
                width={800}
                height={600}
                style={{
                  width: '100%',
                  height: 'auto',
                  borderRadius: '12px',
                  boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)',
                }}
                priority
              />
            </motion.div>
          </div>

          {/* Expanded Image Modal */}
          <AnimatePresence>
            {isImageExpanded && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closeModal}
                style={{
                  position: 'fixed',
                  inset: 0,
                  backgroundColor: 'rgba(0, 0, 0, 0.75)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '32px',
                  boxSizing: 'border-box',
                  zIndex: 1000,
                }}
              >
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  onClick={(e) => e.stopPropagation()}
                  style={{
                    position: 'relative',
                    width: 'min(90vw, 900px)',
                    maxHeight: '85vh',
                    backgroundColor: '#0f0f0f',
                    borderRadius: '12px',
                    overflow: 'auto',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.35)',
                  }}
                >
                  <div
                    onWheel={(e) => {
                      if (e.ctrlKey || e.metaKey) {
                        e.preventDefault();
                        const step = e.deltaY > 0 ? -0.1 : 0.1;
                        changeZoom(step);
                      }
                    }}
                    onDoubleClick={() => setZoom((prev) => (prev > 1 ? 1 : 2))}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerLeave={handlePointerUp}
                    style={{
                      width: '100%',
                      height: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      overflow: 'auto',
                      cursor: zoom > 1 ? (isDragging ? 'grabbing' : 'grab') : 'zoom-in',
                      touchAction: 'none',
                    }}
                    ref={scrollAreaRef}
                  >
                    <div
                      style={{
                        width: `${zoom * 100}%`,
                        maxWidth: 'none',
                        minWidth: '100%',
                        transition: 'width 120ms ease-out',
                        maxHeight: 'none',
                        display: 'inline-block',
                      }}
                    >
                      <Image
                        src={category.image}
                        alt={category.title}
                        width={1200}
                        height={900}
                        style={{
                          width: '100%',
                          height: 'auto',
                          maxHeight: zoom > 1 ? 'none' : '80vh',
                          objectFit: 'contain',
                          display: 'block',
                        }}
                      />
                    </div>
                  </div>

                  <div
                    style={{
                      position: 'absolute',
                      bottom: '12px',
                      right: '12px',
                      display: 'flex',
                      gap: '8px',
                    }}
                  >
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => changeZoom(0.15)}
                      style={zoomButtonStyle}
                      aria-label="Zoom avant"
                    >
                      +
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => changeZoom(-0.15)}
                      style={zoomButtonStyle}
                      aria-label="Zoom arrière"
                    >
                      −
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setZoom(1)}
                      style={zoomButtonStyle}
                      aria-label="Réinitialiser le zoom"
                    >
                      1x
                    </motion.button>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={closeModal}
                    style={{
                      position: 'absolute',
                      top: '12px',
                      right: '12px',
                      backgroundColor: 'rgba(0,0,0,0.6)',
                      color: 'white',
                      border: '1px solid rgba(255,255,255,0.2)',
                      borderRadius: '50%',
                      width: '38px',
                      height: '38px',
                      fontSize: '22px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 'bold',
                      backdropFilter: 'blur(6px)',
                    }}
                  >
                    ✕
                  </motion.button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Single Card for Category */}
          <motion.div
            className={styles.grid}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              type: 'spring',
              stiffness: 120,
              damping: 18,
              delay: 0.3 
            }}
            style={{ maxWidth: '400px', margin: '0 auto', gridTemplateColumns: '1fr' }}
          >
            <motion.a
              href={sanitizeUrl(category.pdf)}
              target="_blank"
              rel="noopener noreferrer"
              download
              className={styles.card}
              initial={{ opacity: 0, y: 50, rotateX: 10 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ 
                type: 'spring',
                stiffness: 120,
                damping: 18,
                delay: 0.4 
              }}
              whileHover={{ 
                y: -12, 
                scale: 1.02,
                rotateX: -2,
                transition: { 
                  type: 'spring', 
                  stiffness: 300, 
                  damping: 20 
                }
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
                    damping: 15 
                  }
                }}
              >
                <span className="material-symbols-outlined">{category.materialIcon}</span>
              </motion.div>

              {/* Text Content */}
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{category.title}</h3>
                <p className={styles.cardDescription}>{category.description}</p>
              </div>

              {/* CTA Button */}
              <motion.button
                className={styles.cardCTA}
                whileHover={{ 
                  scale: 1.05, 
                  y: -2,
                  boxShadow: '0 12px 28px rgba(223, 155, 38, 0.45)',
                  transition: { type: 'spring', stiffness: 400, damping: 15 }
                }}
                whileTap={{ scale: 0.95, y: 0 }}
              >
                <span>Télécharger le menu</span>
                <motion.span 
                  className="material-symbols-outlined" 
                  style={{ fontSize: '18px' }}
                  whileHover={{ y: 2 }}
                >
                  download
                </motion.span>
              </motion.button>
            </motion.a>
          </motion.div>
        </div>
      </main>
    </>
  );
}
