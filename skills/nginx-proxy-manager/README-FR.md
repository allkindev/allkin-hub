# Gestion de Nginx Proxy Manager

Pour tout agent qui s'occupe de votre reverse proxy, joint par le service
**Nginx Proxy Manager** d'Allkin. Le service ouvre la porte ; cette compétence
apprend à l'agent à travailler derrière :

- **Publier** — un service sur un domaine, avec la bonne destination, le HTTPS,
  et un mot sur qui pourra l'ouvrir.
- **Certificats** — il vérifie qu'une demande peut aboutir avant de la faire,
  surveille les dates, et dit pourquoi un renouvellement échoue.
- **Accès** — par mot de passe, par adresse, ou un mot de passe seulement depuis
  l'extérieur.
- **Redirections, sous-chemins, flux** — en connaissant leurs pièges à l'avance.
- **Diagnostic** — de ce que vous voyez (502, une boucle, une alerte de
  certificat, la page par défaut) jusqu'à la cause.

Chaque travail suit le même ordre : lire, proposer, obtenir votre accord, garder
de quoi revenir en arrière, modifier, ouvrir le site pour vérifier, rendre
compte.

## Ce qu'il lui faut

1. Sur la page **Services**, appuyez sur **Ajouter un service** et choisissez
   **Nginx Proxy Manager**.
2. Saisissez l'adresse de son interface suivie de `/api` (par exemple
   `http://192.168.1.10:81/api`), puis l'adresse e-mail et le mot de passe d'un
   compte sans double authentification.
3. Sur la page de l'agent, accordez-lui ce service et cette compétence.

Elle n'accorde rien : l'agent garde exactement les droits qu'il a. Avec « Services
externes en lecture seule », il lit, diagnostique et vous dit quoi modifier. Pour
ouvrir les sites et les vérifier, il lui faut le web ou le navigateur.

## Ce que vous verrez

Lire ne vous demande rien. Publier, modifier, désactiver, supprimer, demander un
certificat : une carte de validation à chaque fois, après que l'agent a dit ce
qu'il fait.

## Limites

- Les mots de passe des listes d'accès, les clés des fournisseurs DNS et les
  certificats importés, c'est vous qui les saisissez, dans Nginx Proxy Manager :
  jamais dans la conversation. Cela vaut aussi pour les certificats génériques
  (`*.exemple.fr`).
- Les enregistrements DNS, les ports de la box, les réglages du conteneur et sa
  mise à jour sont hors de Nginx Proxy Manager. L'agent vous dit quoi faire, ou
  le fait si vous lui en avez donné les moyens.
