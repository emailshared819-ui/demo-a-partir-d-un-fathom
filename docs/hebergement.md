# Où faire tourner l'agent une fois livré

> **Pour la démo, tout se fait en artefacts Claude, sans clé ni hébergement** (voir `cles-et-outils.md`). Ce document sert pour la production, une fois le client signé.

Règle par défaut : **l'IA tourne sur l'abonnement Claude du client, via Claude Code** sur son ordinateur (voir `cles-et-outils.md`). Pas de clé API, pas de crédits à recharger.

Règle simple :
- le client **utilise son outil seul, depuis son ordinateur** → **Claude Code connecté à son abonnement**, avec son tableau de bord et le planificateur de l'ordinateur pour les tâches à heure fixe ;
- **plusieurs personnes** utilisent le même écran en ligne → **Vercel**, avec des crédits API à son nom (ou un artefact Claude pour un petit outil interne) ;
- ça **tourne tout seul** à heure fixe ou à chaque événement → **Trigger.dev** ;
- ça **décroche le téléphone** → **plateforme vocale** ;
- il faut un « cerveau » autonome qui **agit sur plusieurs outils avec des fichiers** → **Claude Code sur un VPS**.

| Option | Idéal pour | Production | Coût indicatif |
|---|---|---|---|
| Claude Code sur son ordinateur, connecté à son abonnement (par défaut) | Tableau de bord et agents d'une seule personne | Claude Code installé et connecté à son compte | Son abonnement Claude (Pro, ou Max) |
| Artefact Claude | Interface simple, un fichier HTML : coller un texte, obtenir un résultat | Rarement : pour un outil interne léger | Gratuit |
| Vercel | Dashboard quotidien : upload, validation, historique | Projet sur le compte Vercel du client | 0 € (Hobby) à ~20 €/mois |
| Trigger.dev | Tâches planifiées ou longues : relances, veille, montage, publication | `npx trigger.dev deploy` sur le compte du client | Offre gratuite puis à l'usage |
| Modal | Python lourd, GPU, traitement de fichiers en masse (transcription, vidéo) | `modal deploy` | À l'usage |
| Plateforme vocale (Vapi, ElevenLabs Agents, Retell) | Standard téléphonique, qualification, prise de RDV | Numéro réel, agenda du client branché | À la minute |
| Claude Code sur VPS (Hetzner) | Agent autonome 24/7 : lit les mails, met à jour le CRM, rédige des devis | Cron + `claude -p` headless, connecté à son abonnement | ~5-10 €/mois + son abonnement Claude |

## Exemples

- **Prospection par email** : il trouve les entreprises de la cible, écrit un email personnalisé pour chacune, relance, et transmet les réponses.
  - Démo : **artefact** où Claude écrit l'email en direct pour un prospect. Production : envois quotidiens sur **Trigger.dev**, tableau de suivi sur **Vercel**.
- **Prospection LinkedIn** : messages personnalisés, demandes de connexion, relances.
  - Démo : **artefact** où Claude écrit le message en direct pour un prospect. Production : un outil d'automatisation LinkedIn sur le compte du client, avec des limites d'envoi par jour pour éviter un blocage du compte, et une validation humaine au début. Coût à chiffrer selon l'outil.
- **Agent vocal** : il répond au téléphone quand le client est occupé, qualifie, prend le rendez-vous.
  - Démo : **artefact** en mode conversation, et un vrai test sur la plateforme si besoin. Production : **Vapi, ElevenLabs ou Retell**, agenda du client branché.
- **Chatbot sur le site** : il répond aux visiteurs, qualifie, propose un créneau.
  - Démo : **artefact** en mode conversation, Claude répond en direct. Production : intégré au site.
- **Création de contenu** : l'IA propose les accroches, le client dépose ses vidéos, choisit un style, valide, la publication est programmée.
  - Démo : **artefact** où Claude écrit les accroches et les scripts en direct. Production : interface sur **Vercel**, montage et publication programmée sur **Trigger.dev**.

## À ne pas oublier en production

- Comptes au nom du client. Toi, tu y as juste un accès.
- Clés en variables d'environnement, jamais dans le code.
- Un journal (logs) lisible par le client : il doit pouvoir comprendre pourquoi l'agent a fait ce qu'il a fait.
- Un bouton ou une étape de validation humaine pour tout ce qui part chez un tiers (email, DM, post), au moins les premières semaines.
