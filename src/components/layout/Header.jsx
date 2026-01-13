'use client';

import { useState, useEffect } from 'react';
import { Phone, Calendar } from 'lucide-react';
import Image from 'next/image';
import { sanitizeTel } from '@/utils/security';
import styles from './Header.module.css';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCarteDropdownOpen, setIsCarteDropdownOpen] = useState(false);

  // Sanitize phone URL once
  const phoneUrl = sanitizeTel('+33749766915');

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMenuOpen]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const navLinks = [
    { label: 'Accueil', href: '/' },
    { 
      label: 'La carte', 
      href: '/lacarte',
      submenu: [
        { label: 'Entrées', href: '/lacarte/entrees' },
        { label: 'Pasta', href: '/lacarte/pasta' },
        { label: 'Secondi', href: '/lacarte/secondi' },
        { label: 'Desserts', href: '/lacarte/desserts' },
        { label: 'Boissons', href: '/lacarte/boissons' },
      ]
    },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* Logo */}
        <div className={styles.logo}>
          <div className={styles.logoImage}>
            <Image 
              src="/diavoletto.webp" 
              alt="Il Diavoletto Logo" 
              width={40} 
              height={40}
              priority
            />
          </div>
          <a href="/" className={styles.title}>
            Il <span className={styles.highlight}>Diavoletto</span>
          </a>
        </div>

        {/* Desktop Navigation */}
        <nav className={styles.desktopNav}>
          {navLinks.map((link) => (
            <div key={link.label} className={styles.navItem}>
              <a
                href={link.href}
                className={styles.navLink}
                onMouseEnter={() => link.submenu && setIsCarteDropdownOpen(true)}
                onMouseLeave={() => link.submenu && setIsCarteDropdownOpen(false)}
              >
                {link.label}
              </a>
              
              {/* Dropdown Menu */}
              {link.submenu && isCarteDropdownOpen && (
                <div
                  className={styles.dropdown}
                  onMouseEnter={() => setIsCarteDropdownOpen(true)}
                  onMouseLeave={() => setIsCarteDropdownOpen(false)}
                >
                  {link.submenu.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className={styles.dropdownItem}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Deskt{phoneUrl}
        <div className={styles.ctaButtons}>
          <a
            href="tel:+33749766915"
            className={styles.ctaButton}
          >
            <Phone size={18} />
            <span>Appeler</span>
          </a>
          <a
            href="/contact"
            className={`${styles.ctaButton} ${styles.primary}`}
          >
            <Calendar size={18} />
            <span>Réserver</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className={styles.menuButton}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        >
          <div className={`${styles.burgerIcon} ${isMenuOpen ? styles.open : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <>
          <div
            className={styles.overlay}
            onClick={() => setIsMenuOpen(false)}
          />
          <div className={styles.mobileMenu}>
            <div className={styles.mobileNavLinks}>
              {navLinks.map((link) => (
                <div key={link.label}>
                  <a
                    href={link.href}
                    className={styles.mobileNavLink}
                    onClick={() => !link.submenu && setIsMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                  {link.submenu && (
                    <div className={styles.mobileSubmenu}>
                      {link.submenu.map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          className={styles.mobileSubmenuItem}
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className={styles.mobileCTA}>
              <a
                href={phoneUrl}
                className={styles.mobileCtaButton}
                onClick={() => setIsMenuOpen(false)}
              >
                <Phone size={18} />
                <span>Appeler</span>
              </a>
              <a
                href="/contact"
                className={`${styles.mobileCtaButton} ${styles.primary}`}
                onClick={() => setIsMenuOpen(false)}
              >
                <Calendar size={18} />
                <span>Réserver</span>
              </a>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
