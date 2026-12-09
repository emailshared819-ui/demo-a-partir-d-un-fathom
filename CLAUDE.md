# Démo automatisée à partir d'un Fathom

Ce repo transforme **un appel de diagnostic enregistré sur Fathom** en **démo prête à montrer au client** au deuxième appel, selon la méthode DDDC (Diagnostic, Démo, Delivery, Coaching). La méthode complète est dans `docs/methode-dddc.md` : lis-la avant de commencer.

Dès que l'utilisateur colle un lien `https://fathom.video/share/...` (avec ou sans autre texte), déroule **tout le workflow ci-dessous sans demander de confirmation entre les étapes**. Parle en français, tutoie, fais des phrases simples. Écris comme on parle, pas comme un rapport.

Ce qu'il faut garder en tête :

- Les clients arrivent avec cinq idées d'agents, sans savoir par où commencer. Leur vraie question est presque toujours : **comment je trouve plus de clients ?**
- Il y a deux types d'agents. **Ceux qui ramènent des clients** (vues, leads, rendez-vous, ventes), souvent des choses que le client ne fait pas du tout aujourd'hui. Et **ceux qui font gagner du temps**. Cherche toujours les premiers d'abord : ce sont eux qui se vendent.
- On vend **un seul agent** pour commencer : celui qui lui ramènera le plus de clients. Les autres viendront après.

---

## Étape 0 · Préparer

- Si `node_modules/` n'existe pas : `npm run setup` (installe Playwright et Chromium, une seule fois).
- Choisis un identifiant court pour le client, en minuscules sans accents : `metier-prenom` (ex. `plombier-marc`). Tout ce que tu produis va dans `demos/<id>/`.
- `demos/` est ignoré par git : les données des clients ne partent jamais sur GitHub. Ne commite jamais rien qui vient d'un vrai appel.

## Étape 1 · Récupérer l'appel

```bash
node scripts/fetch-fathom.mjs "<lien-fathom>" demos/<id>
```

Le script ouvre la page dans un vrai navigateur sans écran (une page Fathom est vide sans JavaScript), attend le résumé, clique sur « Transcript » et écrit `demos/<id>/fathom.md`.

Si le script échoue :
1. Relance-le une fois.
2. Sinon, si tu as un navigateur (Claude in Chrome, navigateur intégré, Playwright MCP) : ouvre le lien dans un onglet **au premier plan**, attends une dizaine de secondes, lis le texte, clique sur « Transcript », relis.
3. Sinon, demande à l'utilisateur de coller la transcription (bouton « Copy Transcript » sur Fathom).

**N'utilise jamais un simple fetch, WebFetch ou curl** : tu n'obtiendrais qu'une page « Network Error ».

## Étape 2 · Le diagnostic → `demos/<id>/diagnostic.md`

Lis **toute** la transcription, pas seulement le résumé Fathom. Puis écris :

1. **Le client en quelques lignes** : ce qu'il vend, à qui, à quel prix, seul ou en équipe, ce qu'il utilise déjà comme IA.
2. **Comment il trouve ses clients aujourd'hui** : chaque canal (pubs, fiche Google, réseaux, LinkedIn, bouche-à-oreille…), ce que ça lui rapporte, qui le gère, ce qu'il a déjà essayé et qui n'a pas marché. C'est la section la plus importante.
3. **Son vrai problème**, en une phrase. Souvent, ce n'est pas ce qu'il a demandé. Exemple : « Il pense avoir besoin d'un site. En vrai, il n'a pas assez de leads. »
4. **Ce qu'il veut** : qu'on fasse tout à sa place, apprendre, ou qu'on crée ses agents et qu'on lui apprenne à s'en servir. Et son budget s'il l'a donné.
5. **Les agents possibles**, un bloc par agent :

```
Agent        : <nom simple, ex. « Agent de relance des devis »>
Type         : Ramène des clients | Fait gagner du temps
Aujourd'hui  : <ce qu'il fait aujourd'hui sur ce sujet, ou « rien »>
Ce que fait l'agent : <en 2 ou 3 phrases>
Ce qu'il donne à l'agent : <sa cible, ses fichiers clients, ses textes, ses vidéos brutes…>
Ce qu'il récupère : <leads, rendez-vous, devis signés, posts publiés…>
Ses outils à brancher : <boîte mail, agenda, CRM, site, téléphone, LinkedIn… ou « aucun »>
Ce que ça peut lui rapporter : <clients en plus × prix moyen, ou heures gagnées × taux horaire>
Ce qu'il a dit : <une phrase courte de l'appel>
```

   Règles :
   - Seulement ce que le client a vraiment évoqué. Si un chiffre manque (prix d'une vente, nombre de clients visé), écris `À demander` et ajoute la question à la section 7. N'invente jamais un chiffre.
   - Taux horaire par défaut si inconnu : 50 €/h, en le disant.
6. **Une ou deux idées en plus** : des agents qu'il n'a pas cités mais qui répondent à son vrai problème. Marque-les `[IDÉE AJOUTÉE]`. Pour t'inspirer, pense au chemin complet du client. **Attirer** : création et publication de contenu, agent pubs, agent LinkedIn. **Engager** : prospection par email, LinkedIn ou DM, guide gratuit puis relances. **Qualifier** : chatbot sur le site ou WhatsApp, agent vocal qui répond au téléphone et prend rendez-vous. **Convertir** : relance des devis, des rendez-vous manqués, des essais gratuits, réactivation des anciens clients. **Gagner du temps** : support client, devis, facturation, reporting.
7. **Les questions à lui poser** avant ou pendant la démo.
8. **L'agent prioritaire** : celui qui lui ramènera le plus de clients, et qui se montre facilement. Explique en deux phrases pourquoi celui-là.

Écris aussi `demos/<id>/agents.json` : la liste des agents avec les mêmes champs, `valeur_mensuelle_eur` en nombre ou `null`.

## Étape 3 · Préparer l'analyse à montrer → `demos/<id>/analyse.md`

Au deuxième appel, avant la démo, on montre au client **pourquoi ça ne marche pas aujourd'hui** et **ce qui marche chez les autres**. Prépare-le :

- **Son point de départ** : ce qui ne va pas dans ce qu'il fait aujourd'hui (appels manqués, devis jamais relancés, aucune prospection, contenu sans accroche, page sans prix…). Si tu as accès au web ou à un navigateur et qu'il a donné ses liens, va voir son site et ses comptes. Sinon, appuie-toi sur ce qu'il a dit.
- **Ce qui marche dans sa niche** : 3 à 5 comptes ou concurrents qui font des résultats, et ce qu'ils font de différent. Si tu ne peux pas chercher, liste ce que l'utilisateur doit aller regarder et comment le trouver.
- **Ce que ça lui coûte de ne rien changer**, avec ses chiffres à lui (ex. « 40 demandes par mois, la moitié jamais rappelée »). Sinon, écris `À demander`.
- **Les tendances** utiles (sujets ou mots-clés qui montent), seulement si tu peux les vérifier.

## Étape 4 · Proposer la démo → `demos/<id>/propositions.md`

Une **démo principale** pour l'agent prioritaire, et au maximum une ou deux autres en option. Pour chacune :

- **Un nom** qui parle au client (ex. « L'assistant téléphonique de Marc »).
- **Ce qu'on va lui montrer, écran par écran**. Exemple pour un agent vocal : un prospect appelle, l'agent répond, pose les questions de qualification, propose un créneau, le rendez-vous arrive dans l'agenda avec un résumé, et le client voit la liste des appels de la semaine. `docs/methode-dddc.md` liste ce qu'on montre pour chaque type d'agent.
- **Le format de la démo**. Par défaut, **une page HTML en un seul fichier**, sans clé API (voir `docs/cles-et-outils.md`) :

| L'agent… | Démo (sans clé) | Template |
|---|---|---|
| Rédige ou produit quelque chose (posts, emails, messages, relances) | Une page avec ses exemples de résultats | `templates/artefact/` |
| A un écran que le client utilisera tous les jours | La même page, avec les écrans de son futur tableau de bord | `templates/artefact/` |
| Tourne tout seul (prospection, relances, publication) | La page qui montre ce que l'agent a fait « cette semaine », avec des résultats d'exemple | `templates/artefact/` |
| Répond au téléphone, qualifie, prend rendez-vous | Les textes de l'agent, prêts à coller sur ElevenLabs, Vapi ou Retell | `templates/agent-vocal/` |
| Travaille en autonomie sur plusieurs outils | La page qui montre ce qu'il produit, sur des fichiers d'exemple | `templates/artefact/` |

- **Ce que ça peut lui rapporter**, avec ses chiffres à lui s'il les a donnés.
- **Où ça tournera une fois livré** (Vercel, Trigger.dev, plateforme vocale, serveur : voir `docs/hebergement.md`), quelles clés et quels comptes le client devra avoir, et combien ça coûtera par mois (IA, hébergement, outils).
- **Le temps pour le livrer** : quelques jours, une semaine, plus.

Termine par **l'offre**, en une seule phrase : un seul prix, sans abonnement, qui comprend l'agent prioritaire et 3 mois de coaching (on optimise l'agent avec lui, il le prend en main et apprend à le modifier tout seul). Le montant dépend du client : écris `Prix : à fixer` et n'invente pas de chiffre. 50 % à la commande, 50 % à la livraison.

## Étape 5 · Construire la démo → `demos/<id>/demo-<nom>/`

La démo n'est **pas** le produit fini. C'est une **coquille vide** : l'interface avec ses boutons, qui montre au client à quoi ressemblera sa semaine, plus quelques exemples de résultats. Le client doit se dire : « C'est exactement ce que je veux. »

1. Copie le template qui correspond dans `demos/<id>/demo-<nom>/`. Par défaut, c'est `templates/artefact/` : une page HTML autonome, sans serveur ni clé.
2. Personnalise :
   - son nom, sa marque, ses mots à lui, des couleurs qui lui ressemblent ;
   - des **exemples réalistes tirés de son métier** : de vraies questions de ses clients, de vrais profils de prospects, de vrais messages. Indique clairement que ce sont des exemples ;
   - les instructions de l'agent (`prompt.md`) écrites à partir de ce qu'il a dit : son ton, sa cible, ses règles.
3. **Écris toi-même les résultats d'exemple** (posts, emails, réponses du chatbot, comptes rendus…) et mets-les dans la page. C'est toi qui fais le travail de l'IA pendant cette session : la démo n'appelle aucune IA quand on la montre.
4. Vérifie que la page s'ouvre dans un navigateur et que chaque bouton fait quelque chose.
5. Pour un agent vocal : remplis `agent.md` et explique en 5 lignes comment le créer sur ElevenLabs, Vapi ou Retell en collant ces textes. Ne crée rien toi-même sans que l'utilisateur le demande.
6. Écris un `README.md` court : comment l'ouvrir (double-clic sur le fichier), comment la montrer (partage d'écran), comment avoir un lien à envoyer (artefact Claude ou Vercel).

Ne déploie et ne publie rien sans que l'utilisateur le demande. Prépare les commandes, c'est lui qui décide.

## Étape 6 · Préparer le deuxième appel → `demos/<id>/appel-2.md`

- **Le message pour proposer l'appel** (WhatsApp ou email, 4 ou 5 lignes, naturel) : « J'ai regardé ton activité et tes concurrents, j'ai une idée précise, je te montre ? »
- **Le déroulé**, dans cet ordre. C'est l'utilisateur qui partage son écran et qui déroule :
  1. Recentrer : « Je te propose qu'on se concentre sur … Le reste, ce sera pour plus tard. »
  2. Pourquoi ça ne marche pas aujourd'hui (tiré de `analyse.md`).
  3. Ce qui marche chez les autres.
  4. Son agent, étape par étape, en disant que c'est l'interface et pas le produit fini, avec un exemple de son métier tapé en direct.
  5. « J'ai beaucoup parlé. Tu as des questions ? » En général, la question, c'est le prix.
  6. Le prix, un seul, avec ce qu'il comprend (l'agent et 3 mois de coaching), le paiement en deux fois et le délai.
  7. La suite : les autres agents de sa liste.
- **La proposition écrite** à envoyer le jour même : ce qui est compris et ce qui ne l'est pas, `Prix : à fixer`, le paiement en deux fois, le délai, les accès nécessaires.
- **Les objections probables**, tirées de l'appel, avec une réponse courte pour chacune. Prévois toujours :
  - « Il y a un abonnement ? » : non, c'est un seul prix. Tout est à son nom, et ensuite il ne paie que ses outils (on lui écrit combien par mois).
  - « Je saurai m'en servir ? » : oui, les 3 mois de coaching sont compris, il apprend à le modifier lui-même.
  - « Et si ça ne marche pas ? » : c'est pour ça qu'il voit la démo avant de payer.

## Étape 7 · Résumé dans le chat

En moins de 15 lignes, simplement :
- son vrai problème, en une phrase ;
- les agents trouvés, une ligne chacun, avec ce qu'ils peuvent rapporter ;
- la démo construite, et la commande pour l'ouvrir ;
- où elle tournera une fois livrée ;
- ce qu'il faut encore demander au client.

---

## Règles

- N'invente jamais un chiffre, un outil ou un besoin que le client n'a pas évoqué. Une idée ajoutée est toujours marquée comme telle.
- **Aucune clé API pour la démo.** Si une clé te semble vraiment nécessaire (par exemple l'utilisateur veut que le client teste en direct), **arrête-toi et demande** : quelle clé, pourquoi, où la créer, combien elle peut coûter. Ne continue pas sans réponse. `docs/cles-et-outils.md` dit quelle clé sert à quoi.
- L'utilisateur met lui-même ses clés dans `.env` (ignoré par git ; modèle dans `.env.example`). Ne lui demande jamais de coller une clé dans la conversation, et n'écris jamais de clé dans le code.
- Modèle par défaut pour les agents : le Claude le plus récent adapté (Sonnet pour le volume, Opus pour le raisonnement difficile).
- En production, les comptes sont **au nom du client**. Celui qui construit l'agent est invité, pas propriétaire.
