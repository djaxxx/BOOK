# Portfolio — Jacques Tirot

Site statique déployé via GitHub Pages : [djaxxx.github.io/BOOK](https://djaxxx.github.io/BOOK/).

## Choix techniques
- **Zéro build, zéro dépendance runtime** : HTML5 sémantique, CSS natif à tokens (`DESIGN.md`), JavaScript vanilla minimal (`app.js`).
- **Zéro requête tierce (Privacy by Design & Green IT)** : les polices `Newsreader`, `IBM Plex Sans` et `IBM Plex Mono` sont hébergées localement dans `assets/fonts/`.
- **Accessibilité** : lien d’évitement, landmarks (`header`, `main`, `nav`, `footer`), `:focus-visible`, `prefers-reduced-motion`, contrastes WCAG vérifiés, modale native `<dialog>` pour les dossiers détaillés.

## Structure
- `index.html` : structure sémantique et études de cas
- `style.css` : tokens visuels, mise en page responsive (320px → 1920px+)
- `app.js` : menu mobile, filtre de catégories, modale `<dialog>`, copie de l’email
- `DESIGN.md` : spécification du système visuel
- `assets/portrait.jpeg` : portrait optimisé
- `assets/fonts/` : polices `.woff2` auto-hébergées
- `CV-Jacques-TIROT.pdf` : CV téléchargeable
- `favicon.svg` : monogramme `JT`

## Aperçu local
```powershell
python -m http.server 4173 --directory f:\book
```
Puis ouvrir `http://127.0.0.1:4173/`.
