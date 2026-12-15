# Gmail

Votre boîte Gmail : lire, chercher, étiqueter, rédiger des brouillons, répondre et envoyer — avec des pièces jointes.

## Se connecter

Le plus simple est le service **Google** : une seule connexion pour tout votre compte Google, où vous cochez Gmail et ce que vos agents peuvent y faire. Gmail apparaît alors parmi vos services sous son propre nom. Voyez l'aide de « Google ».

Gmail peut aussi être connecté seul, ici, avec la même application Google Cloud que tous les services Google : celle que vous créez en suivant les étapes 1 à 6 de l'aide du service « Google » — un projet, l'API activée, l'application publiée, un client de type **Application Web**, avec l'URI de redirection de l'onglet « Service » recopiée caractère pour caractère. Saisissez son ID client et son code secret, cochez les autorisations, **Connecter**.

Dans les deux cas, activez **Gmail API** dans la **Bibliothèque** du projet.

## Les autorisations

- **Lire les mails** : suffit à un agent qui trie, résume ou répond à vos questions.
- **Lire, étiqueter, archiver, rédiger des brouillons et envoyer** : toute la boîte, sauf supprimer définitivement.
- **Rédiger des brouillons et envoyer**, **Envoyer seulement** : pour un agent qui écrit sans lire vos mails.
- **Filtres, signature, réponse automatique** : les réglages de la boîte.

## Ce qu'un agent en fait

Il lit un message en texte, enregistre une pièce jointe dans ses fichiers, et écrit un mail avec des pièces jointes prises dans ses fichiers. Demandez-lui un **brouillon** quand vous voulez relire avant que rien ne parte : le brouillon attend dans Gmail, et vous l'envoyez vous-même.

## Garde-fous

Envoyer — un mail ou un brouillon —, créer un filtre, modifier un réglage et supprimer définitivement demandent chacun votre confirmation ; donner à un autre compte l'accès à la boîte est refusé à tous les agents. L'interrupteur « lecture seule sur les services » d'un agent ferme toute écriture.

## Quand un mail arrive

Une action peut réveiller un agent quand un mail atteint cette boîte : dans la page d'une action, choisissez l'événement « Mail arrivé », puis la boîte. Allkin regarde alors la boîte de réception toutes les deux minutes.
