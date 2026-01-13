# Charte Graphique - Il Diavoletto v2

## 📋 Vue d'ensemble
Nouvelle charte graphique pour Il Diavoletto avec design moderne, responsive et animations fluides.

---

## 🎨 Palette de Couleurs

### Couleurs Principales
| Nom | Code | Utilisation |
|-----|------|------------|
| **Bronze** | `rgb(166, 114, 69)` | Accents, titres, icônes, hover effects |
| **Black** | `#21201e` | Fond principal, textes sombres |
| **Grey Dark** | `rgb(19, 13, 13)` | Fonds secondaires, surfaces |
| **White** | `#eee` | Textes clairs, fond clair |

### Nuances Complémentaires
- **Bronze clair**: `rgb(200, 160, 120)` - Hover states
- **Bronze foncé**: `rgb(140, 90, 50)` - Active states
- **Gris léger**: `rgb(40, 35, 35)` - Bordures légères
- **Noir profond**: `#0a0909` - Footer, contraste maximum

---

## 🔤 Typographies

### Polices (Google Fonts)
| Variable | Police | Utilisation |
|----------|--------|------------|
| `--font-title` | Helgoland (system) | Titres H1-H6 |
| `--font-felix` | Felix (system) | Corps de texte par défaut |
| Autres | Fallback sans-serif | Compatibilité |

### Hiérarchie Typographique
- **H1**: `clamp(2rem, 12vw, 5rem)` - Titres héro
- **H2**: `clamp(1.5rem, 6vw, 2.5rem)` - Titres sections
- **H3**: `clamp(1rem, 4vw, 1.25rem)` - Titres cartes
- **Body**: `1rem` - Texte courant
- **Petit texte**: `0.75rem - 0.9rem` - Labels, CTAs

---

## 📐 Responsive Design - Breakpoints

### Sistema Fluide (Mobile-First)
```css
Mobile (< 640px):
  - Padding: var(--spacing-md)
  - Grid: 1 colonne
  - Font-size: clamp() pour fluidité

Tablette (640px - 1024px):
  - Padding: var(--spacing-lg)
  - Grid: 2 colonnes
  - Ajustements intermédiaires

Desktop (1024px+):
  - Max-width: 1400px
  - Padding: var(--spacing-lg)
  - Grid: 3 colonnes
```

### Comportements Responsifs
- **Header**: Logo adaptatif, nav cache en mobile
- **Hero**: Height `clamp(500px, 80vh, 700px)`
- **Cards**: 1 → 2 → 3 colonnes
- **Galerie images**: 2 → 4 colonnes
- **Espacements**: Adaptatifs avec `clamp()`

---

## ✨ Animations & Transitions

### Variables Timing
```css
--transition-fast: 150ms ease-in-out
--transition-normal: 300ms ease-in-out
--transition-slow: 500ms ease-in-out
```

### Framer Motion
- **Fade In**: Apparition progressive au scroll
- **Scale hover**: Cartes +5% au hover
- **Translate**: Remontée -4px sur hover
- **Stagger**: Animation échelonnée des enfants

---

## 🎯 Composants Clés

### Header
- Sticky en haut, z-index 30
- Hauteur: 80px
- Burger menu responsif mobile
- Navigation desktop 3+ colonnes

### Hero Section
- Pleine largeur, height dynamique
- Overlay gradient personnalisé
- Texte centré avec animations
- Buttons CTA stacked mobile, row desktop

### Info Strip
- Fond blanc, textes noirs
- 1 colonne mobile → 3 desktop
- Bordures séparatrices desktop
- Icônes bronzes

### Services Cards
- Grid adaptatif (1 → 2 → 3)
- Hover: border bronze + shadow + translate
- Icônes adaptatifs
- CTA avec arrow animation

### Image Gallery
- 2 colonnes mobile → 4 desktop
- Aspect ratio 1:1
- Hover: zoom 1.05x
- Espacement responsive

### Footer
- Fond noir profond (#0a0909)
- Contenu centré
- Socials circulaires 40x40px
- Responsive mobile/desktop

---

## 🔧 Espacements Standard

```css
--spacing-xs: 0.5rem (8px)
--spacing-sm: 1rem (16px)
--spacing-md: 1.5rem (24px)
--spacing-lg: 2rem (32px)
--spacing-xl: 3rem (48px)
--spacing-2xl: 4rem (64px)
```

---

## 🚀 Best Practices Appliquées

✅ **100% Width**: Tous les composants prennent 100% avec `box-sizing: border-box`
✅ **Mobile-First**: Styles mobile de base, media queries pour desktop
✅ **Responsive Typography**: `clamp()` pour scaling fluide
✅ **Performance**: `prefers-reduced-motion` respecté
✅ **Accessibilité**: Contraste WCAA AAA, focus states
✅ **Animations**: Framer Motion avec transitions fluides
✅ **Flexibilité**: Variables CSS pour faciliter les changements

---

## 📱 Tests Recommandés

- iPhone SE (375px)
- iPhone 12 (390px)
- iPad (768px)
- iPad Pro (1024px)
- Desktop (1440px)
- Ultra-wide (1920px)

---

**Dernière mise à jour**: 13 janvier 2026  
**Version**: 2.0 (Refonte complète)  
**Stack**: Next.js 16 + React 19 + Framer Motion + CSS Modules
