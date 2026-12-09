# Artefacts, comptes et clés : quoi pour quoi

## En bref

On utilise ce repo dans **Claude Code, dans l'app Claude de bureau**. Pour préparer et montrer une démo, il te faut **ton compte Claude, et rien d'autre** : aucune clé API, aucun hébergement.

Tout ce que Claude Code produit pour le deuxième appel est un **artefact Claude** : une page privée sur claude.ai, avec un lien.

## Les artefacts utilisés

| Artefact | Type | À quoi il sert |
|---|---|---|
| Préparation de l'appel 2 | Page (`templates/preparation/`) | Pour toi : diagnostic, agents, offre, déroulé, objections, proposition |
| Audit | **Slides** (présentation) | À montrer au client au début de l'appel 2 |
| Démo d'un agent qui écrit ou répond (prospection, relances, posts, chatbot, agent vocal montré à l'écrit) | Page avec **Claude en direct** (`templates/artefact/`, publiée avec la capacité `sample`) | Le client tape un cas, Claude répond devant lui |
| Démo d'un tableau de bord de chiffres | **Data** | Leads, rendez-vous, ventes, coût par client, avec des données d'exemple |
| Démo d'un site ou d'écrans | **Design** (maquettes) | Une landing page, une refonte, les écrans de son futur outil |

Les types proposés (Slides, Data, Design…) dépendent du compte Claude. S'il en manque un, Claude Code fait une page artefact à la place.

## « Claude en direct » sans clé : comment ça marche

La page de démo est publiée avec la capacité de demander à Claude. Quand quelqu'un clique sur le bouton, **son propre compte Claude** répond. Pendant l'appel, c'est toi qui partages ton écran, donc c'est ton compte, comme si tu posais la question dans une conversation.

- La première fois, Claude te demande d'autoriser la page. Fais un essai avant l'appel.
- Si Claude n'est pas disponible pour la personne qui regarde, la page montre les exemples déjà écrits.

## Partager un artefact

Les artefacts sont **privés**. Claude Code ne peut pas les partager à ta place : pour envoyer un lien au client, ouvre l'artefact et utilise le menu Partager. Ne partage jamais la page de préparation, elle est pour toi.

## Les cas qui demandent un compte en plus

| Cas | Ce qu'il te faut | Clé API ? |
|---|---|---|
| Vrai test d'un agent vocal au téléphone | Un compte ElevenLabs, Vapi ou Retell. Tu crées l'agent sur leur site en collant `agent.md`. | Non. Leur clé seulement si tu veux que Claude Code crée l'agent à ta place. |
| Vidéo d'exemple pour un agent de contenu | Un outil vidéo branché à Claude Code (une skill de montage ou un connecteur vidéo) | Selon l'outil |

## Après la signature (production)

Là, l'agent doit tourner tout seul, hors de Claude. Tout se crée **au nom du client** :

| L'agent | Ce que le client doit avoir |
|---|---|
| Page en ligne utilisée chaque jour | Un compte Vercel, et une clé Anthropic si la page appelle l'IA |
| Tâche automatique (prospecter, relancer, publier) | Un compte Trigger.dev (`TRIGGER_SECRET_KEY`), une clé Anthropic, et les accès aux outils à brancher (boîte mail, CRM…) |
| Agent vocal | Un compte sur la plateforme vocale, un numéro, son agenda |
| Claude Code sur un serveur | Un serveur Hetzner et une clé Anthropic |

## La règle pour Claude Code

- Par défaut, il construit tout **sans clé**, en artefacts.
- S'il a vraiment besoin d'une clé, il **s'arrête et te demande** : laquelle, pourquoi, où la créer, et combien elle peut coûter. Il ne continue pas sans ta réponse.
- Tu mets la clé toi-même dans le fichier `.env` (copie `.env.example`), qui ne part jamais sur GitHub. Ne la colle pas dans la conversation.
