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

## Les questions qu'on se pose

**Quelle clé API faut-il rentrer ?**
Aucune. Tu colles le message ci-dessus avec ton lien Fathom dans Claude Code, et c'est tout. Ton abonnement Claude Code suffit : c'est lui qui lit l'appel, écrit le diagnostic, écrit les exemples de résultats et construit la démo. Pour une démo normale, Claude Code ne te demandera aucune clé.

**La démo, elle se présente comment ?**
C'est une page web dans un seul fichier (`index.html`), rangée dans `demos/<client>/`. Tu l'ouvres d'un double-clic dans ton navigateur et tu la montres en partage d'écran pendant l'appel. Les résultats affichés (posts, emails, réponses du chatbot…) sont déjà écrits dedans, la page n'appelle aucune IA.

**Je peux en faire un artefact Claude ?**
Oui, si tu veux un lien à envoyer au client. Dans l'app Claude, demande « publie cette page en artefact ». Ce n'est pas obligatoire : pour l'appel, le fichier ouvert dans ton navigateur suffit.

**Et avec Codex ?**
Ça marche aussi : Codex construit la même page. Il n'y a pas d'artefact chez Codex, donc tu ouvres le fichier dans ton navigateur, ou tu le mets en ligne sur Vercel si tu veux un lien.

**Il faut Vercel ?**
Non, pas pour la démo. Vercel sert à mettre une page en ligne avec un lien (compte gratuit, pas de clé API), ou plus tard à héberger le vrai tableau de bord du client.

**Et pour un agent vocal ?**
Il ne faut pas de clé non plus. Il te faut un compte sur ElevenLabs, Vapi ou Retell. Claude Code écrit le texte de l'agent dans `agent.md`. Tu crées l'agent sur leur site en collant ce texte, et tu le testes depuis ton navigateur ou avec un numéro de test. Leur clé API ne sert que si tu veux que Claude Code crée l'agent à ta place.

**Alors, à quoi sert la clé `ANTHROPIC_API_KEY` dans `.env.example` ?**
Seulement après la signature, quand l'agent livré doit tourner tout seul, sans Claude Code : une tâche qui prospecte chaque matin, une page en ligne où l'IA répond en direct. C'est alors la clé du client, sur son compte. Ton abonnement Claude Code ne peut pas servir à ça.

**Et si une clé devient vraiment nécessaire ?**
Claude Code doit s'arrêter et te demander laquelle, pourquoi, où la créer et combien elle coûte. Tu la mets toi-même dans le fichier `.env`, qui ne part jamais sur GitHub. Le détail, démo par démo, est dans [`docs/cles-et-outils.md`](docs/cles-et-outils.md).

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
