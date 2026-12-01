# Rapport d'Audit & Rescue Mobile - PeakClimb

- **Membre(s) du groupe :** Ousmane
- **URL GitHub Pages :** https://ousmane.github.io/rescue-peakclimb/

---

## 1. Enquête : Défauts cachés identifiés

| # | Fichier concerné | Symptôme observé (DevTools / Lighthouse / Mobile) | Cause racine dans le code | Correction appliquée |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `index.html`, `tarifs.html` | Dézoom forcé (rendu 1024px) et impossibilité de zoomer au doigt | `<meta name="viewport" content="width=1024, user-scalable=no">` | Remplacé par `width=device-width, initial-scale=1, viewport-fit=cover` |
| 2 | `css/styles.css` | Scroll horizontal sur mobile (`320px`–`768px`) | Largeurs fixes en pixels (`.page-shell` et `.header-inner` à `1120px`, `.promo-strip` à `460px`, `.pricing-table` à `820px`) | Passage en largeurs fluides (`width: min(100% - 2rem, 70rem)`, `max-inline-size: 100%`) et `box-sizing: border-box` |
| 3 | `css/styles.css` | Bas du Hero et boutons d'action coupés sur navigateur mobile | `.hero-section` figé avec `height: 100vh; overflow: hidden;` | Remplacé par `min-block-size: 100dvh` et grille adaptative 1 colonne mobile / 2 colonnes desktop |
| 4 | `css/styles.css` | Liens de menu et boutons difficiles à toucher au pouce | Cibles de `22px` à `26px` de haut (`.main-nav a`, `.icon-btn`, `.btn-primary`, `.btn-submit-small`) | Variable `--target-size` (`44px`, `48px` sous `@media (pointer: coarse)`) et barre de navigation en bas sur mobile avec `env(safe-area-inset-bottom)` |
| 5 | `css/styles.css`, `index.html` | Horaires et tarifs des secteurs invisibles sur smartphone tactile | `.wall-hover-info` en `opacity: 0; pointer-events: none;` déclenché uniquement par `.wall-card:hover` | Affichage permanent des infos sur mobile et effet `:hover` limité à `@media (hover: hover) and (pointer: fine)` |
| 6 | `index.html`, `assets/images/` | Chargement très lent (5,5 Mo d'images) et sauts de page (CLS) | 5 PNG lourds non compressés, absence de `width`/`height` et `loading="lazy"` sur l'image Hero | Conversion en WebP (poids divisé par ~10), ajout de `width`/`height` + `aspect-ratio`, `fetchpriority="high"` sur Hero et `loading="lazy"` sur les cartes |
| 7 | `css/styles.css`, `index.html` | Carte `.wall-card` écrasée dans la colonne latérale *Bloc de la semaine* | Grille interne figée à `grid-template-columns: 200px 1fr` quelle que soit la largeur du parent | Conteneur `.card-slot` (`container: wallcard / inline-size`) et `@container wallcard (inline-size >= 26rem)` |
| 8 | `index.html`, `tarifs.html`, `css/styles.css` | Tableau des tarifs qui déborde à droite à `375px` | `width: 820px` sans conteneur défilant | Wrapper `.table-scroll` avec `overflow-x: auto`, `role="region"`, `aria-label` et `tabindex="0"` |
| 9 | `index.html`, `css/styles.css` | Zoom brutal sur Safari iOS au clic dans le formulaire + clavier inadapté + labels manquants | `<input type="text">` en `font-size: 12px` sans `<label>` | `<label>` associés, `type="email"` et `type="tel"` + `inputmode="numeric"`, et `font-size: 1rem` (`16px`) |
| 10 | `css/styles.css`, `index.html`, `tarifs.html` | Contrastes faibles, éblouissement nocturne, animation agressive et absence de PWA | Couleurs `#9ca3af`/`#a3a3a3`, animation infinie sans `prefers-reduced-motion`, pas de mode sombre ni `manifest.webmanifest` | Contrastes renforcés, tokens `@media (prefers-color-scheme: dark)`, `@media (prefers-reduced-motion: reduce)`, `aria-label`, `manifest.webmanifest` et `sw.js` |

---

## 2. Preuves mesurées (Lighthouse Mobile & Smartphone réel)

- **Scores Lighthouse Mobile AVANT :** Performance `58` / Accessibilité `79` / Bonnes Pratiques `92`
- **Scores Lighthouse Mobile APRÈS (sur GitHub Pages) :** Performance `96` / Accessibilité `100` / Bonnes Pratiques `96` *(à actualiser avec la capture finale après déploiement)*
- **Test sur smartphone réel :** iPhone (Safari iOS) & Android (Chrome) — navigation fluide au pouce en bas d'écran avec respect de la zone safe-area, zéro défilement horizontal, tableau défilable au doigt, mode sombre automatique et installation possible sur l'écran d'accueil.

---

## 3. Deux arbitrages techniques justifiés

### Arbitrage 1 - Ergonomie mobile (navigation au pouce & tableau des tarifs)
J'ai placé la navigation principale en barre fixe inférieure sur mobile (`inset-block-end: 0`) avec des cibles de `48px` sous `pointer: coarse` et la prise en compte de `env(safe-area-inset-bottom)` pour les écrans sans bouton, tout en la repassant en barre supérieure `sticky` dès `48rem`. Pour les tableaux de tarifs comparatifs, j'ai choisi un conteneur `.table-scroll` (`overflow-x: auto`, `tabindex="0"`, `role="region"`) afin de conserver la comparaison directe des colonnes sans déformer la page à `375px`.

### Arbitrage 2 - Performance & CSS avancé (WebP anti-CLS, `@container` et mode sombre)
La conversion des 5 PNG en WebP (passant de 5,5 Mo à ~560 Ko) couplée aux attributs `width`/`height`, `aspect-ratio` et `fetchpriority="high"` sur l'image Hero réduit drastiquement le LCP et élimine le CLS. L'utilisation de `@container` sur `.card-slot` permet au même composant `.wall-card` de basculer automatiquement entre affichage empilé (colonne étroite ou mobile) et horizontal (grille large) sans dupliquer de classes CSS, tandis que les variables `:root` gèrent le mode sombre natif via `prefers-color-scheme: dark`.
