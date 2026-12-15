# Roue Anti-PAL

Application React permettant de choisir aléatoirement sa prochaine lecture à partir de sa liste de livres (PAL — *Pile À Lire*), avec gestion de la liste, import CSV et sauvegarde locale.

## Fonctionnalités

* **Saisie rapide et mise à jour** : saisissez un titre par ligne dans le panneau latéral, puis validez via le bouton **Mettre à jour** ou le raccourci **Ctrl + Entrée** (ou **Cmd + Entrée**).
* **Déduplication automatique** : les titres vides ou en double sont nettoyés automatiquement lors de la mise à jour ou de l'import.
* **Import CSV** : importez une liste de livres depuis un fichier `.csv` via `papaparse`.
* **Roue SVG interactive** :
  * Affichage dynamique des segments et adaptation de la taille / troncature des titres selon le nombre de livres.
  * Contraste automatique du texte (clair ou violet très foncé `#2A1E29`) selon la couleur de fond du segment.
  * Gestion des cas limites (liste vide, 1 seul livre, ou 2 livres et plus pour lancer la rotation).
* **Tirage au sort et gestion des gagnants** : animation fluide de 5 secondes alignant le livre sélectionné sous le pointeur supérieur, avec possibilité de retirer le livre tiré au sort de la roue.
* **Persistance locale** : la liste des livres est enregistrée automatiquement dans `localStorage` (`anti-pal-wheel-books`), avec un bouton **Réinitialiser** pour tout vider.

## Structure du projet

```text
src/
├── components/
│   ├── BooksPanel.tsx      # Panneau d'édition, import CSV, compteur et réinitialisation
│   └── Wheel.tsx           # Rendu SVG de la roue et des libellés
├── constants/
│   └── wheelColors.ts      # Palette de couleurs et calcul du contraste du texte
├── styles/
│   └── PageWheel.css       # Mise en page responsive, animations et variables CSS
└── PageWheel.tsx           # État principal, logique de rotation et persistance

```

## Prérequis et dépendances

* **React** (avec hooks `useState`, `useEffect`, `useMemo`, `useRef`)
* **papaparse** (`Papa.parse`) pour l'analyse des fichiers CSV
* Variables CSS attendues dans le thème global : `--color-accent`, `--color-accent-dark`, `--color-surface`, `--color-border`, `--color-text`, `--color-error` et `--font-handwriting`.

## Utilisation

1. Ajoutez vos titres de livres (un par ligne) ou importez un fichier `.csv`.
2. Cliquez sur **Mettre à jour** (ou utilisez `Ctrl/Cmd + Entrée`) pour générer les segments de la roue.
3. Avec au moins **2 livres**, cliquez sur **Tourner** pour lancer le tirage.
4. Une fois le résultat affiché, vous pouvez garder la liste intacte ou cliquer sur **Retirer de la roue** pour le retirer de votre PAL active.
