# Google

Une seule connexion pour tout votre compte Google. Vous vous connectez une fois, vous cochez les produits que vos agents peuvent utiliser — Gmail, Agenda, Drive, Docs, Sheets, Slides, Forms, Tasks, Contacts, YouTube — et chaque produit coché devient un service à part entière, que vous donnez à vos agents un par un.

Google demande à chaque application ses propres identifiants ; Allkin n'en a pas à vous prêter, vous créez donc une petite application à vous dans Google Cloud. C'est gratuit, cela prend dix minutes, et c'est fait une fois pour toutes. Les liens ci-dessous ouvrent directement chaque écran.

Les libellés de la console Google changent d'une version à l'autre : quand l'un d'eux diffère, fiez-vous au lien et au nom anglais donné entre parenthèses.

## Avant de commencer : l'adresse d'Allkin

Regardez l'URI de redirection affichée dans l'onglet « Service ». Google n'accepte que deux sortes d'adresses :

- **`https://` avec un vrai nom de domaine** — `https://allkin.exemple.fr/api/services/oauth/callback`, ou le nom HTTPS que Tailscale donne à la machine ;
- **`http://localhost`** — `http://localhost:9191/api/services/oauth/callback`.

Tout le reste est refusé à l'enregistrement : une adresse IP (`http://192.168.1.20:9191/…`), le simple nom d'une machine (`http://mon-serveur:9191/…`), un nom en `.local`. Si c'est ce que montre l'onglet « Service », ouvrez Allkin autrement le temps de la connexion :

- par son adresse `https://`, s'il en a une ;
- ou par `localhost` : sur la machine elle-même, ou depuis votre ordinateur avec un tunnel SSH — `ssh -L 9191:localhost:9191 allkin@votre-serveur`, puis ouvrez `http://localhost:9191`.

Une fois connecté, revenez à votre adresse habituelle : seule la connexion a besoin de celle-ci.

## 1. Créer un projet

Ouvrez **[console.cloud.google.com/projectcreate](https://console.cloud.google.com/projectcreate)**, nommez le projet (`Allkin`), cliquez sur **Créer** (*Create*).

Vérifiez ensuite le nom affiché dans le sélecteur de projet, en haut de la page : la console reste souvent sur un autre projet, et tout ce qui suit doit être fait dans celui-ci.

## 2. Activer les API

Chaque produit est une API distincte. Ouvrez le lien de chaque produit que vous allez cocher et cliquez sur **Activer** (*Enable*) :

- [Gmail](https://console.cloud.google.com/apis/library/gmail.googleapis.com)
- [Agenda](https://console.cloud.google.com/apis/library/calendar-json.googleapis.com)
- [Drive](https://console.cloud.google.com/apis/library/drive.googleapis.com)
- [Docs](https://console.cloud.google.com/apis/library/docs.googleapis.com)
- [Sheets](https://console.cloud.google.com/apis/library/sheets.googleapis.com)
- [Slides](https://console.cloud.google.com/apis/library/slides.googleapis.com)
- [Forms](https://console.cloud.google.com/apis/library/forms.googleapis.com)
- [Tasks](https://console.cloud.google.com/apis/library/tasks.googleapis.com)
- [Contacts (People API)](https://console.cloud.google.com/apis/library/people.googleapis.com)
- [YouTube](https://console.cloud.google.com/apis/library/youtube.googleapis.com)

Un produit coché dans Allkin dont l'API n'est pas activée apparaît en erreur sur son propre service, avec le message de Google et le lien qui l'active.

## 3. Décrire l'application

Ouvrez **[console.cloud.google.com/auth/overview](https://console.cloud.google.com/auth/overview)** et cliquez sur **Premiers pas** (*Get started*) :

1. **Informations sur l'application** (*App information*) — Nom de l'application : `Allkin`. Adresse e-mail d'assistance : la vôtre. **Suivant**.
2. **Cible** (*Audience*) — choisissez **Externe** (*External*). (**Interne** n'existe qu'avec Google Workspace ; choisissez-le si seule votre organisation se connectera : l'étape 4 et l'écran d'avertissement disparaissent alors.) **Suivant**.
3. **Coordonnées** (*Contact information*) — votre adresse, de nouveau. **Suivant**.
4. Cochez l'acceptation des règles, **Continuer**, puis **Créer**.

Rien à remplir dans « Accès aux données » (*Data access*) : Allkin demande à Google les autorisations des produits que vous cochez.

## 4. Autoriser votre compte à se connecter

Ouvrez **[console.cloud.google.com/auth/audience](https://console.cloud.google.com/auth/audience)** — la page s'appelle **Cible** (*Audience*). Sous « État de la publication », l'application est en **Test**, et personne ne peut encore se connecter. Deux façons d'en sortir ; la première prend une minute.

**La voie rapide — rester en Test.** Sur la même page, sous **Utilisateurs tests** (*Test users*), cliquez sur **Ajouter des utilisateurs** (*Add users*), saisissez l'adresse de votre compte Google, **Enregistrer**. Vous pouvez vous connecter tout de suite. Le prix : Google coupe la connexion tous les sept jours, et vous cliquez de nouveau sur **Connecter** dans Allkin.

**La voie durable — publier.** Le bouton **Publier l'application** reste grisé, avec « Pour publier votre application, vous devez terminer sa configuration sur la page de branding », tant que Google n'a pas l'adresse d'un site à vous :

1. Ouvrez **[console.cloud.google.com/auth/branding](https://console.cloud.google.com/auth/branding)** (*Branding*).
2. **Page d'accueil de l'application** (*Application home page*) et **Règles de confidentialité de l'application** (*Application privacy policy*) : l'adresse d'une page publique d'un site qui vous appartient — la même adresse dans les deux est acceptée. Laissez vides les conditions d'utilisation (*Application terms of service*) et le logo (un logo envoie l'application en validation chez Google).
3. **Domaines autorisés** (*Authorized domains*) : le domaine de cette adresse (`exemple.fr`).
4. **Enregistrer**, revenez à la page Cible, **Publier l'application**, puis **Confirmer** : elle passe **En production**.

Pas de site à vous : prenez la voie rapide. Aucune validation par Google n'est nécessaire pour votre propre usage ; Google affiche simplement un écran d'avertissement à la connexion (étape 7), en Test comme en production.

## 5. Créer le client

Ouvrez **[console.cloud.google.com/auth/clients](https://console.cloud.google.com/auth/clients)** et cliquez sur **Créer un client** (*Create client*) :

1. **Type d'application** (*Application type*) : **Application Web** (*Web application*).
2. **Nom** : `Allkin`.
3. Sous **URI de redirection autorisés** (*Authorized redirect URIs*), cliquez sur **Ajouter un URI** (*Add URI*) et collez l'URI de redirection de l'onglet « Service », **à l'identique** — protocole, port, pas de barre finale. Laissez « Origines JavaScript autorisées » vide, et « Use this client for an AI-powered agent » décoché.
4. **Créer**.

## 6. Copier l'ID client et le code secret

Google affiche les deux dans une fenêtre. **Copiez le code secret tout de suite : il n'est montré que cette fois.** Collez l'ID client et le code secret dans l'onglet « Service » d'Allkin.

Un code secret perdu : ouvrez le client dans la liste, **Ajouter un code secret** (*Add secret*), copiez le nouveau, et remplacez-le dans Allkin.

## 7. Connecter

Dans Allkin, cochez les produits et ce que vos agents peuvent faire de chacun, puis **Connecter**. Chez Google :

1. Choisissez votre compte.
2. « Google n'a pas validé cette application » : c'est votre propre application. Cliquez sur **Paramètres avancés** (*Advanced*), puis **Accéder à Allkin (non sécurisé)**.
3. **Cochez toutes les autorisations** que Google énumère — une case laissée vide sera refusée à vos agents ensuite — puis **Continuer**.

Chaque produit coché figure maintenant dans la liste de vos services sous son propre nom ; vous le donnez à un agent depuis la page de l'agent, comme n'importe quel service. Un agent qui a l'Agenda n'atteint pas vos mails.

Un changement fait dans la console Google peut mettre de cinq minutes à quelques heures à s'appliquer. Si la connexion échoue juste après un changement, patientez un peu et réessayez.

## Quand ça échoue

- **`redirect_uri_mismatch`** — l'URI déclarée chez Google n'est pas celle qu'Allkin a envoyée. Recopiez celle de l'onglet « Service », caractère pour caractère ; si vous ouvrez Allkin sous plusieurs adresses, déclarez chacune.
- **« Redirection non valide : doit se terminer par un domaine public de premier niveau »** ou **« doit utiliser https »**, à l'enregistrement du client — voyez « Avant de commencer ».
- **« Accès bloqué : Allkin n'a pas terminé la procédure de validation de Google »** (erreur 403 `access_denied`) — l'application est en Test et votre compte n'est pas parmi ses utilisateurs tests. Ajoutez-le (étape 4).
- **La connexion s'arrête au bout d'une semaine** — l'application est en Test. Reconnectez-vous, ou publiez-la (étape 4).
- **« Publier l'application » est grisé** — il manque à la page de branding la page d'accueil, les règles de confidentialité ou le domaine autorisé (étape 4). Rester en Test avec votre compte en utilisateur test fonctionne sans eux.
- **Un produit en erreur, « API has not been used in project… or it is disabled »** — son API n'est pas activée (étape 2), ou l'a été dans un autre projet.
- **Un agent reçoit un 403, « insufficient authentication scopes »** — une autorisation est restée décochée chez Google. Cochez l'autorisation du produit dans Allkin et reconnectez-vous, en cochant tout sur l'écran de Google.
- **`invalid_client`** — l'ID client ou le code secret est faux. Créez un nouveau code secret (étape 6).
- **« Accès bloqué : l'administrateur de votre organisation doit examiner cette application »** (Google Workspace) — l'administrateur approuve l'application dans la console d'administration, sous Sécurité → Commandes des API.

## Les produits

Cochez seulement ce dont vos agents ont besoin : « Lire les mails » suffit à un agent qui ne fait que lire. Cocher ou décocher un produit change ce que Google doit accorder : vous êtes renvoyé chez Google pour approuver la nouvelle liste. Un produit décoché perd son service, et les agents qui l'avaient le perdent.

## Bon à savoir

Envoyer un mail, partager un fichier et supprimer demandent votre confirmation à chaque fois, quel que soit l'agent. Un produit peut toujours être connecté seul, avec ses propres identifiants, depuis sa propre entrée du catalogue.
