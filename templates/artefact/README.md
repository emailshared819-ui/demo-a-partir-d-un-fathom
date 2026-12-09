# Template · Page de démo avec Claude en direct

La page de démo de l'agent prioritaire, publiée en **artefact Claude**. Le client voit sa future semaine avec l'agent, puis tape un cas de son métier : **Claude répond en direct**, avec le compte Claude de la personne qui regarde, sans clé API.

## Personnaliser
Claude Code modifie le bloc `DEMO` en haut du script :
- `titre`, `soustitre`, `roi` (chiffres d'exemple marqués « (exemple) »), `etapes` (sa semaine avec l'agent) ;
- `essai.mode` : `"essai"` (un cas → un résultat) ou `"conversation"` (une fenêtre de chat, pour un chatbot ou un agent vocal montré à l'écrit) ;
- `essai.consigne` : les instructions de l'agent, écrites à partir de l'appel (métier, cible, ton, règles, format) ;
- `essai.exemples` : 2 ou 3 cas avec leur résultat déjà écrit, qui servent de point de départ et de secours ;
- `semaine` : ce que l'agent a fait « cette semaine » (exemples), ou `null` ;
- les couleurs dans `:root` et le `<title>` (2 à 4 mots).

## Publier
Avec l'outil **Artifact**, en déclarant `capabilities: {"sample": {}}`. Sans cette capacité, la page n'affiche que les exemples.

## Montrer
- **En appel** : ouvre l'artefact et partage ton écran. Fais un essai avant : la première fois, Claude te demande d'autoriser la page.
- **Par lien** : partage l'artefact depuis le menu Partager.
