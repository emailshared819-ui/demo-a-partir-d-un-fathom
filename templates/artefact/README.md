# Template · La démo : le futur outil du client

Une petite application, publiée en **artefact Claude**, qui montre au client à quoi ressemblera son outil : ses agents dans l'ordre où ils travaillent, ses outils connectés (Gmail, LinkedIn, Google Sheets…), ses réglages, et **un gros bouton par agent** qui fait apparaître le résultat à l'écran (des leads ligne par ligne, des emails qui s'écrivent, des posts…).

Elle n'a pas besoin de fonctionner pour de vrai. Elle doit être simple, visible, et donner envie.

## Ce qu'on y voit
- **Tableau de bord** : les agents en chaîne, et « Lancer mes agents » qui les fait travailler l'un après l'autre.
- **Un écran par agent**, selon sa vue :
  - `table` : une liste qui se remplit ligne par ligne (leads, devis, rendez-vous) ;
  - `inbox` : une boîte mail ou une messagerie où les messages arrivent, avec « Valider et envoyer », « Modifier », « Réécrire avec l'IA » ;
  - `composer` : un générateur avec un bouton par type de contenu (posts LinkedIn, scripts…) et un aperçu réaliste . Pour un contenu qui n'est pas un post de réseau social (page de site, annonce, email), mets `reseau: false` sur l'agent : l'aperçu n'affiche plus « J'aime / Commenter / Republier » ;
  - `sequence` : les relances, avec leurs délais modifiables ;
  - `chat` : une fenêtre de discussion avec des questions types (chatbot, agent vocal montré à l'écrit).
- **Réglages** : cible, offre, ton, signature, règles, modifiables pendant la démo.
- **Connexions** : ses outils, et ce que les agents en font.

## Personnaliser
Remplis seulement le bloc `DEMO` en bas de la page (voir l'étape 5 de `CLAUDE.md`). Tout le contenu est écrit à l'avance, pour que chaque bouton montre un résultat même sans Claude.

## Publier
Avec l'outil **Artifact** et `capabilities: {"sample": {}}`. Dans ce cas, « Réécrire avec l'IA » et les générateurs font écrire Claude en direct, avec le compte Claude de la personne qui regarde (la première fois, Claude demande d'autoriser la page).
