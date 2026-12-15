# Google Drive

Vos fichiers et dossiers : chercher, lire, exporter, ranger, partager.

## L'application

Le plus simple est le service **Google** : une seule connexion pour tout votre compte Google, où vous cochez ce produit — il apparaît alors parmi vos services sous son propre nom. Pour le connecter seul à la place :

La même application Google Cloud que les autres services Google d'Allkin : celle que vous créez en suivant les étapes 1 à 6 de l'aide du service « Google » — un projet, l'API activée, l'application publiée, un client de type **Application Web**, avec l'URI de redirection affichée dans l'onglet « Service » recopiée caractère pour caractère. Saisissez ici son ID client et son secret, cochez les portées, **Se connecter**.

Activez **Google Drive API** dans la **Bibliothèque** du même projet : une portée sur une API désactivée donne un refus qui ne dit pas pourquoi.

Tant que l'écran de consentement est en *Test*, seuls les utilisateurs de test peuvent autoriser et le jeton meurt au bout de sept jours : passez-le en *Production* pour une connexion durable. Voir l'aide de « Google » pour le détail.

## Bon à savoir

« Les fichiers que l'agent crée » le limite à ce qu'il a fait lui-même ; « Tous les fichiers » ouvre tout le Drive. Partager et supprimer demandent votre confirmation. Un agent peut aussi déposer un de ses fichiers dans votre Drive, et transformer au passage un fichier Word, Excel ou PowerPoint en fichier Google.
