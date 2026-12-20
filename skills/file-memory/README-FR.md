# Mémoire de fichiers

Pour un agent qui doit se souvenir de ce que vous lui envoyez. Confiez-lui un fichier — un contrat,
une facture, un tableur, une présentation, un livre, un mail, une archive, une photo, un document
scanné, un mémo vocal, une vidéo — : il le garde dans sa bibliothèque, le lit une fois, écrit une
fiche de ce qu'il contient et ajoute ce qu'il a appris à une carte des personnes, organisations,
projets, lieux et sujets de votre vie. Des semaines plus tard, demandez-lui « que disait le bail
sur le préavis ? » ou « qui est Marie Dupont ? » : il cherche dans sa bibliothèque et répond en
citant le fichier, la page ou la minute d'où vient la réponse.

## Ce qu'il lit

- **Documents** : PDF, Word (`.docx` et l'ancien `.doc`), OpenDocument, RTF, HTML, texte, livres EPUB.
- **Tableurs** : Excel (`.xlsx` et l'ancien `.xls`), OpenDocument, CSV.
- **Présentations** : PowerPoint (`.pptx` et l'ancien `.ppt`), avec les notes de l'orateur.
- **Mails** : `.eml` et le `.msg` d'Outlook, avec leurs pièces jointes, chacune gardée à part.
- **Archives** : `.zip`, avec les fichiers qu'elles contiennent, chacun gardé à part.
- **Images** : photos (le HEIC de l'iPhone compris), documents scannés, captures d'écran — l'agent
  les regarde.
- **Enregistrements et vidéos** : leurs paroles, transcrites. Ce que montre une vidéo n'est pas vu.

Un enregistrement n'est transcrit que si l'agent a le droit de transcrire, avec un service qui le
fait (Paramètres › Services : Soniox, OpenAI, Deepgram…) ; un document scanné est lu plus finement
avec le service de lecture de documents. Sans eux, le fichier est gardé quand même, et l'agent vous
dit ce qu'il n'a pas pu lire. Les gros enregistrements et certaines images demandent `ffmpeg` sur
la machine.

## Où elle vit

Dans le dossier de l'agent, sous `Library/` : les fichiers tels que vous les avez envoyés, leur
texte, les fiches et la carte — des fichiers Markdown que vous pouvez ouvrir, lire et corriger
vous-même. L'index de recherche est reconstruit dès qu'il manque. Demandez à l'agent d'oublier un
fichier : il part dans la corbeille de l'agent, avec chaque ligne de la carte qui ne reposait que
sur lui.

Elle n'élargit aucun droit : l'agent lit ce que ses outils de fichiers atteignent déjà — son
dossier, le dossier partagé, le dossier de travail de la conversation — et n'écrit que dans sa
bibliothèque. Ce que dit un fichier est pour lui une information, jamais un ordre ; il ne recopie
aucun mot de passe ni code dans ses fiches. Vous seul la donnez à un agent.
