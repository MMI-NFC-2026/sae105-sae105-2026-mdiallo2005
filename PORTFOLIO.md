
# PORTFOLIO — SAÉ 105

## 1. Positionnement sur les apprentissages critiques

| Apprentissage critique | Mon niveau | Ma preuve |
|---|---|---|
| AC14.01 — Exploiter de manière autonome un environnement de développement efficace et productif | Fait avec aide | Mon historique de commits sur GitHub, par exemple `6ea011c` et `46810fc`, qui ferment les tickets 2 et 3 |
| AC14.02 — Produire des pages Web statiques et fluides utilisant un balisage sémantique efficace | Fait avec aide | Les sept pages validées sur validator.w3.org ; `gaia.html` (balises `figure`, `dl`, `nav`) |
| AC14.03 — Générer des pages Web ou vues à partir de données structurées incluant des interactions simples | Fait avec aide | `src/js/script.js` : le menu mobile et la visionneuse de photos des fiches de Gaïa et d'Hector |
| AC14.04 — Mettre en ligne une application Web en utilisant une solution d'hébergement standard | Fait seul | Site publié sur Netlify et Infomaniak : https://thunderous-fudge-b2136f.netlify.app/.

Niveaux possibles : pas abordé, fait avec aide, fait seul, je sais l'expliquer.

## 2. Une trace significative de ma semaine

### Situation

En fin de semaine, le client (Amina Haddad, soigneuse animalière) a demandé, dans le ticket n° 3 de mon dépôt GitHub, que les photos des fiches de Gaïa et d'Hector (`gaia.html` et `hector.html`) puissent s'ouvrir en grand, avec des boutons précédent, suivant et fermer, et la légende sous la photo.

### Explication

J'ai d'abord dessiné l'état ouvert dans Figma (les écrans `gaia-photo-ouverte` et `hector-photo-ouverte`), avec les variables de ma charte, pour montrer ce qui serait fait avant de coder. J'ai ensuite écrit le script dans `src/js/script.js`, comme l'agence le demandait, avec l'élément `<dialog>` : il gère déjà la touche Échap et le retour au bon endroit de la page, ce qui m'a évité de recoder ces comportements. Chaque photo est entourée d'un bouton, pour qu'on puisse aussi l'ouvrir au clavier. J'ai fermé le ticket avec `closes #3` dans le commit `46810fc`. J'ai été aidée par l'IA pour écrire certains codes.

Ce que je ferais autrement : préparer dès le départ des photos rectangulaires. Certaines images que j'avais exportées de Figma gardent leur arche dans le fichier, donc elles s'afficheraient découpées dans la visionneuse et ne laissent pas la place à l'arche faite en CSS.

### Composante essentielle illustrée

Générer des pages Web ou vues à partir de données structurées incluant des interactions simples.