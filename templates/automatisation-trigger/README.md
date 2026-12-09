# Template · Automatisation Trigger.dev

Pour une tâche qui **tourne seule** : chaque matin, à chaque nouveau lead, à chaque rush déposé…

```
trigger.config.ts      config du projet
src/trigger/tache.ts   une tâche à la demande + une tâche planifiée qui l'appelle en lot
```

## Démo (appel 2)
Pas de Trigger.dev pour la démo : utilise la page `../artefact/`. Claude y montre en direct ce que l'agent produit sur un cas, et le tableau « Cette semaine » montre ce qu'il a fait. Aucune clé.

Si tu veux vraiment le lancer en direct (compte Trigger.dev et clé Anthropic nécessaires) :
```bash
npx trigger.dev@latest init
```
```bash
npm run dev
```
Puis, depuis le dashboard Trigger.dev, lance `traiter-un-cas` **devant le client** avec un de ses cas réels, et montre le résultat + le planning (« demain 8 h, ça tourne sans toi »). Couple-la à une page (template artefact ou dashboard-vercel) qui affiche les résultats : un log, c'est moins parlant qu'un écran.

Variables d'environnement à définir dans le dashboard Trigger.dev : `ANTHROPIC_API_KEY` (et les accès aux outils du client).

## Production (Delivery)
Projet Trigger.dev sur **le compte du client**, puis `npm run deploy`. Garde une étape de validation humaine pour tout ce qui part chez un tiers les premières semaines.
