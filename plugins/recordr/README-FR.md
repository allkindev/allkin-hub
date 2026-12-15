# Recorder

Enregistre une réunion, un appel ou une note pour vous-même, écrit ce qui se dit au fil de la
parole et sépare les interlocuteurs : un bloc par prise de parole, une couleur par voix. L'audio
peut être gardé pour réécouter ; chaque enregistrement se retrouve par ses mots, ses étiquettes et
ses marqueurs, et s'envoie à l'un de vos agents pour un compte rendu. La reconnaissance est faite
par un **service audio** connecté à Allkin — aujourd'hui [Soniox](https://soniox.com), un service
en ligne payant à l'usage.

Recorder s'appelait Recordr jusqu'à la version 1.0.10. Ses enregistrements sont les mêmes ; ils
sont tous dans la bibliothèque.

## Mise en route

1. **Services › Ajouter › Soniox** : collez la clé API créée sur
   [console.soniox.com](https://console.soniox.com). La clé est gardée par Allkin, pas par
   l'intégration.
2. Sur la page de l'intégration, accordez les droits **Réseau** et **Interface**, choisissez ce
   service dans **Service audio**, cochez **Autoriser le démarrage en service**, puis enregistrez
   et rechargez la page.
3. Ouvrez **Recorder** depuis la fenêtre Système (le logo), appuyez sur **Nouvel enregistrement**
   puis sur **Enregistrer**, et autorisez le micro quand le navigateur le demande.

## Le micro demande HTTPS

Un navigateur ne donne le micro qu'à une page servie en **HTTPS** (ou sur `localhost`). Allkin
ouvert par `http://192.168.x.x:9191` ne l'obtiendra pas : passez par son adresse HTTPS
(`tailscale serve`, Caddy…). Recorder le dit quand c'est le cas.

## La bibliothèque

La page s'ouvre sur vos enregistrements, jour par jour : le titre, les premiers mots, les
étiquettes, les voix, l'heure, la durée, et deux repères — l'audio a été gardé, l'enregistrement a
été envoyé à un agent.

- **Rechercher dans tout ce qui a été dit** — le champ de la barre lit le texte de tous les
  enregistrements, leurs titres, leurs étiquettes et leurs marqueurs ; chaque ligne montre alors le
  passage trouvé, et combien de fois.
- **Tous / Avec audio / Non envoyés**, **Étiquettes**, **Par date / durée / titre** — pour
  restreindre et ordonner la liste.
- Un clic ouvre un enregistrement ; « ⋯ » l'ouvre, l'envoie à un agent ou le supprime.
- Le pied compte les enregistrements, le temps de parole et l'audio gardé, et porte **Nouvel
  enregistrement**.

## Nouvel enregistrement

La fenêtre demande d'où vient le son et ce qu'il faut en faire. Ses choix sont gardés pour la
prochaine fois, sur tous vos appareils.

- **Micro**, **Son de l'ordinateur** ou **Les deux** — le son de l'ordinateur est un onglet ou une
  fenêtre que vous partagez avec son audio (une visio) : le navigateur montre son propre sélecteur.
  Chrome et Edge sur un ordinateur le savent ; les autres navigateurs — Firefox, Safari, Allkin
  Client sur Mac — ne partagent que l'image, et les téléphones ne proposent que le micro. Activez
  le partage du son dans le sélecteur avant de valider. **Sur Mac**, le son d'une fenêtre ou de
  l'écran entier demande une version récente de Chrome et de macOS ; si le sélecteur ne le propose
  pas, ouvrez la vidéo ou la visio dans un onglet de Chrome et partagez cet onglet. Un partage
  arrivé sans son n'enregistre rien : la fenêtre revient et le dit.
- **Micro** — lequel, avec son niveau : il bouge quand vous parlez. **Atténuer le bruit** demande
  au navigateur d'amortir le clavier, une ventilation, l'écho de la pièce.
- **Garder l'audio** — environ 30 Mo par heure, sur la machine d'Allkin. **Supprimer l'audio
  après** 30 jours, 90 jours ou un an : le texte, lui, reste.
- **Arrêt automatique** — après 2, 5 ou 15 minutes sans un mot : le service audio facture la durée
  de la connexion, silences compris.
- **Langue parlée** — indiquée, elle améliore la reconnaissance ; « Automatique » laisse le service
  la reconnaître.
- **Vocabulaire** — noms propres et termes du métier que le service doit reconnaître.
- **À l'arrêt** — envoyer le texte à un agent pour un compte rendu, et le copier dans le dossier
  partagé.

## Pendant l'enregistrement

L'enregistrement en cours se tient en tête de la bibliothèque sur une carte sombre — son état, ses
derniers mots, le son entendu, sa durée — avec **marqueur**, **pause** et **arrêt** ; **Ouvrir**
montre son texte à mesure qu'il arrive. Les mots en gris ne sont pas encore définitifs : le service
peut les corriger pendant une seconde ou deux.

- **Marqueurs** — le drapeau, ou la touche **M**, marque l'instant. Un marqueur se nomme ensuite
  d'un clic ; il apparaît dans le texte et sur le lecteur.
- **Pause** — ou la barre d'espace. Une pause garde la connexion (et la numérotation des voix) ;
  après dix minutes elle est relâchée, et la reprise en ouvre une nouvelle.
- **Il continue en arrière-plan** — vous pouvez passer à un autre onglet d'Allkin, du navigateur,
  ou à une autre fenêtre. Fermer l'onglet de Recorder arrête l'enregistrement, qui est sauvegardé.
- **Reconnexion automatique** — si la connexion au service audio tombe, Recorder la rétablit seul
  (pendant cinq minutes au plus). Un trait « Reprise de l'écoute » marque l'endroit : le service
  renumérote alors les voix.

## Un enregistrement

- **Voix** — le service distingue les voix ; il ne sait pas qui parle. Un clic sur
  « Interlocuteur 1 » nomme la voix partout, dit « C'est moi », ou la **fusionne** avec une autre
  quand le service a pris une personne pour deux.
- **Lecteur** — quand l'audio a été gardé : lecture, ± 10 s, vitesse, et tout l'enregistrement en
  forme d'onde où cliquer. Un clic sur l'horaire d'une prise de parole lit à partir de là ; la
  prise de parole entendue est éclairée.
- **Corriger** — un clic dans un texte permet de le corriger : Entrée garde la correction, Échap
  l'abandonne. Un texte vidé retire la prise de parole.
- **Rechercher** — le champ de la barre (ou Ctrl/⌘ + F) cherche dans cet enregistrement ; Entrée
  passe au résultat suivant.
- **Étiquettes** — « + Étiquette » range l'enregistrement ; la bibliothèque filtre par étiquette.
- **Exporter** — Markdown (`.md`), texte brut (`.txt`) ou sous-titres (`.srt`), copier le texte,
  ou copier un fichier Markdown dans le dossier partagé (`recordr/`), que tous les agents lisent.
- **⋯** — afficher ou masquer les horaires, supprimer l'audio seul, supprimer l'enregistrement.

## Envoyer à un agent

**Envoyer à un agent** demande à qui, pour quoi faire — un compte rendu, une liste d'actions, un
courriel de suivi, des citations exactes, ou une demande à vous — et envoie le texte, avec ses
noms, ses horaires et ses marqueurs, dans la conversation de cet agent, qui s'ouvre à côté de la
page. L'agent garde exactement les droits de sa page et ne reçoit jamais l'audio.

## Où va l'audio, où reste la clé

La clé du service audio ne quitte pas Allkin. À chaque enregistrement, Recorder demande à Allkin
une **clé temporaire** (deux minutes, le temps d'ouvrir la connexion) ; l'audio à transcrire part
ensuite du navigateur directement chez le service. L'audio que vous gardez est enregistré par le
navigateur et envoyé à la machine d'Allkin morceau par morceau
(`plugin-data/recordr/data/audio/`), à côté des textes (`plugin-data/recordr/data/transcripts/`).
L'intégration elle-même ne voit aucune clé.

## Limites

- **Fermer l'onglet de Recorder, ou recharger la page, arrête l'enregistrement.** Ce qui était
  transcrit et enregistré est déjà sauvegardé.
- **Un seul micro pour plusieurs personnes** : quand on se coupe la parole ou qu'on est loin du
  micro, l'attribution se trompe. Un micro de table posé au milieu aide beaucoup.
- **Sur un téléphone**, l'écran doit rester allumé et le navigateur au premier plan : Recorder
  demande au système de ne pas verrouiller l'écran, mais il peut refuser en mode économie
  d'énergie, et un téléphone coupe le micro d'un navigateur passé en arrière-plan.
- **Un enregistrement de plusieurs heures** : le lecteur lit tout l'audio une fois pour en
  trouver la durée.
- **Soniox facture la durée de la connexion**, pause comprise (d'où le relâchement après dix
  minutes), et une connexion dure cinq heures au plus ; au-delà, Recorder en rouvre une.
- **Confidentialité** : l'audio part chez le service audio, depuis le navigateur. Enregistrer des
  personnes suppose leur accord.

## Réglages

| Réglage | Rôle |
|---|---|
| Port local | Port du service sur `127.0.0.1` ; à changer seulement s'il est déjà pris. |
| Service audio | Le service connecté qui transcrit (ajouté dans **Services**). Obligatoire. |
| Modèle | Vide = le modèle temps réel par défaut du service ; sinon son nom exact. |

La langue parlée se choisit dans la fenêtre « Nouvel enregistrement ».

## Droits demandés

- **Réseau** — le service écoute sur un port local, pour garder les enregistrements.
- **Interface** — la page de Recorder : son onglet et son entrée dans la fenêtre Système.

## Quand cela ne fonctionne pas

- **« Le service de Recorder n'est pas démarré »** — ouvrez la page de l'intégration : son état,
  son journal et le bouton Redémarrer s'y trouvent.
- **« Aucun service audio n'est choisi »** — ajoutez Soniox dans Services, puis choisissez-le dans
  les réglages de l'intégration.
- **Rien ne s'écrit** — vérifiez le niveau du micro dans la fenêtre « Nouvel enregistrement », et
  le solde du compte du service audio.
