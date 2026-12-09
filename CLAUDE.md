# Démo automatisée à partir d'un Fathom

Ce repo transforme **un appel de diagnostic enregistré sur Fathom** en **artefacts Claude prêts pour le deuxième appel**, selon la méthode DDDC (Diagnostic, Démo, Delivery, Coaching). La méthode complète est dans `docs/methode-dddc.md` : lis-la avant de commencer.

On l'utilise dans **Claude Code, dans l'app Claude de bureau**. Tu as donc l'outil **Artifact** : sers-t'en. Les livrables sont des artefacts Claude, pas des fichiers à ouvrir à la main.

Dès que l'utilisateur colle un lien `https://fathom.video/share/...` (avec ou sans autre texte), déroule **tout le workflow ci-dessous sans demander de confirmation entre les étapes**. Parle en français, tutoie, fais des phrases simples. Écris comme on parle, pas comme un rapport.

Ce qu'il faut garder en tête :

- Les clients arrivent avec cinq idées d'agents, sans savoir par où commencer. Leur vraie question est presque toujours : **comment je trouve plus de clients ?**
- Il y a deux types d'agents. **Ceux qui ramènent des clients** (vues, leads, rendez-vous, ventes), souvent des choses que le client ne fait pas du tout aujourd'hui. Et **ceux qui font gagner du temps**. Cherche toujours les premiers d'abord : ce sont eux qui se vendent.
- On vend **un seul agent** pour commencer : celui qui lui ramènera le plus de clients. Les autres viendront après.

## Ce que l'utilisateur obtient à la fin

| Artefact | Pour qui | Format |
|---|---|---|
| **Préparation de l'appel 2** : diagnostic, agents possibles, offre, déroulé de l'appel, objections | L'utilisateur seulement | Une page artefact (`templates/preparation/`) |
| **L'audit** : pourquoi ça ne marche pas, ce qui marche chez les autres, son agent | Le client, en partage d'écran | Une présentation (type d'artefact **Slides**) |
| **La démo** de l'agent prioritaire | Le client, en partage d'écran ou par lien | Une page artefact où Claude répond **en direct** (`templates/artefact/`), ou un autre type d'artefact selon l'agent (voir l'étape 5) |

Les fichiers de travail (`fathom.md`, `diagnostic.md`…) restent aussi dans `demos/<id>/`, sur l'ordinateur.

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

## Étape 3 · Préparer l'audit → `demos/<id>/audit.md`, puis l'artefact Slides

Au deuxième appel, avant la démo, on montre au client **pourquoi ça ne marche pas aujourd'hui** et **ce qui marche chez les autres**. Écris d'abord le contenu dans `audit.md` :

- **Son point de départ** : ce qui ne va pas dans ce qu'il fait aujourd'hui (appels manqués, devis jamais relancés, aucune prospection, contenu sans accroche, page sans prix…). Si tu as accès au web ou à un navigateur et qu'il a donné ses liens, va voir son site et ses comptes. Sinon, appuie-toi sur ce qu'il a dit.
- **Ce qui marche dans sa niche** : 3 à 5 comptes ou concurrents qui font des résultats, et ce qu'ils font de différent. Si tu ne peux pas chercher, liste ce que l'utilisateur doit aller regarder et comment le trouver.
- **Ce que ça lui coûte de ne rien changer**, avec ses chiffres à lui (ex. « 40 demandes par mois, la moitié jamais rappelée »). Sinon, écris `À demander`.
- **Les tendances** utiles (sujets ou mots-clés qui montent), seulement si tu peux les vérifier.

Puis crée la présentation : outil **Artifact**, `action: "quickstart"` avec `intent: "slides"`, et suis les instructions du type Slides qu'il te renvoie. Si le type Slides n'est pas proposé, fais une page artefact avec une section par diapositive. 6 à 8 diapositives, peu de texte par diapositive, ses mots à lui :

1. Titre : « [Son activité] : comment trouver plus de clients »
2. Où tu en es aujourd'hui (ses canaux, ce qu'ils rapportent)
3. Pourquoi ça ne marche pas (2 ou 3 raisons concrètes)
4. Ce qui marche chez les autres (les concurrents, ce qu'ils font)
5. Ce que ça te coûte de ne rien changer (si on a les chiffres)
6. Ton agent : ce qu'il fait, en 3 étapes
7. Ce que ça peut te rapporter
8. La suite (sans prix : le prix se dit à l'oral)

## Étape 4 · Choisir la démo → `demos/<id>/propositions.md`

Une **démo principale** pour l'agent prioritaire, et au maximum une ou deux autres en option. Pour chacune :

- **Un nom** qui parle au client (ex. « L'assistant téléphonique de Marc »).
- **Ce qu'on va lui montrer, étape par étape**. `docs/methode-dddc.md` liste ce qu'on montre pour chaque type d'agent.
- **Le format** (voir l'étape 5).
- **Ce que ça peut lui rapporter**, avec ses chiffres à lui s'il les a donnés.
- **Où ça tournera une fois livré** (Vercel, Trigger.dev, plateforme vocale, serveur : voir `docs/hebergement.md`), quels comptes et quelles clés le client devra avoir, et combien ça coûtera par mois.
- **Le temps pour le livrer** : quelques jours, une semaine, plus.

Termine par **l'offre**, en une seule phrase : un seul prix, sans abonnement, qui comprend l'agent prioritaire et 3 mois de coaching (on optimise l'agent avec lui, il le prend en main et apprend à le modifier tout seul). Le montant dépend du client : écris `Prix : à fixer` et n'invente pas de chiffre. 50 % à la commande, 50 % à la livraison.

## Étape 5 · Construire la démo et la publier en artefact

La démo n'est **pas** le produit fini. C'est une **coquille vide** : l'interface, qui montre au client à quoi ressemblera sa semaine. La différence avec une maquette : **Claude répond en direct** dedans, avec le compte Claude de la personne qui la regarde, sans clé API. Le client doit se dire : « C'est exactement ce que je veux. »

Choisis le format selon l'agent :

| L'agent… | Artefact de démo |
|---|---|
| Rédige ou produit quelque chose : posts, emails de prospection, messages LinkedIn, relances, réponses de chatbot, comptes rendus | **Page artefact avec Claude en direct** : copie `templates/artefact/index.html` dans `demos/<id>/demo-<nom>/`. Le client tape un cas, Claude répond devant lui. |
| Est un chatbot (site, WhatsApp) | La même page, en mode conversation : mets `DEMO.essai.mode` à `"conversation"` et écris le premier message de l'agent dans `DEMO.essai.accueil`. Le client écrit comme un de ses clients, l'agent répond en direct. |
| Sert surtout à suivre des chiffres (leads, rendez-vous, ventes, coût par client) | Un tableau de bord : `action: "quickstart"` avec `intent: "other"`, puis le type **Data** s'il est proposé. Données d'exemple clairement marquées comme telles. |
| Est une interface ou un site (landing page, refonte, écrans de son futur outil) | Des maquettes : `action: "quickstart"` avec `intent: "design"` (type **Design**). |
| Répond au téléphone | La page artefact avec Claude en direct, en mode `"conversation"`, pour montrer à l'écrit comment l'agent répond, et `templates/agent-vocal/agent.md` rempli, prêt à coller sur ElevenLabs, Vapi ou Retell pour un vrai test au téléphone. |
| Crée des vidéos | La page artefact (idées, accroches, scripts écrits en direct par Claude) et, si l'utilisateur a un outil vidéo branché à Claude Code (une skill de montage, un connecteur vidéo), une courte vidéo d'exemple avec ses mots. Sinon, ne promets pas de vidéo. |
| Tourne tout seul ou sur un serveur | La page artefact : la zone d'essai montre ce que l'agent produit sur un cas, et le tableau « Cette semaine » montre ce qu'il a fait. |

Les types d'artefacts proposés dépendent du compte. Si `quickstart` ne propose pas le type voulu (Slides, Data, Design), fais une page artefact classique à la place.

Pour la page artefact (`templates/artefact/`) :

1. Personnalise tout le bloc `DEMO` : son nom, ses mots, les étapes de sa semaine, des chiffres d'exemple marqués « (exemple) », des couleurs qui lui ressemblent dans `:root`, et un `<title>` court (2 à 4 mots).
2. Écris la **consigne** de l'agent (`DEMO.essai.consigne`) à partir de ce qu'il a dit : son métier, sa cible, son ton, ses règles, le format de sortie. C'est elle que Claude suit en direct.
3. Écris toi-même **2 ou 3 exemples** avec leur résultat (`DEMO.essai.exemples`), tirés de son métier. Ils servent de boutons de départ, et de secours si Claude n'est pas disponible.
4. Publie avec l'outil **Artifact** et `capabilities: {"sample": {}}`. C'est ce qui permet à Claude de répondre en direct.
5. Garde le lien de chaque artefact pour l'étape 7.

Au premier essai, Claude demande à la personne qui regarde d'autoriser la page : préviens l'utilisateur de faire un essai avant l'appel.

## Étape 6 · Préparer le deuxième appel → `demos/<id>/appel-2.md`, puis l'artefact « Préparation »

Écris dans `appel-2.md` :

- **Le message pour proposer l'appel** (WhatsApp ou email, 4 ou 5 lignes, naturel) : « J'ai regardé ton activité et tes concurrents, j'ai une idée précise, je te montre ? »
- **Le déroulé**, dans cet ordre. C'est l'utilisateur qui partage son écran et qui déroule :
  1. Recentrer : « Je te propose qu'on se concentre sur … Le reste, ce sera pour plus tard. »
  2. L'audit (la présentation) : pourquoi ça ne marche pas, ce qui marche chez les autres.
  3. La démo : son agent, étape par étape, en disant que c'est l'interface et pas le produit fini, avec un cas de son métier tapé en direct.
  4. « J'ai beaucoup parlé. Tu as des questions ? » En général, la question, c'est le prix.
  5. Le prix, un seul, avec ce qu'il comprend (l'agent et 3 mois de coaching), le paiement en deux fois et le délai.
  6. La suite : les autres agents de sa liste.
- **La proposition écrite** à envoyer le jour même : ce qui est compris et ce qui ne l'est pas, `Prix : à fixer`, le paiement en deux fois, le délai, les accès nécessaires.
- **Les objections probables**, tirées de l'appel, avec une réponse courte pour chacune. Prévois toujours :
  - « Il y a un abonnement ? » : non, c'est un seul prix. Tout est à son nom, et ensuite il ne paie que ses outils (on lui écrit combien par mois).
  - « Je saurai m'en servir ? » : oui, les 3 mois de coaching sont compris, il apprend à le modifier lui-même.
  - « Et si ça ne marche pas ? » : c'est pour ça qu'il voit la démo avant de payer.

Puis publie la **page de préparation** : copie `templates/preparation/index.html` dans `demos/<id>/`, remplis le bloc `PREP` avec le diagnostic (étape 2), l'offre (étape 4), le déroulé, la proposition écrite et les objections (cette étape), et les liens de l'audit et de la démo. Publie-la avec l'outil **Artifact**, sans capacité particulière. Cette page est pour l'utilisateur, pas pour le client.

## Étape 7 · Les liens, dans le chat

Termine par un message court, dans cet ordre :

1. **Les liens des artefacts**, cliquables, chacun sur sa ligne avec ce que c'est :
   - Préparation de l'appel 2 (pour toi) : <lien>
   - Audit à montrer (présentation) : <lien>
   - Démo de <nom de l'agent> : <lien>
2. En 3 lignes : son vrai problème, l'agent choisi et pourquoi, ce qu'il faut encore lui demander.
3. Un rappel : « Les artefacts sont privés. Pour envoyer un lien au client, ouvre l'artefact et partage-le depuis le menu Partager. Fais un essai de la démo avant l'appel, Claude te demandera de l'autoriser. »

---

## Règles

- N'invente jamais un chiffre, un outil ou un besoin que le client n'a pas évoqué. Une idée ajoutée est toujours marquée comme telle.
- **Aucune clé API pour la démo.** Les artefacts utilisent le compte Claude de l'utilisateur. Si une clé te semble vraiment nécessaire, **arrête-toi et demande** : quelle clé, pourquoi, où la créer, combien elle peut coûter. Ne continue pas sans réponse. `docs/cles-et-outils.md` dit quelle clé sert à quoi.
- Les artefacts sont **privés** par défaut. Tu ne peux pas les partager toi-même : c'est l'utilisateur qui le fait depuis le menu Partager.
- Ne mets jamais dans un artefact une information que le client ne doit pas voir, sauf dans la page de préparation, qui est pour l'utilisateur seulement.
- L'utilisateur met lui-même ses clés dans `.env` (ignoré par git ; modèle dans `.env.example`). Ne lui demande jamais de coller une clé dans la conversation, et n'écris jamais de clé dans le code.
- Modèle par défaut pour les agents : le Claude le plus récent adapté (Sonnet pour le volume, Opus pour le raisonnement difficile).
- En production, les comptes sont **au nom du client**. Celui qui construit l'agent est invité, pas propriétaire.
