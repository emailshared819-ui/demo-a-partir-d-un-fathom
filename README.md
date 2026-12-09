# Démo automatisée à partir d'un Fathom

Tu as fait le premier appel avec un client (le **diagnostic** de la méthode DDDC) et il est enregistré sur Fathom.
Tu colles le lien dans Claude Code. Il te prépare le deuxième appel :

- le **diagnostic** : comment ton client trouve ses clients aujourd'hui, son vrai problème, et les agents qui peuvent l'aider (d'abord ceux qui lui ramènent des clients, ensuite ceux qui lui font gagner du temps) ;
- l'**analyse à lui montrer** : pourquoi ça ne marche pas aujourd'hui, et ce qui marche chez les autres dans sa niche ;
- la **démo** de l'agent prioritaire, construite et personnalisée pour lui, prête à montrer en partage d'écran ;
- l'**offre** et le **plan d'hébergement** (artefact Claude, dashboard Vercel, automatisation Trigger.dev, agent vocal, Claude Code sur un serveur) ;
- le **déroulé du deuxième appel** : le message pour le proposer, l'ordre de la démo, le prix, les objections.

## Utilisation en 1 message

Dans n'importe quelle conversation Claude Code, colle :

```text
Clone https://github.com/emailshared819-ui/demo-a-partir-d-un-fathom, va dans le dossier, lis CLAUDE.md et applique-le à cet appel : https://fathom.video/share/XXXXXXXX
```

C'est tout. Claude Code clone le repo, installe ce qu'il faut et déroule le workflow.

### Si tu as déjà cloné le repo

```bash
git clone https://github.com/emailshared819-ui/demo-a-partir-d-un-fathom
```

```bash
cd demo-a-partir-d-un-fathom && npm run setup
```

Puis ouvre Claude Code dans le dossier et colle simplement le lien Fathom, ou tape :

```text
/demo https://fathom.video/share/XXXXXXXX
```

## Prérequis

- Claude Code
- Node.js 18 ou plus
- Un lien Fathom **partagé publiquement** (dans Fathom : Share → lien public)
- **Aucune clé API.** Ton abonnement Claude Code (ou Codex) suffit : c'est lui qui écrit le diagnostic, les exemples et la démo. Les clés ne servent qu'en production, au nom du client. Le détail démo par démo est dans [`docs/cles-et-outils.md`](docs/cles-et-outils.md).

## Ce que contient le repo

| Dossier | Rôle |
|---|---|
| `CLAUDE.md` | Le prompt : tout le workflow que Claude Code suit |
| `scripts/fetch-fathom.mjs` | Récupère résumé + transcription d'un lien Fathom |
| `docs/methode-dddc.md` | La méthode DDDC : les 3 appels et le coaching |
| `docs/cles-et-outils.md` | Quelle clé pour quelle démo (réponse courte : aucune) |
| `docs/hebergement.md` | Où faire tourner l'agent une fois livré |
| `templates/` | Points de départ des démos (artefact, Vercel, Trigger.dev, vocal, VPS) |
| `demos/` | Tes sorties. **Ignoré par git** : les données de tes clients restent sur ta machine |

## Pourquoi un script pour lire Fathom ?

Une page de partage Fathom est vide tant que son JavaScript n'a pas tourné. Un simple téléchargement de la page (curl, WebFetch) renvoie « Network Error ». Le script ouvre donc la page dans un vrai navigateur sans écran (Playwright), attend le résumé, clique sur « Transcript » et enregistre tout dans `demos/<client>/fathom.md`.

## Confidentialité

- Ne commite jamais `demos/` ni `.env` (déjà dans `.gitignore`).
- Si tu forkes ce repo en public, vérifie qu'aucune transcription ni clé n'y traîne.
