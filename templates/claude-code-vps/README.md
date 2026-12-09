# Template · Claude Code sur un VPS

Pour un **agent autonome 24/7** qui agit sur des fichiers et plusieurs outils : trier des emails, mettre à jour un CRM, rédiger des devis, préparer des dossiers.

```
CLAUDE.md   les instructions permanentes de l'agent (sa tâche, ses règles)
lancer.sh   une passe en mode headless (claude -p), appelée par cron
```

## Mise en place (Hetzner ou équivalent, ~5-10 €/mois)
1. Crée un petit serveur Ubuntu sur **le compte du client**.
2. Installe Node.js puis Claude Code : `npm install -g @anthropic-ai/claude-code`.
3. Définis `ANTHROPIC_API_KEY` (clé du client) dans l'environnement du serveur.
4. Copie ce dossier, adapte `CLAUDE.md`, teste `./lancer.sh` à la main.
5. Ajoute la ligne cron indiquée dans `lancer.sh`.

Pour brancher des outils (Gmail, Notion, CRM), ajoute les serveurs MCP correspondants à la config Claude Code du serveur et autorise-les dans `--allowedTools`.

## Démo (appel 2)
Lance `./lancer.sh` en direct (SSH en partage d'écran) sur des fichiers d'exemple du client, puis ouvre `sortie/` et `journal.md` avec lui.
