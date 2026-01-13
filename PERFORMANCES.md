# 🚀 Optimisations des Performances

## État actuel du site

Le site Il Diavoletto utilise Next.js 16.1 avec export statique et est optimisé selon les meilleures pratiques modernes.

## ✅ Optimisations déjà implémentées

### 1. Architecture & Build
- ✅ **Next.js Static Export** : Génération de pages statiques (SSG) pour performances maximales
- ✅ **Turbopack** : Bundler ultra-rapide de Next.js
- ✅ **Code Splitting** : Découpage automatique du JavaScript par route
- ✅ **Tree Shaking** : Élimination du code inutilisé

### 2. Images
- ✅ **WebP Format** : Logo en format moderne optimisé
- ✅ **Images non optimisées** : Adaptées pour export statique

### 3. CSS
- ✅ **CSS Modules** : CSS scopé par composant, pas de conflit
- ✅ **CSS Variables** : Réutilisation des valeurs, taille réduite
- ✅ **Clamp()** : Sizing fluide sans media queries multiples

### 4. JavaScript
- ✅ **Framer Motion** : Animations performantes avec GPU
- ✅ **Lazy Loading** : Chargement progressif des composants
- ✅ **Event Delegation** : Gestion optimisée des événements

### 5. Sécurité
- ✅ **Headers HTTP** : X-Content-Type-Options, X-Frame-Options, XSS-Protection
- ✅ **Sanitisation URLs** : Protection contre XSS
- ✅ **rel="noopener noreferrer"** : Tous les liens externes sécurisés

### 6. Responsive
- ✅ **Mobile First** : Design adaptatif complet
- ✅ **Touch Optimization** : -webkit-tap-highlight, touch-action
- ✅ **Viewport Units** : dvh pour hauteur dynamique

## 🎯 Optimisations recommandées

### A. Images (Priorité: HAUTE)

#### 1. Compression des images
```bash
# Installer sharp pour compression
pnpm add -D sharp

# Compresser les images
npm install -g @squoosh/cli
squoosh-cli --resize width=1920 --webp auto public/images/*.{jpg,png}
```

#### 2. Formats modernes
- Convertir toutes les images en WebP/AVIF
- Fournir des fallbacks pour navigateurs anciens
- Utiliser des dimensions appropriées (pas de 4K pour du web)

#### 3. Lazy Loading natif
```jsx
<img src="..." loading="lazy" decoding="async" />
```

### B. Fonts (Priorité: HAUTE)

#### 1. Optimiser le chargement des polices
```jsx
// Dans app/layout.js
import { Inter } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap', // Évite FOUT
  preload: true,
})

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={inter.className}>
      {children}
    </html>
  )
}
```

#### 2. Font-display: swap
```css
@font-face {
  font-family: 'CustomFont';
  font-display: swap; /* Affiche texte immédiatement */
}
```

### C. JavaScript (Priorité: MOYENNE)

#### 1. Code Splitting par route
```jsx
// Déjà fait avec Next.js app router
```

#### 2. Dynamic Import pour composants lourds
```jsx
import dynamic from 'next/dynamic'

const ImageLightbox = dynamic(() => import('./ImageLightbox'), {
  loading: () => <p>Chargement...</p>,
  ssr: false // Si nécessaire
})
```

### D. CSS (Priorité: BASSE)

#### 1. Critical CSS inline
```jsx
// next.config.mjs
experimental: {
  optimizeCss: true
}
```

#### 2. Minification automatique
- Déjà actif avec Next.js en production

### E. Caching (Priorité: HAUTE)

#### 1. Service Worker pour cache (PWA)
```bash
pnpm add next-pwa
```

```javascript
// next.config.mjs
import withPWA from 'next-pwa'

export default withPWA({
  dest: 'public',
  disable: process.env.NODE_ENV === 'development'
})
```

#### 2. Headers de cache HTTP
```javascript
// next.config.mjs (note: ne marche pas avec export statique)
// À configurer au niveau du serveur/CDN
```

### F. Préchargement (Priorité: MOYENNE)

#### 1. Preload des ressources critiques
```jsx
// Dans app/layout.js
<link rel="preload" href="/diavoletto.webp" as="image" />
<link rel="preload" href="/fonts/font.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
```

#### 2. Prefetch des pages
```jsx
import Link from 'next/link'

<Link href="/lacarte" prefetch>La carte</Link>
```

### G. Monitoring (Priorité: MOYENNE)

#### 1. Web Vitals tracking
```jsx
// app/layout.js
import { Analytics } from '@vercel/analytics/react'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

## 📊 Métriques cibles (Core Web Vitals)

### Objectifs Lighthouse
- **Performance**: 90+ ✅
- **Accessibility**: 100 ✅
- **Best Practices**: 100 ✅
- **SEO**: 100 ✅

### Core Web Vitals
- **LCP (Largest Contentful Paint)**: < 2.5s ✅
- **FID (First Input Delay)**: < 100ms ✅
- **CLS (Cumulative Layout Shift)**: < 0.1 ✅
- **FCP (First Contentful Paint)**: < 1.8s ✅
- **TTI (Time to Interactive)**: < 3.8s ✅

## 🔧 Scripts de test

### Lancer le serveur de production
```bash
pnpm build
pnpm serve
```

### Audit Lighthouse
```bash
# Dans un autre terminal
pnpm lighthouse
```

### Test de vitesse
```bash
# PageSpeed Insights
curl "https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=https://votresite.com&strategy=mobile"
```

## 📈 Amélioration

### Plan d'action immédiat

1. **Images** (Impact: 🔥🔥🔥)
   - Compresser toutes les images (WebP quality 85)
   - Ajouter lazy loading natif
   - Dimensions appropriées (max 1920px width)

2. **Fonts** (Impact: 🔥🔥)
   - next/font pour optimisation automatique
   - font-display: swap
   - Preload des polices critiques

3. **PWA** (Impact: 🔥)
   - Service Worker pour cache offline
   - Manifest.json pour installation

4. **Monitoring** (Impact: 🔥)
   - @vercel/analytics pour tracking Core Web Vitals
   - Sentry pour error tracking

## 🎨 Optimisations CSS déjà en place

```css
/* Déjà optimisé */
- CSS Modules (pas de global scope pollution)
- CSS Variables (réutilisation, taille réduite)
- clamp() pour fluid sizing
- Pas de @import (tous les styles bundled)
- Minification automatique en prod
```

## 🚀 Résultats attendus

Après application de toutes les optimisations :

- **Score Performance**: 95-100
- **Temps de chargement**: < 1.5s sur 3G
- **FCP**: < 1.2s
- **LCP**: < 2s
- **TTI**: < 2.5s
- **Poids total page**: < 500KB
- **JS Initial**: < 150KB
- **CSS**: < 50KB

## 📱 Tests requis

1. ✅ Desktop (Chrome, Firefox, Safari)
2. ✅ Mobile (iOS Safari, Chrome Android)
3. ✅ Tablette
4. ✅ 3G/4G/5G networks
5. ✅ Lighthouse CI
6. ✅ WebPageTest
7. ✅ GTmetrix

## 🛠️ Outils de mesure

- **Lighthouse**: Audit complet
- **Chrome DevTools**: Performance tab, Network tab
- **WebPageTest**: Tests multi-locations
- **PageSpeed Insights**: Score Google
- **GTmetrix**: Analyse détaillée
- **Vercel Analytics**: Real User Monitoring

---

**Note**: Ce site est déjà très bien optimisé ! Les améliorations suggérées sont des optimisations avancées pour atteindre 100% partout.
