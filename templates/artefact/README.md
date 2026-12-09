# Template · Artefact Claude

Une page HTML en un seul fichier, **sans clé API ni serveur**. C'est le format par défaut des démos : Claude Code y met les écrans de l'agent et des résultats d'exemple qu'il a écrits lui-même.

## Personnaliser
Claude Code modifie le bloc `DEMO` en haut du script (titre, ROI, cas d'exemple **avec leurs résultats pré-générés**) et les couleurs dans `:root`.

## Montrer
- **En appel** : double-clique sur `index.html`, il s'ouvre dans ton navigateur, et montre-le en partage d'écran. Ça marche avec Claude Code comme avec Codex.
- **Pour envoyer un lien** : dans l'app Claude, demande « publie cette page en artefact », puis partage le lien depuis le menu Share. Ou mets-la sur Vercel avec `npx vercel` (compte gratuit, pas de clé).

Si le client doit taper ses propres cas et voir l'IA répondre en direct, utilise `../dashboard-vercel/`. C'est la même page, mais elle demande une clé Anthropic : voir `docs/cles-et-outils.md`.
