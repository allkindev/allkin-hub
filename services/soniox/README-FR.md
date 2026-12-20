# Soniox

Transcription de la parole, en direct et sur des fichiers enregistrés, avec séparation des interlocuteurs, et synthèse vocale. Chaque minute d'audio est facturée par Soniox.

## La clé

**<https://console.soniox.com>** → un projet → **API Keys → Create API key**.

## Bon à savoir

Un projet Soniox vit dans **une région**, et sa clé ne marche que là. L'adresse préremplie est celle des États-Unis ; pour un projet créé dans une autre région, remplacez-la par `https://api.eu.soniox.com` (Union européenne), `https://api.jp.soniox.com` (Japon) ou `https://api.in.soniox.com` (Inde). Une clé utilisée contre la mauvaise région est refusée comme une clé fausse.

L'écoute d'un micro passe par l'intégration **Recorder** : choisissez ce service dans ses réglages. L'audio part alors du navigateur directement chez Soniox, avec une clé qui vit deux minutes ; la vraie clé reste dans Allkin.

Sur la page de ce service, **Ce que ce service fait pour les agents** active la transcription et la voix. Tout agent à qui ce service est accordé peut alors transcrire un fichier audio ou vidéo de son dossier (64 Mo au plus, cinq heures de son) et dire un texte. Quand plusieurs personnes parlent, le texte désigne chacune par un numéro. Une fois le texte lu, Allkin efface le fichier et sa transcription chez Soniox.

La voix est Maya, sauf si vous en nommez une autre à l'agent : Daniel, Emma, Claire, Adrian, Lucia…
