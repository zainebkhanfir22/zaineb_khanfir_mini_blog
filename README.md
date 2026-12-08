# 🍅 La Cuisine Italienne

Blog de recettes italiennes développé en HTML, CSS et JavaScript pur
(sans framework). Les recettes sont stockées dans un fichier JSON puis
affichées dynamiquement dans la page.

## 🔗 Rendu final

👉 [Voir le site sur GitHub Pages](https://zainebkhanfir22.github.io/zaineb_khanfir_mini_blog/)

## ✨ Fonctionnalités principales

- Affichage des recettes depuis un fichier JSON (titre, image, date, contenu)
- Filtrage par catégorie : Pâtes, Entrées, Pizzas, Desserts
- Page détail avec introduction, ingrédients et étapes de préparation
- Navigation Précédent / Suivant entre les recettes
- Design responsive (mobile, tablette, ordinateur)
- Animations CSS (apparition des cartes, survol, transitions)
- Message d'erreur si le chargement du JSON échoue

## 📚 Nouveautés explorées

- Récupérer des données avec `fetch()` et `async/await`
- Manipuler le DOM (`createElement`, `append`, `addEventListener`)
- CSS Grid, Flexbox, variables CSS, animations et responsive
- Git, GitHub Desktop et GitHub Pages

## ⚠️ Difficultés rencontrées

- `fetch()` ne fonctionnait pas en ouvrant `index.html` par double-clic.
- La liste restait affichée au-dessus de l'article au clic sur « Lire la suite ».
- Certaines images ne s'affichaient pas (erreur de nom ou de majuscule).

## 💡 Solutions apportées

- Utilisation de Live Server, puis de GitHub Pages.
- Ajout de la règle CSS `[hidden] { display: none !important; }`.
- Vérification des noms de fichiers et de la console (F12).
