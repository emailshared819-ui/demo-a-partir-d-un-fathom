# Template · Dashboard Vercel

La même page que `../artefact/`, servie avec une route `/api/run` qui appelle Claude : le client tape **ses propres cas** et voit le résultat en direct.

> **Pour la production seulement**, après la signature : un tableau de bord en ligne que le client utilise tous les jours, hors de Claude. Il demande une **clé API Anthropic** du client (console.anthropic.com, payée à l'usage). Pour la démo, utilise `../artefact/`, qui fait répondre Claude en direct sans clé.

```
public/index.html   l'interface (bloc DEMO à personnaliser)
api/prompt.js       le prompt système de l'agent + le modèle
api/run.js          la route qui appelle l'API Claude (clé côté serveur)
```

## Lancer en local
```bash
npm i -g vercel
```
```bash
vercel dev
```
Avec `ANTHROPIC_API_KEY` dans `.env.local` (jamais commité). Sans clé, la page bascule en mode exemple.

## Déployer pour la démo
```bash
vercel
```
Ajoute la clé : `vercel env add ANTHROPIC_API_KEY`, puis redéploie. Tu obtiens une URL de preview à envoyer au client.

## En production (Delivery)
Projet créé sur **le compte Vercel du client**, avec **sa** clé Anthropic. Pour aller plus loin (connexion, historique, upload de fichiers), fais évoluer vers Next.js avec Claude Code en gardant la même route API.
