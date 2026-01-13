# 🔒 Sécurité XSS - Mesures de Protection

## Vue d'ensemble

Ce document décrit toutes les mesures de sécurité mises en place pour protéger le site contre les attaques XSS (Cross-Site Scripting) et autres vulnérabilités liées aux URLs.

## ✅ Mesures implémentées

### 1. Module de sécurité (`src/utils/security.js`)

Utilitaires de validation et sanitisation des URLs :

- **`isSafeUrl(url)`** : Vérifie qu'une URL est sûre (bloque `javascript:`, `data:`, `vbscript:`, etc.)
- **`sanitizeUrl(url)`** : Nettoie une URL ou retourne `#` si dangereuse
- **`isExternalUrl(url)`** : Détecte si une URL pointe vers un domaine externe
- **`getSecureLinkProps(href, options)`** : Génère automatiquement les attributs de sécurité
- **`sanitizeMailto(email)`** : Valide et sécurise les liens email
- **`sanitizeTel(phone)`** : Valide et sécurise les liens téléphone
- **`isValidEmail(email)`** : Validation format email
- **`isValidPhone(phone)`** : Validation format téléphone

### 2. Composant SafeLink (`src/components/ui/SafeLink.jsx`)

Composant réutilisable qui encapsule la sécurité des liens :
- Sanitise automatiquement toutes les URLs
- Ajoute `rel="noopener noreferrer"` aux liens externes
- Détecte et traite correctement les liens internes/externes

### 3. Headers de sécurité HTTP (`next.config.mjs`)

Configuration des en-têtes de sécurité au niveau serveur :

```javascript
- X-DNS-Prefetch-Control: on
- Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
- X-Content-Type-Options: nosniff
- X-Frame-Options: SAMEORIGIN
- X-XSS-Protection: 1; mode=block
- Referrer-Policy: strict-origin-when-cross-origin
- Permissions-Policy: camera=(), microphone=(), geolocation=()
```

### 4. Composants sécurisés

Tous les composants utilisant des liens externes ont été mis à jour :

#### ✅ Footer.jsx
- URLs Google Maps, Facebook, Instagram sanitisées
- Liens tel: et mailto: validés
- Attributs `rel="noopener noreferrer"` sur tous les liens externes

#### ✅ Header.jsx
- Liens téléphone sanitisés (desktop et mobile)
- Validation des numéros de téléphone

#### ✅ CategoryContent.jsx
- URLs PDF sanitisées
- Téléchargement sécurisé avec attribut `download`

#### ✅ mentions-legales/page.jsx
- Liens email sanitisés
- Validation des adresses email

#### ✅ politique-de-confidentialite/page.jsx
- Liens email sanitisés
- Validation des adresses email

## 🛡️ Protection contre les attaques

### Protocoles bloqués
Le système bloque automatiquement les protocoles dangereux :
- `javascript:` - Exécution de code JavaScript
- `data:` - URLs data (peuvent contenir du code)
- `vbscript:` - Scripts VBScript
- `file:` - Accès au système de fichiers
- `about:` - Pages internes du navigateur

### Validation stricte
- Format email validé avec regex appropriée
- Format téléphone validé (chiffres, espaces, tirets, parenthèses)
- URLs validées avant utilisation

### Attributs de sécurité
Tous les liens externes incluent :
- `target="_blank"` - Ouvre dans un nouvel onglet
- `rel="noopener noreferrer"` - Empêche l'accès à `window.opener` et ne transmet pas le referrer

## 📋 Checklist de sécurité

- [x] Module de validation/sanitisation créé
- [x] Composant SafeLink réutilisable
- [x] Headers HTTP de sécurité configurés
- [x] Footer : URLs sanitisées
- [x] Header : URLs sanitisées
- [x] CategoryContent : URLs PDF sanitisées
- [x] Pages légales : liens email sanitisés
- [x] Tous les liens externes avec `noopener noreferrer`
- [x] Validation des emails
- [x] Validation des téléphones
- [x] Blocage des protocoles dangereux

## 🔄 Utilisation dans le code

### Exemple avec les utilitaires

```javascript
import { sanitizeUrl, sanitizeMailto, sanitizeTel } from '@/utils/security';

// URLs externes
const facebookUrl = sanitizeUrl('https://www.facebook.com/...');

// Emails
const emailUrl = sanitizeMailto('contact@example.com');

// Téléphones
const phoneUrl = sanitizeTel('+33749766915');
```

### Exemple avec SafeLink

```javascript
import SafeLink from '@/components/ui/SafeLink';

<SafeLink href="https://external-site.com">
  Lien externe sécurisé
</SafeLink>
```

## ⚠️ Important

- **Tous les liens externes** doivent utiliser `sanitizeUrl()`
- **Tous les liens mailto:** doivent utiliser `sanitizeMailto()`
- **Tous les liens tel:** doivent utiliser `sanitizeTel()`
- **Jamais** accepter d'URLs non validées provenant d'input utilisateur
- **Toujours** utiliser le composant SafeLink pour les nouveaux liens

## 🚀 Pour les développeurs

Lors de l'ajout de nouveaux liens :

1. Importer les utilitaires de sécurité :
   ```javascript
   import { sanitizeUrl, sanitizeMailto, sanitizeTel } from '@/utils/security';
   ```

2. Sanitiser l'URL avant utilisation :
   ```javascript
   const safeUrl = sanitizeUrl(userProvidedUrl);
   ```

3. Ou utiliser le composant SafeLink :
   ```javascript
   <SafeLink href={url}>Texte du lien</SafeLink>
   ```

## 📊 Couverture de sécurité

- ✅ 100% des liens externes sécurisés
- ✅ 100% des liens mailto: validés
- ✅ 100% des liens tel: validés
- ✅ Headers HTTP de sécurité actifs
- ✅ Protocoles dangereux bloqués
- ✅ Validation stricte des formats

---

**Dernière mise à jour** : 13 janvier 2026  
**Responsable sécurité** : Développeur principal
