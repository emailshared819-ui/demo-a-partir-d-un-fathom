# Template · La démo : le futur outil du client

Une petite application, publiée en **artefact Claude**, qui montre au client à quoi ressemblera son outil. Elle n'a pas besoin de fonctionner pour de vrai : elle doit être simple, vivante, à ses couleurs, et lui faire comprendre **comment chaque agent travaille**.

L'exemple du fichier est fictif (un cuisiniste, « Atelier Martin »).

## Ce qu'on y voit
- **Tableau de bord** : « Bonjour <prénom> », une **bannière façon profil LinkedIn** du client (son accroche, son mot-clé en couleur, ses piliers, ses initiales, son titre, sa phrase signature), puis ses agents en **petits employés animés** (un crayon qui écrit, une loupe qui cherche, une enveloppe qui part, une horloge qui sonne, des barres qui montent, des bulles qui tapent). « Lancer mes agents » les fait travailler l'un après l'autre, avec des bulles qui disent ce qu'ils font. En dessous : un tableau « tes agents en un coup d'œil » et un fil d'activité « en direct ».
- **Un écran par agent** : son petit employé, le gros bouton, sa **fiche Input · Contexte · Output** (quand il se lance, ce qu'il reçoit, ce qu'il sait toujours, ce qui change à chaque tâche, ce qu'il rend, ce que ça coûte, s'il faut valider), puis le résultat selon sa vue :
  - `table` : une liste qui se remplit ligne par ligne ;
  - `inbox` : une boîte mail ou une messagerie, avec « Valider et envoyer », « Modifier », « Réécrire avec l'IA » ;
  - `composer` : un générateur de posts avec un aperçu réaliste, un petit crayon qui écrit pendant la rédaction, et l'**image du post à la charte du client** (`visuels`). `reseau: false` cache « J'aime / Commenter » pour un contenu qui n'est pas un post ;
  - `sequence` : les relances, avec leurs délais modifiables ;
  - `stats` : des chiffres et des barres ;
  - `chat` : une fenêtre de discussion (chatbot, agent vocal montré à l'écrit).
- **Réglages** : cible, offre, ton, signature, règles, modifiables pendant la démo.
- **Connexions** : ses outils, ce que les agents en font et ce qu'ils coûtent.
- **Abonnement** : ce que le client paiera chaque mois. Par défaut, l'IA tourne sur **son abonnement Claude, via Claude Code** : le résumé, une carte par outil (Claude Pro d'abord, puis gratuit, déjà payé, à chiffrer), chaque action « Inclus » avec son poids (léger, moyen, lourd). Dans le cas d'exception aux crédits API, `recharge: {...}` ajoute un solde avec recharge (automatique ou non).

## Personnaliser (3 endroits)
1. **La charte** : le bloc « CHARTE DU CLIENT » en haut du `<style>`. Ses couleurs en clair et en sombre, `--serif` pour la police des titres (à charger aussi dans le `<link>` Google Fonts), `--ban-*` pour la bannière, `--vis-*` pour les images de posts. Prends-les sur son LinkedIn ou son site (voir l'étape 3 de `CLAUDE.md`).
2. **Le `<title>`** : « Nom de son activité · Agents ».
3. **Le bloc `DEMO`** en bas de la page (voir l'étape 5 de `CLAUDE.md`) : `app`, `client`, `banniere`, `connexions`, `reglages`, `activite`, `enDirect`, `agents` (avec `equipe` et `fiche` pour chacun) et `credits` (affiché dans l'onglet Abonnement).

Tout le contenu est écrit à l'avance, pour que chaque bouton montre un résultat même sans Claude.

## Vérifier
Ouvre `file://…/demo.html?v=1` dans le navigateur intégré. Une page locale garde son état : pour repartir de zéro, rouvre-la avec un autre `?v=`. Teste « Lancer mes agents », chaque agent, l'onglet Abonnement.

## Publier
Avec l'outil **Artifact** et `capabilities: {"sample": {}}`. « Réécrire avec l'IA » et les générateurs font alors écrire Claude en direct, avec le compte Claude de la personne qui regarde (la première fois, Claude demande d'autoriser la page).
