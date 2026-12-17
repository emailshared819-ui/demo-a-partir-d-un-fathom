# Artefacts, comptes et clés : quoi pour quoi

## En bref

On utilise ce repo dans **Claude Code, dans l'app Claude de bureau**. Pour préparer et montrer une démo, il te faut **ton compte Claude, et rien d'autre** : aucune clé API, aucun hébergement.

Tout ce que Claude Code produit pour le deuxième appel est un **artefact Claude** : une page privée sur claude.ai, avec un lien.

## Les artefacts utilisés

| Artefact | Type | À quoi il sert |
|---|---|---|
| **Démo** | Page avec **Claude en direct** (`templates/artefact/`, publiée avec la capacité `sample`) | Le futur outil du client : agents animés, fiches Input · Contexte · Output, onglet Abonnement |
| **Devis** | Page (`templates/devis/`) | Le prix, la TVA, le délai, le paiement, la signature |
| Préparation de l'appel (option) | Page (`templates/preparation/`) | Pour toi : diagnostic, déroulé, objections |
| Audit (option) | **Slides** (présentation) | Où il en est, pourquoi ça bloque, ce qui marche ailleurs |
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

## L'IA des agents : l'abonnement Claude du client (règle par défaut)

Les agents du client tournent sur **son propre abonnement Claude**, via **Claude Code** :

- Il prend un abonnement **Claude Pro** à son nom. Claude Code est inclus, et son usage partage les limites de l'abonnement. Si ses agents travaillent beaucoup, il passe à **Claude Max**. Prix sur https://claude.com/pricing, à vérifier le jour même (affichés en dollars, prix en euros au paiement).
- Claude Code est installé sur **son ordinateur** et connecté à **son compte**. Son tableau de bord et ses agents passent par là (`claude -p` pour une tâche lancée à heure fixe).
- Résultat : **pas de clé API, pas de crédits à recharger**, un prix fixe par mois. Dans la démo, chaque action est « Inclus », avec son poids sur les limites (léger, moyen, lourd).

Ce qu'il faut savoir, et dire au client :

- **Une personne, un abonnement.** L'abonnement sert à son usage à lui. On ne fait jamais passer les demandes de plusieurs personnes (ses clients, son équipe) par le même abonnement. Pour un outil utilisé par plusieurs personnes : chacun son abonnement, ou des crédits API (voir plus bas).
- **Ses données.** Les offres Pro et Max suivent les conditions des particuliers. Il désactive le réglage « Aider à améliorer Claude » pour que ses conversations n'entraînent pas les modèles ; on le vérifie à la livraison. Il n'y a pas d'accord de traitement des données. S'il lui en faut un (entreprise, santé, pharma, données de clients), propose l'offre Team ou Enterprise, ou des crédits API à son nom.
- **Les limites d'usage.** Si les agents touchent souvent la limite, ils attendent qu'elle se réinitialise : rien n'est perdu. On passe alors à Max.
- **Les tâches à heure fixe** tournent quand l'ordinateur est allumé (planificateur de l'ordinateur, gratuit). Pour un agent qui doit tourner jour et nuit : un petit serveur à son nom, Claude Code connecté à son abonnement (`templates/claude-code-vps/`).

**Exception : les crédits API.** Si le client ne peut pas avoir d'abonnement Claude, ou si l'outil sert à plusieurs personnes depuis un serveur, l'IA passe par des crédits à recharger sur un compte à son nom (Claude Platform, ou OpenRouter pour d'autres modèles et les images). L'onglet de la démo montre alors un solde et une recharge (`recharge: {...}` dans le bloc `credits`), et le coût de chaque action se calcule comme indiqué plus bas.

## Les autres outils des agents, et ce qu'ils coûtent (onglet Abonnement de la démo)

Ce sont les outils qu'on branche le plus souvent. **Les prix changent : Claude Code les vérifie sur la page officielle le jour de la génération**, et écrit la date et le lien dans la démo. Les repères ci-dessous servent seulement à savoir quoi chercher.

| Besoin | Outil habituel | Type | Repère de prix (à revérifier) | Page officielle |
|---|---|---|---|---|
| Invitations, messages, relances et recherche sur LinkedIn | Unipile | Abonnement | Un minimum mensuel couvre jusqu'à 10 comptes connectés, sans coût par message (vu à 49 €/mois en décembre 2026) | https://www.unipile.com/pricing/ |
| Publier les posts à l'heure prévue | Buffer | Gratuit au départ | Offre gratuite : 3 réseaux, 10 posts programmés par réseau ; offre payante par réseau au-delà | https://buffer.com/pricing |
| L'IA qui écrit (posts, messages, relances, bilans) | Claude Pro (ou Max), via Claude Code | Abonnement | Pro vu à 20 $/mois (17 $/mois en annuel) en décembre 2026 ; Max au-dessus | https://claude.com/pricing |
| Lancer les agents à heure fixe | Le planificateur de son ordinateur, qui lance Claude Code | Gratuit | Rien à ajouter ; l'ordinateur doit être allumé | — |
| Seulement dans le cas d'exception : l'IA en crédits, ou des images générées | Claude Platform, OpenRouter | Crédits à recharger | Prix par million de tokens selon le modèle (OpenRouter ajoute des frais à chaque achat de crédits) | https://platform.claude.com/docs/en/about-claude/pricing · https://openrouter.ai/models |
| Envoyer des emails depuis sa boîte | Gmail, Outlook | Déjà payé | Rien à ajouter | — |
| Fichier de prospects | Google Sheets, Excel | Déjà payé ou gratuit | Rien à ajouter | — |

Dans le cas d'exception seulement, comment calculer les crédits IA d'un agent : (tokens lus × prix d'entrée + tokens écrits × prix de sortie) ÷ 1 000 000, par action, multiplié par le volume du mois. Un post qui s'appuie sur des extraits de livres lit plus qu'une relance de trois lignes. Écris toujours la base de calcul et marque le résultat « estimation ».

## Après la signature (production)

Par défaut, l'agent tourne avec Claude Code, connecté à **l'abonnement Claude du client**, sur son ordinateur. Tout se crée **au nom du client** :

| L'agent | Ce que le client doit avoir |
|---|---|
| Tableau de bord et agents (cas par défaut) | Un abonnement Claude Pro ou Max à son nom, Claude Code installé sur son ordinateur et connecté à son compte |
| Page en ligne utilisée chaque jour, par plusieurs personnes (exception) | Un compte Vercel, et une clé Anthropic si la page appelle l'IA |
| Tâche automatique (prospecter, relancer, publier) | Par défaut : le planificateur de son ordinateur, qui lance Claude Code. Sinon : un compte Trigger.dev (`TRIGGER_SECRET_KEY`) et une clé Anthropic. Dans les deux cas, les accès aux outils à brancher (boîte mail, CRM…) |
| Agent vocal | Un compte sur la plateforme vocale, un numéro, son agenda |
| Claude Code sur un serveur, jour et nuit | Un serveur Hetzner, Claude Code connecté à son abonnement (ou une clé Anthropic) |

## La règle pour Claude Code

- Par défaut, il construit tout **sans clé**, en artefacts.
- S'il a vraiment besoin d'une clé, il **s'arrête et te demande** : laquelle, pourquoi, où la créer, et combien elle peut coûter. Il ne continue pas sans ta réponse.
- Tu mets la clé toi-même dans le fichier `.env` (copie `.env.example`), qui ne part jamais sur GitHub. Ne la colle pas dans la conversation.
