# TMDB

The Movie Database : films, séries et personnalités — leurs fiches, leur distribution, leurs bandes-annonces et leurs dates de sortie, ce qui passe au cinéma ou à la télévision, et où chaque titre se regarde dans votre pays.

## Le jeton

1. Créez un compte sur [themoviedb.org/signup](https://www.themoviedb.org/signup), ou connectez-vous, et confirmez votre adresse e-mail.
2. Ouvrez **[Paramètres → API](https://www.themoviedb.org/settings/api)** (votre image en haut à droite → **Paramètres** → **API** dans la colonne de gauche). Faites-le depuis un ordinateur : le formulaire de demande de TMDB n'est pas fait pour un téléphone.
3. La première fois, TMDB vous fait demander une clé : acceptez les conditions d'utilisation et décrivez votre usage. L'usage personnel est gratuit.
4. La page affiche alors deux valeurs. Copiez la longue, **API Read Access Token** (le jeton d'accès en lecture) — pas la courte **API Key** (la clé d'API) — et collez-la comme clé dans l'onglet « Service » d'Allkin.

## Quand le test échoue

`401 Invalid API key` : la courte **API Key** a été collée à la place de l'**API Read Access Token**, ou le jeton a été coupé à la copie. Le jeton est un très long texte qui commence par `eyJ`.

## Bon à savoir

- Vos agents lisent TMDB ; ils ne changent rien à votre compte TMDB. Les notes, la liste de suivi et les listes demandent une connexion que ce service ne fait pas.
- L'API est gratuite pour un usage non commercial, à condition de citer TMDB : « This product uses the TMDB API but is not endorsed or certified by TMDB. »
- « Où regarder » vient de JustWatch à travers TMDB ; vos agents ont pour consigne de le dire. Vous obtenez les services, pas des liens directs vers eux.
- Les titres et les résumés arrivent dans votre langue quand TMDB les a, en anglais sinon.
