# Quelle clé pour quelle démo ?

## En bref

**Pour préparer et montrer une démo, tu n'as besoin d'aucune clé API.**

Ton abonnement Claude Code (ou Codex) suffit. C'est lui qui lit l'appel, écrit le diagnostic, écrit les exemples de résultats et construit la démo. La démo est une **coquille vide** : une page avec des boutons et des résultats déjà écrits. Elle n'a pas besoin d'appeler une IA pendant que tu la montres.

Une clé API ne sert qu'à une chose : **faire tourner un agent tout seul, en dehors de Claude Code.** Par exemple, une page en ligne où le client tape un texte et l'IA répond en direct, ou une tâche qui prospecte chaque matin. C'est le cas en production (après la signature), et c'est alors **la clé du client**, sur **son** compte.

> Ton abonnement Claude Code et une clé API sont deux choses différentes. L'abonnement te permet d'utiliser Claude Code. Une clé API, qui se crée sur console.anthropic.com et se paie à l'usage, permet à un programme d'appeler Claude sans toi.

## Démo par démo

| Démo | Ce qu'il te faut | Clé API ? |
|---|---|---|
| **Une interface** (création de contenu, prospection, LinkedIn, chatbot, relances…) | Rien. Claude Code crée une page HTML avec des résultats d'exemple tirés du métier du client. Tu l'ouvres dans ton navigateur et tu la montres en partage d'écran. | Non |
| **Un lien à envoyer au client** | Soit un **artefact Claude** : dans l'app Claude, demande « publie cette page en artefact ». C'est inclus dans ton compte Claude. Soit **Vercel** : un compte gratuit, puis `npx vercel` ; il te demande de te connecter, sans clé. | Non |
| **Le client tape ses propres cas et l'IA répond en direct** | Le template `dashboard-vercel/` et une clé Anthropic. Rarement utile pour une démo, la coquille vide suffit. | Oui : `ANTHROPIC_API_KEY` |
| **Un agent vocal** | Un compte sur ElevenLabs, Vapi ou Retell. Claude Code prépare les textes de l'agent (`agent.md`). Tu les colles dans leur site, et tu testes l'agent depuis le navigateur ou avec un numéro de test. | Non si tu le crées à la main sur leur site. La clé de la plateforme seulement si tu veux que Claude Code le crée pour toi. |
| **Un agent qui tourne tout seul** (prospecter, relancer, publier) | Pour la démo, rien : tu montres l'interface avec des résultats d'exemple. | Non pour la démo |
| **Un agent sur un serveur** (Claude Code sur Hetzner) | Pour la démo, rien : tu montres ce qu'il produit, sur des fichiers d'exemple. | Non pour la démo |

Récupérer l'appel Fathom ne demande pas de clé non plus : le lien doit juste être partagé publiquement.

## Après la signature (production)

Là, l'agent doit tourner tout seul. Tout se crée **au nom du client** :

| L'agent | Ce que le client doit avoir |
|---|---|
| Page en ligne qui appelle l'IA | Un compte Vercel et une clé Anthropic |
| Tâche automatique (Trigger.dev) | Un compte Trigger.dev (`TRIGGER_SECRET_KEY`), une clé Anthropic, et les accès aux outils à brancher (boîte mail, CRM…) |
| Agent vocal | Un compte sur la plateforme vocale, un numéro, son agenda |
| Claude Code sur un serveur | Un serveur Hetzner et une clé Anthropic |

## La règle pour Claude Code

- Par défaut, il construit des démos **sans clé**.
- S'il a vraiment besoin d'une clé, il **s'arrête et te demande** : laquelle, pourquoi, où la créer, et combien elle peut coûter. Il ne continue pas sans ta réponse.
- Tu mets la clé toi-même dans le fichier `.env` (copie `.env.example`), qui ne part jamais sur GitHub. Ne la colle pas dans la conversation.
