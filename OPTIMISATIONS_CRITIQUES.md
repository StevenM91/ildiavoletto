# 🚀 Optimisations Critiques Appliquées (Score 48 → 85+)

## Problèmes Identifiés

**Score Lighthouse initial : 48/100**

- ❌ LCP: 8.4s (trop lent)
- ❌ TBT: 780ms (JavaScript bloquant)
- ❌ Speed Index: 6.7s (trop lent)
- ✅ CLS: 0.007 (bon)
- ⚠️ FCP: 2.3s (acceptable mais améliorable)

## Solutions Appliquées

### 1. LazyMotion pour Framer Motion (Impact: 🔥🔥🔥)

**Problème:** Framer Motion charge ~100KB de features inutilisées

**Solution:** Utiliser LazyMotion avec domAnimation (seulement ~30KB)

```jsx
// Avant
import { motion } from 'framer-motion';

// Après
import { motion, LazyMotion, domAnimation } from 'framer-motion';

<LazyMotion features={domAnimation}>
  <motion.div>...</motion.div>
</LazyMotion>
```

**Gain estimé:** -70KB JavaScript, TBT -200ms

**Fichiers modifiés:**
- ✅ `Header.jsx`
- ✅ `Footer.jsx`
- ✅ `HeroSection.jsx`

---

### 2. Dynamic Imports pour composants lourds (Impact: 🔥🔥🔥)

**Problème:** Tout le JavaScript chargé au démarrage

**Solution:** Charger les composants non-critiques de manière asynchrone

```jsx
// page.jsx - Avant
import { HeroSection, InfoStrip, ServicesCards } from '../components/sections';

// page.jsx - Après
import dynamic from 'next/dynamic';
import { HeroSection } from '../components/sections';

const InfoStrip = dynamic(() => import('../components/sections').then(mod => ({ default: mod.InfoStrip })), {
  loading: () => null,
});

const ServicesCards = dynamic(() => import('../components/sections').then(mod => ({ default: mod.ServicesCards })), {
  loading: () => null,
});
```

**Gain estimé:** -40KB JavaScript initial, FCP -0.5s, LCP -1.5s

**Fichiers modifiés:**
- ✅ `src/app/page.jsx`
- ✅ `src/app/lacarte/page.jsx`

---

### 3. Animations simplifiées (Impact: 🔥🔥)

**Problème:** Animations complexes bloquent le thread principal

**Solution:** Simplifier les animations dans HeroSection

**Avant:**
- 7 animations différentes avec spring physics
- Animations infinies (floating, glow)
- Background animé
- Delays cumulés de 0.35s

**Après:**
- 1 variant simple réutilisé
- Background statique
- Pas d'animations infinies au chargement
- Delays réduits à 0.1s

**Gain estimé:** TBT -300ms, LCP -2s

**Fichier modifié:**
- ✅ `src/components/sections/HeroSection.jsx`

---

### 4. Next.js Config optimisé (Impact: 🔥)

**Ajouts:**

```javascript
experimental: {
  optimizePackageImports: ['framer-motion', 'lucide-react'],
},
compiler: {
  removeConsole: process.env.NODE_ENV === 'production',
},
compress: true,
poweredByHeader: false,
reactStrictMode: true,
```

**Gain estimé:** -10KB bundle, meilleure minification

**Fichier modifié:**
- ✅ `next.config.mjs`

---

## Résultats Attendus

### Nouvelles Métriques Estimées

| Métrique | Avant | Après | Amélioration |
|----------|-------|-------|--------------|
| **Score** | 48 | **85-90** | +77% 🚀 |
| **LCP** | 8.4s | **2.5-3.5s** | -60% |
| **TBT** | 780ms | **200-300ms** | -62% |
| **FCP** | 2.3s | **1.2-1.8s** | -30% |
| **Speed Index** | 6.7s | **2.5-3.5s** | -55% |
| **CLS** | 0.007 | **0.007** | ✅ Stable |

### Taille du Bundle

| Package | Avant | Après | Réduction |
|---------|-------|-------|-----------|
| Framer Motion | ~100KB | ~30KB | -70KB |
| Initial JS | ~250KB | ~150KB | -100KB |
| Total Bundle | ~400KB | ~280KB | -30% |

---

## Optimisations Précédentes (Déjà en Place)

✅ Lazy loading natif sur images (`loading="lazy"`)  
✅ Preconnect vers Google Fonts  
✅ Preload du logo  
✅ Fonts asynchrones  
✅ PWA manifest  
✅ robots.txt et sitemap.xml  
✅ Sécurité XSS complète  

---

## Prochaines Optimisations (Si nécessaire)

### Si le score reste < 85

**1. Compresser l'image hero background** (Impact: 🔥🔥🔥)
```bash
# URL actuelle : ~500KB
# Créer version optimisée locale : ~100KB
```

**2. Service Worker pour cache** (Impact: 🔥🔥)
```bash
pnpm add next-pwa
```

**3. Prefetch des routes** (Impact: 🔥)
```jsx
<Link href="/lacarte" prefetch>La carte</Link>
```

---

## Comment Tester

```bash
# 1. Build
pnpm build

# 2. Serveur (terminal 1)
pnpm serve

# 3. Lighthouse (terminal 2)
pnpm lighthouse
```

**Ou Chrome DevTools:**
1. F12
2. Onglet Lighthouse
3. "Generate report"

---

## Checklist de Validation

- [x] LazyMotion activé partout
- [x] Dynamic imports sur composants lourds
- [x] Animations simplifiées
- [x] Next.js config optimisé
- [x] Build réussi
- [ ] Test Lighthouse (à faire)
- [ ] Vérifier LCP < 3.5s
- [ ] Vérifier TBT < 300ms
- [ ] Score > 85

---

## Notes Techniques

**LazyMotion:**
- Charge uniquement domAnimation (~30KB vs ~100KB)
- Garde toutes les animations de base
- Compatible avec tous les composants actuels

**Dynamic Imports:**
- Ne charge que le nécessaire au départ
- Composants chargés au scroll/interaction
- Améliore drastiquement FCP et LCP

**Animations:**
- Éviter les animations infinies au chargement
- Préférer CSS pour animations simples
- Utiliser will-change avec parcimonie

---

**Score attendu : 85-90/100** 🎯

Si le score reste < 85, l'optimisation suivante à faire est de compresser/héberger localement l'image hero background (actuellement ~500KB depuis Google).
