# Opération Rescue Mobile - PeakClimb Toulouse

## Contexte client
**PeakClimb** est une salle d'escalade urbaine à Toulouse. Le site actuel a été développé pour ordinateur de bureau, mais l'équipe constate que **65 % des visiteurs smartphones quittent la page avant de consulter les tarifs ou de demander une séance découverte**.

Aucune liste de bugs ne vous est fournie : à vous de mener l'enquête dans **DevTools** et **Lighthouse Mobile**, d'identifier les défauts cachés, d'arbitrer les meilleures corrections et de prouver vos résultats en ligne.

## Vos 2 missions (100 % CSS Natif)

### Mission 1 - Enquêter & Sauver le site existant (`index.html`, `tarifs.html`, `css/styles.css`)
Auditez le site dans DevTools (`320px` à `1440px`, Slow 4G, simulation tactile, mode sombre) et sous **Lighthouse Mobile**, puis corrigez les défauts trouvés pour répondre aux exigences client :
* **Zéro scroll horizontal** de `320px` à `1440px` (sans tricher avec `overflow-x: hidden` sur `html`/`body`).
* **Ergonomie 100 % utilisable au pouce** : navigation adaptée mobile/desktop, cibles tactiles confortables, aucune information critique inaccessible sur écran tactile, formulaire iOS/Android-friendly, tableau des tarifs lisible à `375px`.
* **Médias optimisés anti-CLS** (WebP, dimensions réservées, priorité LCP cohérente), mode sombre respectant l'OS, respect de `prefers-reduced-motion` et composant réutilisé géré proprement via **`@container`**.
* **Packaging mobile (PWA) :** créez un `manifest.webmanifest` valide (les icônes `assets/icons/icon-192.png` et `icon-512.png` sont déjà fournies) et les balises mobiles iOS/Android adaptées.
* **Lighthouse Mobile >= 85-90** en **Performance** et en **Accessibilité** sur votre version déployée.

### Mission 2 - Preuves (`AUDIT_RESCUE.md`) & Déploiement GitHub Pages
Complétez **`AUDIT_RESCUE.md`** à la racine de votre dépôt GitHub public (tableau des bugs trouvés, scores Lighthouse *Avant / Après*, 2 arbitrages courts justifiés) et activez **GitHub Pages** sur la branche `main` afin de tester l'URL HTTPS sur votre smartphone réel.

*Bonus (+1 pt max) : Service Worker minimal rendant le site consultable hors-ligne en mode avion.*
