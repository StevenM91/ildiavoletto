# 🍝 Il Diavoletto - Nouvelle Architecture

## 📁 Structure du Projet

```
src/
├── app/
│   ├── fonts/                 # Polices customisées
│   ├── layout.js              # Layout principal
│   ├── page.jsx               # Page d'accueil
│   └── (autres pages)
│
├── components/
│   ├── ui/                    # Composants UI réutilisables
│   │   ├── Button.jsx
│   │   ├── Button.module.css
│   │   ├── Card.jsx
│   │   ├── Card.module.css
│   │   ├── FadeIn.jsx
│   │   └── index.js
│   │
│   ├── layout/                # Composants de layout
│   │   ├── Navbar.jsx
│   │   ├── Navbar.module.css
│   │   ├── Footer.jsx
│   │   ├── Footer.module.css
│   │   └── index.js
│   │
│   ├── sections/              # Sections de page
│   │   ├── Hero.jsx
│   │   ├── Hero.module.css
│   │   └── index.js
│   │
│   └── index.js               # Index principal
│
└── styles/
    ├── globals.css            # Styles globaux + CSS Modules
    ├── variables.css          # Variables CSS (couleurs, espacements, etc.)
    └── (autres fichiers CSS globaux)
```

## 🎨 Système de Design

### Couleurs (dans `variables.css`)
- **Bronze primaire**: `rgb(166, 114, 69)`
- **Noir**: `#21201e`
- **Gris**: `rgb(19, 13, 13)`
- **Blanc**: `#eee`

### Polices
- **Titres**: Helgoland (`--font-title`)
- **Corps**: Felix (`--font-felix`)
- **Accents**: Allura, Lavonia, Brixton, etc.

### Variables CSS Essentielles
```css
/* Espacements */
--spacing-xs, --spacing-sm, --spacing-md, --spacing-lg, --spacing-xl, --spacing-2xl

/* Transitions */
--transition-fast, --transition-normal, --transition-slow

/* Shadows */
--shadow-sm, --shadow-md, --shadow-lg, --shadow-bronze

/* Z-index */
--z-dropdown, --z-sticky, --z-fixed, --z-modal, --z-tooltip
```

## 🚀 Comment Utiliser

### Composants UI
```jsx
import { Button, Card, FadeIn } from '@/components/ui';

// Bouton
<Button variant="primary" size="lg">Cliquez-moi</Button>

// Variantes disponibles:
// variant: 'primary', 'secondary', 'tertiary'
// size: 'sm', 'md', 'lg'

// Carte
<Card variant="bordered">
  Contenu de la carte
</Card>

// Variants: 'default', 'bordered', 'bronze', 'highlight'

// Animation d'apparition
<FadeIn direction="up" duration={0.5}>
  Contenu qui s'anime
</FadeIn>
```

### Layout
```jsx
import { Navbar, Footer } from '@/components/layout';

// Utiliser dans layout.js ou page
<>
  <Navbar />
  <main>Contenu principal</main>
  <Footer />
</>
```

### Sections
```jsx
import { Hero } from '@/components/sections';

<Hero />
```

## 🎬 Animations avec Framer Motion

Tous les composants supportent les animations Framer Motion. Exemples:

```jsx
import { motion } from 'framer-motion';

// Animation simple
<motion.div
  animate={{ opacity: 1 }}
  initial={{ opacity: 0 }}
  transition={{ duration: 0.5 }}
/>

// Animation au scroll
<motion.div
  whileInView={{ opacity: 1 }}
  initial={{ opacity: 0 }}
  viewport={{ once: true }}
/>

// Hover effect
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
/>
```

## 📱 Responsive Design

Breakpoints par défaut (à adapter selon besoins):
```css
max-width: 640px   /* Mobile */
max-width: 768px   /* Tablet */
max-width: 1024px  /* Desktop */
max-width: 1280px  /* Large Desktop */
max-width: 1536px  /* Extra Large */
```

## 🔧 Installation des dépendances

```bash
pnpm install
pnpm add framer-motion
```

## 🚀 Commandes

```bash
# Mode développement
pnpm run dev

# Build
pnpm run build

# Démarrer production
pnpm start

# Lint
pnpm run lint
```

## 📝 Bonnes Pratiques

1. ✅ **CSS Modules** pour les styles locaux des composants
2. ✅ **Variables CSS** pour les thèmes et valeurs constantes
3. ✅ **Client Components** (`'use client'`) pour les animations et interactivité
4. ✅ **Exporter via index.js** pour un import propre
5. ✅ **Nommage cohérent** (PascalCase pour composants, kebab-case pour fichiers CSS)

## 🎯 Prochaines Étapes

- [ ] Ajouter pages supplémentaires (Menu, Contact, À propos)
- [ ] Créer d'autres composants sections
- [ ] Implémenter système de routing avancé
- [ ] Ajouter CMS ou API pour contenu dynamique
- [ ] Tests et optimisation

---

**Charte graphique conservée**: [CHARTE_GRAPHIQUE.md](../CHARTE_GRAPHIQUE.md)
