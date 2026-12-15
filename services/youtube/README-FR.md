# YouTube

Votre chaîne : vidéos, playlists, commentaires, abonnements, recherche.

## L'application

Le plus simple est le service **Google** : une seule connexion pour tout votre compte Google, où vous cochez ce produit — il apparaît alors parmi vos services sous son propre nom. Pour le connecter seul à la place :

La même application Google Cloud que les autres services Google d'Allkin : celle que vous créez en suivant les étapes 1 à 6 de l'aide du service « Google » — un projet, l'API activée, l'application publiée, un client de type **Application Web**, avec l'URI de redirection affichée dans l'onglet « Service » recopiée caractère pour caractère. Saisissez ici son ID client et son secret, cochez les portées, **Se connecter**.

Activez **YouTube Data API v3** dans la **Bibliothèque** du même projet : une portée sur une API désactivée donne un refus qui ne dit pas pourquoi.

Tant que l'écran de consentement est en *Test*, seuls les utilisateurs de test peuvent autoriser et le jeton meurt au bout de sept jours : passez-le en *Production* pour une connexion durable. Voir l'aide de « Google » pour le détail.

## Bon à savoir

Le quota quotidien est de 10 000 unités et une recherche en coûte 100 : l'agent a pour consigne de chercher avec parcimonie. Modifier une vidéo et supprimer demandent votre confirmation. Les envois ne sont pas proposés par ce relais.
