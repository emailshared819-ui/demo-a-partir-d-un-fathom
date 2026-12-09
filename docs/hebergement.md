# Où héberger une démo, puis l'agent livré

> Pour la démo, une page HTML suffit presque toujours, sans clé. Les clés et les comptes servent surtout en production : voir `cles-et-outils.md`.

Règle simple :
- le client **voit un écran** et l'utilise ponctuellement → **artefact Claude** (démo) ou **Vercel** (production) ;
- ça **tourne tout seul** à heure fixe ou à chaque événement → **Trigger.dev** ;
- ça **décroche le téléphone** → **plateforme vocale** ;
- il faut un « cerveau » autonome qui **agit sur plusieurs outils avec des fichiers** → **Claude Code sur un VPS**.

| Option | Idéal pour | Démo | Production | Coût indicatif |
|---|---|---|---|---|
| Artefact Claude | Interface simple, un fichier HTML : coller un texte, obtenir un résultat | Dans l'app Claude : « publie cette page en artefact », lien privé à partager | Rarement : pour un outil interne léger | Gratuit |
| Vercel | Dashboard quotidien : upload, validation, historique | `npx vercel` → URL de preview | Projet sur le compte Vercel du client | 0 € (Hobby) à ~20 €/mois |
| Trigger.dev | Tâches planifiées ou longues : relances, veille, montage, publication | `npx trigger.dev dev` + déclenchement en direct | `npx trigger.dev deploy` sur le compte du client | Offre gratuite puis à l'usage |
| Modal | Python lourd, GPU, traitement de fichiers en masse (transcription, vidéo) | `modal run` | `modal deploy` | À l'usage |
| Plateforme vocale (Vapi, ElevenLabs Agents, Retell) | Standard téléphonique, qualification, prise de RDV | Numéro de test que le client appelle pendant l'appel 2 | Numéro réel, agenda du client branché | À la minute |
| Claude Code sur VPS (Hetzner) | Agent autonome 24/7 : lit les mails, met à jour le CRM, rédige des devis | Lancer la tâche en direct en SSH | Cron + `claude -p` headless | ~5-10 €/mois + API |

## Exemples

- **Prospection par email** : il trouve les entreprises de la cible, écrit un email personnalisé pour chacune, relance, et transmet les réponses.
  - Démo : **artefact** avec la liste de prospects et les emails. Envois quotidiens : **Trigger.dev**. Tableau de suivi : **Vercel**.
- **Agent vocal** : il répond au téléphone quand le client est occupé, qualifie, prend le rendez-vous.
  - Démo et production : **Vapi, ElevenLabs ou Retell**, agenda du client branché.
- **Chatbot sur le site** : il répond aux visiteurs, qualifie, propose un créneau.
  - Démo : **artefact** sur une copie de la page d'accueil. Production : intégré au site.
- **Création de contenu** : l'IA propose les accroches, le client dépose ses vidéos, choisit un style, valide, la publication est programmée.
  - Interface : **Vercel**. Montage et publication programmée : **Trigger.dev**.

## À ne pas oublier en production

- Comptes au nom du client. Toi, tu y as juste un accès.
- Clés en variables d'environnement, jamais dans le code.
- Un journal (logs) lisible par le client : il doit pouvoir comprendre pourquoi l'agent a fait ce qu'il a fait.
- Un bouton ou une étape de validation humaine pour tout ce qui part chez un tiers (email, DM, post), au moins les premières semaines.
