# Template · Agent vocal

Pour une tâche **au téléphone** : standard, qualification, prise de rendez-vous.

## Démo (appel 2) : le moment le plus fort
1. Claude Code remplit `agent.md` à partir de l'appel de diagnostic (métier, tarifs, règles, questions fréquentes).
2. Crée un compte sur une plateforme vocale (ElevenLabs Agents, Vapi ou Retell), crée l'agent **depuis leur site** et colle les blocs de `agent.md`. Pas besoin de clé API pour ça. La clé de la plateforme ne sert que si tu veux que Claude Code crée l'agent à ta place.
3. Teste l'agent depuis le navigateur, ou attribue-lui un numéro de test. Le coût est à la minute (voir le site de la plateforme).
4. Pendant l'appel 2, **le client appelle lui-même le numéro** et essaie de piéger l'agent. Laisse-le faire.

## Production (Delivery)
- Compte de la plateforme et numéro **au nom du client**.
- Brancher son vrai agenda (Google Agenda, Calendly…) via les outils `proposer_creneaux` / `reserver`.
- Coût à la minute : estime-le à partir de son volume d'appels réel et écris-le dans la proposition.
