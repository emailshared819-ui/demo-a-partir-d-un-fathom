#!/usr/bin/env bash
# Lancé par cron. Exécute une passe de l'agent en mode headless.
# Exemple de cron (tous les jours ouvrés à 8 h) :
#   0 8 * * 1-5  /home/agent/client/lancer.sh >> /home/agent/client/cron.log 2>&1
set -euo pipefail
cd "$(dirname "$0")"
# Claude Code est connecté à l'abonnement Claude du client (claude setup-token), ou, par exception,
# ANTHROPIC_API_KEY est défini dans ~/.bashrc ou un fichier .env du serveur. Jamais ici.
claude -p "Fais ta passe du jour en suivant CLAUDE.md." \
  --allowedTools "Read,Write,Edit,Glob,Grep" \
  --output-format text
