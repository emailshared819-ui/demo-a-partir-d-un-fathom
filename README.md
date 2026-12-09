# Démo automatisée à partir d'un Fathom

Tu as fait le premier appel avec un prospect (le **diagnostic** de la méthode DDDC) et il est enregistré sur Fathom. Tu colles le lien dans Claude Code, et il te prépare le deuxième appel sous forme d'**artefacts Claude**, avec les liens à la fin :

| Artefact | Pour qui | Ce qu'il y a dedans |
|---|---|---|
| **Préparation de l'appel 2** | Toi | Son vrai problème, comment il trouve ses clients, les agents possibles, l'agent prioritaire, l'offre, le message pour caler l'appel, le déroulé, les objections, la proposition à envoyer après |
| **L'audit**, sous forme de présentation | Le client, en partage d'écran, au début de l'appel 2 | Où il en est, pourquoi ça bloque, ce qui marche chez les autres, son agent, ce que ça peut lui rapporter |
| **La démo** de l'agent prioritaire | Le client, en partage d'écran ou par lien | Son futur outil : une petite application avec ses agents (ex. trouver des leads, préparer les emails, relancer), ses outils connectés (Gmail, LinkedIn…) et un gros bouton par agent qui fait apparaître le résultat |

Au deuxième appel, tu montres au client **la présentation (l'audit), puis la démo**. La page de préparation est pour toi seulement.

## Utilisation en 1 message

Dans **Claude Code, dans l'app Claude de bureau** (onglet Code), colle :

```text
Clone https://github.com/emailshared819-ui/demo-a-partir-d-un-fathom, va dans le dossier, lis CLAUDE.md et applique-le à cet appel : https://fathom.video/share/XXXXXXXX
```

C'est tout. Claude Code clone le repo, récupère l'appel, prépare tout et te donne les liens des artefacts.

Si tu as déjà le repo sur ton ordinateur, ouvre son dossier dans Claude Code et tape :

```text
/demo https://fathom.video/share/XXXXXXXX
```

## Ce qu'il te faut

- **L'app Claude de bureau, avec Claude Code.** C'est là que les artefacts existent.
- **Node.js 18 ou plus**, pour lire la page Fathom. Claude Code l'installe s'il manque.
- **Un lien Fathom partagé publiquement** (dans Fathom : Share → lien public).
- **Aucune clé API.**

## Les questions qu'on se pose

**Quelle clé API faut-il rentrer ?**
Aucune. Ton abonnement Claude suffit : c'est lui qui lit l'appel, écrit le diagnostic et l'audit, et construit la démo. Même la démo où Claude répond en direct utilise ton compte Claude, pas une clé.

**La démo fonctionne pour de vrai ?**
Non, et ce n'est pas le but : elle montre à quoi ressemblera son outil. Chaque bouton fait apparaître un résultat déjà préparé pour lui. En bonus, la démo est publiée avec la capacité de demander à Claude : « Réécrire avec l'IA » et les générateurs font écrire Claude en direct, avec le compte Claude de la personne qui regarde. Pendant l'appel, c'est toi qui partages ton écran, donc c'est ton compte. La première fois, Claude te demande d'autoriser la page : fais un essai avant l'appel.

**J'ai eu deux appels avec le même client ?**
Colle les deux liens dans le même message. Claude Code les regroupe dans un seul dossier, fusionne les appels (le plus récent l'emporte quand ils se contredisent) et te donne un seul jeu de liens : une préparation, une présentation, une démo. Si tu colles plus tard le lien d'un nouvel appel avec un client déjà traité, il reconnaît le client et met à jour ses artefacts, aux mêmes liens.

**L'appel est trop court ou vide ?**
Claude Code s'arrête après le diagnostic, sans inventer de client ni publier d'artefact, et te dit quoi faire.

**Et si j'envoie le lien au client ?**
Les artefacts sont privés. Pour envoyer un lien, ouvre l'artefact et partage-le depuis le menu Partager. Si le client teste lui-même, c'est son compte Claude qui répond. Si Claude n'est pas disponible pour lui, la page lui montre les exemples déjà écrits.

**Et pour un agent vocal ?**
La démo montre à l'écrit comment l'agent répond, en direct. Claude Code prépare aussi le texte de l'agent (`agent.md`) : tu le colles sur ElevenLabs, Vapi ou Retell si tu veux un vrai test au téléphone. Pour ça, il te faut un compte sur la plateforme, pas de clé.

**Et des vidéos ?**
Si tu as un outil vidéo branché à Claude Code (une skill de montage, un connecteur vidéo), Claude Code peut faire une courte vidéo d'exemple. Sinon, la démo montre les idées, les accroches et les scripts écrits en direct.

**À quoi sert la clé `ANTHROPIC_API_KEY` dans `.env.example` ?**
Seulement après la signature, quand l'agent livré doit tourner tout seul, hors de Claude : une tâche qui prospecte chaque matin, par exemple. C'est alors la clé du client, sur son compte. Le détail est dans [`docs/cles-et-outils.md`](docs/cles-et-outils.md).

## Ce que contient le repo

| Dossier | Rôle |
|---|---|
| `CLAUDE.md` | Le prompt : tout le workflow que Claude Code suit |
| `scripts/fetch-fathom.mjs` | Récupère le résumé et la transcription d'un lien Fathom |
| `docs/methode-dddc.md` | La méthode DDDC : les 3 appels et le coaching |
| `docs/cles-et-outils.md` | Quels artefacts, quels comptes et quelles clés pour quoi |
| `docs/hebergement.md` | Où faire tourner l'agent une fois livré |
| `templates/artefact/` | La démo : le futur outil du client, avec ses agents et un bouton par agent |
| `templates/preparation/` | La page de préparation de l'appel 2 |
| `templates/audit/` | La présentation de l'audit (artefact Slides) |
| `templates/agent-vocal/` | Le texte d'un agent vocal, à coller sur la plateforme |
| `templates/dashboard-vercel/`, `automatisation-trigger/`, `claude-code-vps/` | Pour la production, après la signature |
| `demos/` | Tes fichiers de travail. **Ignoré par git** : les données de tes clients restent sur ton ordinateur |

## Pourquoi un script pour lire Fathom ?

Une page de partage Fathom est vide tant que son JavaScript n'a pas tourné. Un simple téléchargement de la page renvoie « Network Error ». Le script ouvre donc la page dans un vrai navigateur invisible (Playwright), attend le résumé, clique sur « Transcript » et enregistre tout dans `demos/<client>/fathom.md`.

## Confidentialité

- Les artefacts sont privés tant que tu ne les partages pas.
- Ne commite jamais `demos/` ni `.env` (déjà dans `.gitignore`).
- Si tu forkes ce repo en public, vérifie qu'aucune transcription ni clé n'y traîne.
