# Trakt

Ce que l'on regarde, d'après Trakt : les films et les séries du moment, populaires ou attendus, les calendriers des sorties et des épisodes, les notes — et ce qu'un membre au profil public a vu, noté ou mis dans sa liste de suivi, vous y compris.

## Le Client ID

Trakt n'a pas de « clé API » : c'est le **Client ID** d'une application à vous qui en tient lieu.

1. Ouvrez **[developer.trakt.tv/apps](https://developer.trakt.tv/apps)** (*My Apps*) et connectez-vous avec votre compte Trakt.
2. Trakt demande un compte GitHub vérifié avant de créer une application : dans le panneau **Developer**, cliquez sur **Connect GitHub** et suivez l'écran de GitHub. C'est fait une fois pour toutes.
3. Cliquez sur **Create app**. **App name** : `Allkin` (le nom est libre). **App type** : laissez **Development**. **Redirect URIs** : Allkin n'en utilise aucune ; si le formulaire en réclame une, écrivez `http://localhost`. Enregistrez.
4. Ouvrez l'application : sous **Credentials**, copiez le **Client ID** et collez-le comme clé dans l'onglet « Service » d'Allkin. Le Client Secret ne sert pas.

## Quand le test échoue

- `403` : le Client ID est faux ou a été coupé à la copie, ou Trakt n'autorise pas l'application.
- Une page web au lieu d'une réponse (« Attention Required ») : la protection de Trakt a refusé l'adresse de votre machine. Réessayez plus tard.

## Bon à savoir

- **Lecture seule.** Marquer comme vu, ajouter à la liste de suivi, noter : tout cela demande une connexion à Trakt que ce service ne fait pas. Vos agents le disent plutôt que d'essayer.
- **Vos propres listes** se lisent sur votre profil public : donnez votre nom d'utilisateur Trakt à l'agent. Si vous avez rendu votre profil privé, Trakt refuse (`401`).
- Les statistiques d'un profil ne sont réelles que pour les membres Trakt VIP.
- 500 appels par tranche de cinq minutes : bien plus qu'il n'en faut à une conversation.
- Les conditions de Trakt : un outil pour vous-même est une application *Development*, et le reste ; les données de Trakt ne doivent pas servir au piratage. Une application « uses Trakt but is not endorsed or certified by Trakt ».
