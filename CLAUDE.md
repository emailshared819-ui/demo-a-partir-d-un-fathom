# Démo automatisée à partir d'un Fathom

Ce repo transforme **un appel avec un prospect, enregistré sur Fathom**, en **artefacts Claude prêts pour le deuxième appel**, selon la méthode DDDC (Diagnostic, Démo, Delivery, Coaching). La méthode complète est dans `docs/methode-dddc.md` : lis-la avant de commencer.

On l'utilise dans **Claude Code, dans l'app Claude de bureau**. Tu as donc l'outil **Artifact** : sers-t'en. Les livrables sont des artefacts Claude, pas des fichiers à ouvrir à la main.

Dès que l'utilisateur colle un ou plusieurs liens `https://fathom.video/share/...` (avec ou sans autre texte), déroule **tout le workflow ci-dessous sans demander de confirmation entre les étapes**. Deux exceptions : l'étape 2 (appel sans assez de matière) et le doute sur « est-ce le même client ? » (étape 1). Parle à l'utilisateur en français, tutoie-le, fais des phrases simples. Écris comme on parle, pas comme un rapport.

Ce qu'il faut garder en tête :

- Les clients arrivent avec plusieurs idées d'agents, sans savoir par où commencer.
- Le plus souvent, leur vraie question est **« comment je trouve plus de clients ? »**. Mais pas toujours : certains ont assez de clients et manquent de **temps** (ils sont débordés, tout passe par eux). Le bon agent est celui qui répond à **sa** douleur principale, avec ses mots.
- Il y a deux types d'agents : **ceux qui ramènent des clients** (souvent des choses que le client ne fait pas du tout aujourd'hui) et **ceux qui font gagner du temps**. Regarde toujours les premiers, mais ne les force pas si son problème est ailleurs.
- On vend **un seul agent** pour commencer. Les autres viendront après.

## Ce que l'utilisateur obtient à la fin

| Artefact | Pour qui | Format |
|---|---|---|
| **Préparation de l'appel 2** : diagnostic, agents possibles, offre, déroulé de l'appel, objections, proposition | L'utilisateur seulement | Une page artefact (`templates/preparation/`) |
| **L'audit**, sous forme de présentation : où il en est, pourquoi ça bloque, ce qui marche chez les autres, son agent | Le client, en partage d'écran, au début de l'appel 2 | Une présentation, type d'artefact **Slides** (`templates/audit/`). L'audit et la présentation sont la même chose. |
| **La démo** de l'agent prioritaire | Le client, en partage d'écran ou par lien | Son futur outil : une petite application avec ses agents, ses outils connectés et un gros bouton par agent qui fait apparaître le résultat (`templates/artefact/`) |

**Un client = un dossier = un seul jeu de 3 artefacts.** Si le même client a eu deux appels (un diagnostic, puis un appel d'approfondissement, par exemple), on ne fait jamais deux préparations, deux audits et deux démos : on fusionne les appels et on met à jour les mêmes liens (voir l'étape 1).

Les fichiers de travail restent aussi dans `demos/<id>/`, sur l'ordinateur.

**Ordre de fabrication** : diagnostic → choix de la démo → audit → démo → préparation (elle contient les liens des deux autres) → message final.

---

## Étape 0 · Préparer

- Si `node_modules/` n'existe pas : `npm run setup` (installe Playwright et Chromium, une seule fois).
- `demos/` est ignoré par git : les données des clients ne partent jamais sur GitHub. Ne commite jamais rien qui vient d'un vrai appel.

## Étape 1 · Récupérer l'appel

```bash
node scripts/fetch-fathom.mjs "<lien-fathom>"
```

Sans dossier, le script écrit dans `demos/<titre-de-l-appel>/fathom.md` et affiche le chemin. Une fois l'appel lu (étape 2), renomme ce dossier en `demos/<metier-prenom>/` (minuscules, sans accents, ex. `plombier-marc` ; `inconnu-prenom` si le métier n'est pas dit). C'est `<id>` dans la suite.

### Plusieurs appels avec le même client

**Avant de créer un dossier, regarde toujours si le client existe déjà.**

1. **Plusieurs liens collés d'un coup** : récupère-les tous d'abord. Puis regroupe-les par client : même prénom, même entreprise ou même produit, même si le titre Fathom est différent (« Marc avec … », « Marc x … », un deuxième appel mené par quelqu'un d'autre…). Un groupe = un client = un dossier.
2. **Un seul lien collé** : lis le titre et le début de la transcription, puis compare avec les dossiers de `demos/` (lis leur `diagnostic.md`). Même client → c'est un appel de plus pour ce client.
3. **Pour ajouter un appel à un client existant** : `node scripts/fetch-fathom.mjs "<lien>" demos/<id>`. Le script n'écrase rien : il écrit `fathom-2.md`, `fathom-3.md`…
4. **En cas de doute** (prénom courant, entreprise différente) : demande à l'utilisateur avant de continuer. C'est l'une des deux exceptions à « sans demander de confirmation ».

Quand un client a plusieurs appels :

- **Lis-les tous, dans l'ordre des dates.** Le diagnostic est unique et les fusionne. Les infos du premier appel restent valables (ce qu'il vend, ses clients, ses chiffres). Quand deux appels se contredisent, **le plus récent l'emporte**, et tu l'écris (« au premier appel il disait X, au deuxième Y »).
- **Les promesses s'additionnent** : tout ce qui lui a été promis, dans n'importe quel appel, doit se retrouver dans la démo ou la préparation. La promesse la plus récente passe en premier.
- Dans « Le contexte de l'appel », liste chaque appel : date, durée, qui l'a mené, ce qu'il a apporté de neuf.
- **Un seul jeu d'artefacts.** Si `demos/<id>/liens.md` existe, le client a déjà ses 3 artefacts : republie chacun **à son lien existant** (paramètre `url` de l'outil Artifact, après l'avoir relu avec `action: "read"`), au lieu d'en créer de nouveaux. Le client et l'utilisateur gardent les mêmes liens.

Après chaque publication, écris ou mets à jour `demos/<id>/liens.md` : une ligne par artefact (préparation, audit, démo) avec son lien.

Pour remplir un template : copie-le dans `demos/<id>/`, lis la copie, puis modifie-la. Si la copie existe déjà (client déjà traité), repars de la copie existante.

Le script ouvre la page dans un vrai navigateur sans écran, attend le résumé, clique sur « Transcript », coupe le panneau latéral de Fathom et écrit la durée de l'appel. S'il affiche un **avertissement** (appel très court, transcription très courte), regarde l'étape 2.

Si le script échoue :
1. Relance-le une fois.
2. Sinon, si tu as un navigateur (Claude in Chrome, navigateur intégré) : ouvre le lien dans un onglet **au premier plan**, attends une dizaine de secondes, lis le texte, clique sur « Transcript », relis.
3. Sinon, demande à l'utilisateur de coller la transcription (bouton « Copy Transcript » sur Fathom).

**N'utilise jamais un simple fetch, WebFetch ou curl** : tu n'obtiendrais qu'une page « Network Error ».

## Étape 2 · Le diagnostic → `demos/<id>/diagnostic.md`

Lis **toute** la transcription, pas seulement le résumé Fathom. Recoupe le résumé avec la transcription : il contient parfois des erreurs (dates, chiffres). Les noms des intervenants et certains mots sont souvent mal transcrits : corrige d'après le contexte, et marque `à confirmer` ce dont tu n'es pas sûr.

**D'abord, vérifie qu'il y a assez de matière.** Si l'appel est vide, coupé, ou ne dit pas ce que le client vend : **arrête-toi là**. N'invente pas de client, ne publie aucun artefact, n'écris pas `agents.json`. Écris `diagnostic.md` avec ce que tu sais et les questions à poser, puis envoie le message « appel sans matière » de l'étape 7.

Si l'appel n'est pas un vrai diagnostic (admission, découverte menée par un associé…) mais contient assez de matière, fais tout le workflow et adapte le recentrage et le message de l'étape 6. Cette règle passe avant « sans demander de confirmation ».

Puis écris :

1. **Le contexte de l'appel** :
   - Le type d'appel : diagnostic, appel d'admission ou de découverte, deuxième appel… Si ce n'est pas un vrai diagnostic, dis-le en haut et liste ce qui manque.
   - Qui a mené l'appel, qui était là, et la date du deuxième appel s'il est déjà calé, avec ce qui a été annoncé pour cet appel (une démo, un audit à plusieurs…).
   - **Tu ou vous** : comment le client et l'interlocuteur se parlaient. Tout ce que le client verra reprend ce choix.
   - **Ce qui lui a été promis** pendant l'appel (une démo précise, un document, un délai).
   - Les liens qu'il a donnés ou promis d'envoyer.
2. **Le client en quelques lignes** : ce qu'il vend, à qui, à quel prix, seul ou en équipe, ce qu'il utilise déjà comme IA. S'il vend un logiciel, une formation ou s'il est une agence, ses clients à lui sont la cible des agents.
3. **Comment il trouve ses clients aujourd'hui** : chaque canal (pubs, fiche Google, réseaux, LinkedIn, bouche-à-oreille…), ce que ça lui rapporte, qui le gère, ce qu'il a déjà essayé et qui n'a pas marché.
4. **Son vrai problème**, en une phrase. Souvent, ce n'est pas ce qu'il a demandé. Exemples : « Il pense avoir besoin d'un site. En vrai, il n'a pas assez de demandes. » ou « Il a assez de clients. En vrai, tout passe par lui et il ne peut pas en prendre plus. »
5. **Ce qu'il veut** : qu'on fasse tout à sa place, apprendre, ou qu'on crée ses agents et qu'on lui apprenne à s'en servir. Et son budget s'il l'a donné.
6. **Les agents possibles**, un bloc par agent :

```
Agent        : <nom simple, ex. « Agent de relance des devis »>
Type         : Ramène des clients | Fait gagner du temps | Nouveau produit à vendre
Aujourd'hui  : <ce qu'il fait aujourd'hui sur ce sujet, ou « rien »>
Ce que fait l'agent : <en 2 ou 3 phrases>
Ce qu'il donne à l'agent : <sa cible, ses fichiers clients, ses textes, ses vidéos brutes…>
Ce qu'il récupère : <leads, rendez-vous, devis signés, posts publiés…>
Ses outils à brancher : <boîte mail, agenda, CRM, site, téléphone, LinkedIn… ou « aucun »>
Ce que ça peut lui rapporter : <avec ses chiffres, sinon « À demander »>
Ce qu'il a dit : <une phrase courte de l'appel>
```

   Si l'agent qu'il décrit en regroupe plusieurs (« un gros agent qui fait tout »), découpe-le et note-le.
7. **Une ou deux idées en plus** : des agents qu'il n'a pas cités mais qui répondent à son vrai problème. Marque-les `[IDÉE AJOUTÉE]`. Pense au chemin complet du client. **Attirer** : contenu, pubs, LinkedIn. **Engager** : prospection par email, LinkedIn ou DM, guide gratuit puis relances. **Qualifier** : chatbot sur le site ou WhatsApp, agent vocal. **Convertir** : relance des devis, des rendez-vous manqués, des essais gratuits, réactivation des anciens clients. **Gagner du temps** : support client, devis, facturation, reporting, tout ce qui passe aujourd'hui par lui.
8. **Les signaux** : déçu par une agence, veut payer au résultat, n'écoute pas, budget serré, plusieurs décideurs.
9. **Les informations sensibles** (salaire, santé, conflits, remarques sur un employeur ou un associé) : note-les seulement ici et dans la page de préparation, jamais dans ce que le client verra.
10. **Les questions à lui poser** avant ou pendant la démo.
11. **L'agent prioritaire**, en deux phrases : pourquoi celui-là. Règles pour le choisir :
    - celui qui répond à sa douleur principale, avec ses mots ;
    - à douleur égale, celui qui lui ramène des clients ;
    - celui qui se montre facilement en démo ;
    - **si une démo précise lui a été promise pendant l'appel, c'est celle-là**. Si tu penses qu'un autre agent est meilleur, garde la démo promise et présente l'autre en option : ne le surprends pas.

Écris aussi `demos/<id>/agents.json` :

```json
[{ "agent": "", "type": "", "aujourd_hui": "", "ce_que_fait_l_agent": "", "entrees": "", "sorties": "", "outils": [], "valeur_mensuelle_eur": null, "citation": "", "idee_ajoutee": false, "prioritaire": false }]
```

## Étape 3 · Choisir la démo → `demos/<id>/propositions.md`

Une **démo principale** pour l'agent prioritaire, et au maximum une ou deux autres en option. Pour chacune :

- **Un nom** qui parle au client (ex. « L'assistant téléphonique de Marc »).
- **Ce qu'on va lui montrer, étape par étape**. `docs/methode-dddc.md` liste ce qu'on montre pour chaque type d'agent.
- **Le format** (voir l'étape 5).
- **Ce que ça peut lui rapporter**, avec ses chiffres à lui. Sinon, `À demander`.
- **Où ça tournera une fois livré** (voir `docs/hebergement.md`), quels comptes et quelles clés le client devra avoir, et ce que ça coûtera par mois. Si tu ne peux pas le chiffrer, écris `À chiffrer` et ce qu'il faut chiffrer.
- **Le temps pour le livrer** : quelques jours, une semaine, plus.

Termine par **l'offre**, en une seule phrase : un seul prix, sans abonnement, qui comprend l'agent prioritaire et 3 mois de coaching (on optimise l'agent avec lui, il le prend en main et apprend à le modifier tout seul). Le montant dépend du client : écris `Prix : à fixer` et n'invente pas de chiffre. 50 % à la commande, 50 % à la livraison.

## Étape 4 · L'audit → `demos/<id>/audit.md`, puis l'artefact Slides

Au deuxième appel, avant la démo, on montre au client **pourquoi ça ne marche pas aujourd'hui** et **ce qui marche chez les autres**. Écris d'abord `audit.md` :

- **Son point de départ** : ce qui ne va pas aujourd'hui, concrètement. S'il a donné ses liens (site, profil, fiche Google), va les voir.
- **Ce qui marche dans sa niche** : 3 à 5 concurrents ou comptes qui ont des résultats, et ce qu'ils font de différent, avec la source. Marque `à vérifier` ce que tu n'as pas vu sur la source elle-même.
- **Ce que ça lui coûte de ne rien changer**, avec ses chiffres à lui. Sinon, ce qu'on calculera ensemble.
- **Les affirmations à vérifier** : si le client cite une loi, un chiffre de marché ou un prix de concurrent, vérifie-le sur le web et corrige avec la source.

Recherches web : cherche librement les concurrents, la niche et les mots-clés. Pour le client lui-même, va seulement sur les liens qu'il a donnés, ou cherche le nom de son entreprise s'il l'a dit pendant l'appel. Ne tape pas son nom de personne dans un moteur de recherche, et n'y envoie jamais d'informations privées tirées de l'appel (chiffres internes, problèmes, noms de ses clients). S'il manque un lien, ajoute-le à « ce qu'il faut encore lui demander ».

Puis crée la présentation à partir de `templates/audit/` (lis son README) : outil **Artifact**, `action: "quickstart"` avec `intent: "slides"`, et les instructions du type Slides. Si le type Slides n'est pas proposé, fais une page artefact avec une section par diapositive. 6 à 8 diapositives, peu de texte, ses mots à lui, **tu ou vous comme dans l'appel** :

1. Titre : « [Son activité] : [son objectif] »
2. Où il en est (ses chiffres, ses canaux)
3. Pourquoi ça bloque (2 ou 3 raisons concrètes)
4. Ce qui marche chez les autres
5. Ce que ça coûte de ne rien changer. Sans chiffres : « On fait le calcul ensemble », avec des cases vides.
6. Son agent : ce qu'il fait, en 3 étapes
7. Ce que ça peut rapporter. Même règle que la 5.
8. La suite, sans prix : le prix se dit à l'oral

Supprime une diapositive qui n'a vraiment rien à dire plutôt que de la laisser vide.

## Étape 5 · La démo, publiée en artefact

**Le client ne sait pas ce qu'est un agent IA.** La démo doit lui faire voir son futur outil, simplement, et lui donner envie. Elle n'a pas besoin de fonctionner pour de vrai : elle doit être **visible, compréhensible, et faire « waouh »**. Il doit se dire : « C'est exactement ce que je veux, et je comprends comment ça marche. »

Le modèle est `templates/artefact/index.html` : une petite application avec une barre latérale, ses agents, ses outils connectés et ses réglages. Elle a déjà toute la mise en forme : tu remplis seulement le bloc `DEMO`.

### 1. Découpe son agent en 2 à 4 agents, dans l'ordre où ils travaillent

Chaque agent fait **une seule chose**, avec **un gros bouton** et **un résultat qu'on voit tout de suite**. Exemples :

| Son besoin | Agent 1 | Agent 2 | Agent 3 |
|---|---|---|---|
| Prospection par email | Trouver des leads (`table`, bouton « Chercher des leads ») | Préparer les emails (`inbox`, « Préparer les emails ») | Relancer (`sequence`, « Lancer les relances ») |
| LinkedIn | Écrire mes posts (`composer`, un bouton par type de post) | Trouver des prospects (`table`) | Premier message (`inbox`, messages LinkedIn) |
| Chatbot ou agent vocal | Répondre aux visiteurs (`chat`, avec des questions types en boutons) | Rendez-vous pris (`table`) | Relance des rendez-vous manqués (`sequence`) |
| Relance des devis | Devis en attente (`table`) | Écrire les relances (`inbox`) | Suivi (`sequence`) |
| Contenu, vidéos | Idées et accroches (`composer`) | Scripts (`composer`) | Planning de publication (`table`) |
| Gagner du temps sur une tâche | La matière brute (`table`) | Le résultat préparé (`inbox` ou `composer`) | Ce qui est à valider (`table`) |

Les vues possibles : `table` (une liste qui se remplit ligne par ligne), `inbox` (une boîte mail ou une messagerie où les messages arrivent), `composer` (un générateur avec un bouton par type de contenu), `sequence` (des relances avec leurs délais), `chat` (une fenêtre de discussion), `stats` (des chiffres et des barres : tableau de bord, bilan, publicités, référencement).

Si on lui a promis quelque chose de précis pendant l'appel (un tableau de bord, des publicités…), un des agents doit le montrer.

### 2. Remplis le bloc `DEMO`

- `app` : le nom de son activité, ses initiales, sa couleur (`accent`) si tu la connais, et `tu: true` ou `false` selon l'appel.
- `accueil` : le grand bouton du tableau de bord, qui lance tous les agents l'un après l'autre.
- `connexions` : **ses vrais outils** (Gmail, Outlook, LinkedIn, Google Sheets, son agenda, son CRM, son site…), avec à chaque fois ce que l'agent en fait. C'est ce qui lui fait comprendre comment ça se branche. Un outil qu'il n'a pas encore mais qu'on branchera : `etat: "à brancher"`. N'invente pas un outil qu'il utilise.
- `reglages` : sa cible, son offre, son ton, sa signature, ses règles. Modifiables pendant la démo.
- `activite` : 3 ou 4 lignes de « ce qui s'est passé », marquées « (exemple) » quand c'est inventé.
- `agents` : pour chacun, `nom`, `role` (une phrase), `vue`, `outils`, `bouton`, `attente` (ce qui s'affiche pendant qu'il travaille, ex. « Recherche sur Google Maps »), `ctaTitre`, `ctaTexte`, `stat`, et **tout le contenu déjà écrit** :
  - `table` : de **vraies lignes** quand c'est possible (pour la prospection, 10 à 15 vraies entreprises de sa cible trouvées sur le web, informations publiques, avec la source dans `infos`). Des entreprises, jamais des personnes nommées. Pour LinkedIn, rappelle les limites d'envoi par jour dans les réglages ;
  - `stats` : `cartes` (chiffres), `barres` (un petit graphique), `decisions` (ce qu'il valide), tout marqué « (exemple) » sauf ses vrais chiffres ;
  - `inbox` : un message **complet** pour chaque ligne de la `table` qui mène à cet agent (au minimum 3), écrit par toi, dans son ton. Pour LinkedIn, mets `expediteur` (son profil) et un libellé de bouton adapté (`action.libelle`, `libelleValider`) ;
  - `composer` : un exemple complet pour **chaque** type de post ;
  - `sequence` : les relances avec leurs délais et leurs textes ;
  - `chat` : le premier message et 3 ou 4 questions types avec leur réponse.

**Pour l'effet « waouh »** : montre ses vraies choses dès que tu les as (ses vrais concurrents, de vraies entreprises de sa ville, son vrai produit, ses mots). C'est ce qui le fait réagir, plus que l'interface.

**Le résultat doit s'afficher même sans Claude.** Les textes que tu écris sont ceux qui apparaissent quand on clique (ils s'écrivent mot par mot à l'écran). Si la démo est publiée avec `capabilities: {"sample": {}}`, Claude réécrit en plus en direct quand on clique sur « Réécrire avec l'IA » ou sur le bouton d'un générateur : c'est un bonus.

Règles :
- Ses mots, son métier, ses vrais outils. Aucun jargon technique (pas de « API », « webhook », « prompt »).
- Jamais de montant en euros inventé. Les chiffres inventés sont marqués « (exemple) ».
- `consigne` de chaque agent qui écrit : métier, cible, ton, règles, format. Ajoute « N'invente aucun fait sur la personne ou l'entreprise à qui tu écris. » Les messages aux clients du client prennent le ton que lui a avec ses clients (souvent le vous). Pour la prospection, ajoute les règles (CNIL pour l'email B2B : se présenter, permettre de se désinscrire).
- `<title>` court (2 à 4 mots), et `pied` qui dit que les chiffres et les statuts sont des exemples.

### 3. Vérifie et publie

Ouvre la page une fois (navigateur ou capture d'écran) : « Lancer mes agents », puis chaque agent et son bouton, doivent produire un résultat visible. Puis publie avec l'outil **Artifact** et `capabilities: {"sample": {}}`.

**Autres formats, seulement si c'est vraiment ce qu'il veut voir** : un site ou une landing page → maquettes (`action: "quickstart"`, `intent: "design"`) ; un tableau de bord de chiffres → type Data (`intent: "other"`) ; une vidéo d'exemple si un outil vidéo est branché à Claude Code. Pour un agent qui répond au téléphone, remplis aussi `templates/agent-vocal/agent.md`.

## Étape 6 · Préparer le deuxième appel → `demos/<id>/appel-2.md`, puis l'artefact « Préparation »

Écris dans `appel-2.md` :

- **Le message pour caler l'appel** (WhatsApp ou email, 4 ou 5 lignes, naturel, tu ou vous comme dans l'appel). Si l'appel 2 est déjà calé, un message de confirmation à la place, qui annonce ce qu'on va montrer (surtout si l'appel avait été présenté autrement). Écris-le pour la personne qui a mené l'appel 1 et signe avec son prénom ; si tu ne le sais pas, `[ton prénom]`.
- **Le déroulé**, dans cet ordre. C'est l'utilisateur qui partage son écran :
  1. Recentrer : « Je te propose qu'on se concentre sur … Le reste, ce sera pour plus tard. »
  2. L'audit (la présentation).
  3. La démo : « Voilà à quoi va ressembler ton outil. » Clique sur « Lancer mes agents », puis ouvre chaque agent et clique sur son bouton : le client voit le résultat apparaître. Montre les outils connectés et les réglages. Dis que c'est l'interface, pas le produit fini.
  4. « J'ai beaucoup parlé. Tu as des questions ? » En général, la question, c'est le prix.
  5. Le prix, un seul, avec ce qu'il comprend (l'agent et 3 mois de coaching), le paiement en deux fois et le délai.
  6. La suite : les autres agents de sa liste.
- **La proposition écrite** à envoyer le jour même : ce qui est compris et ce qui ne l'est pas, `Prix : à fixer`, le paiement en deux fois, le délai, les accès nécessaires.
- **Les objections probables**, tirées de l'appel, avec une réponse courte. Prévois toujours :
  - « Il y a un abonnement ? » : non, c'est un seul prix. Tout est à son nom, ensuite il ne paie que ses outils.
  - « Je saurai m'en servir ? » : oui, les 3 mois de coaching sont compris, il apprend à le modifier lui-même.
  - « Et si ça ne marche pas ? » : c'est pour ça qu'il voit la démo avant de payer.
  - S'il l'a évoqué : « Je veux payer au résultat » : on ne promet pas de résultat, mais il voit son agent marcher avant de payer, et il ne paie la moitié qu'à la livraison.

Puis publie la **page de préparation** : copie `templates/preparation/index.html` dans `demos/<id>/`, remplis tout le bloc `PREP` (lis `templates/preparation/README.md`), avec les liens de l'audit et de la démo. Publie-la avec l'outil **Artifact**, sans capacité particulière. Elle est pour l'utilisateur, pas pour le client.

## Étape 7 · Le message final, dans le chat

**Cas normal**, dans cet ordre. Un seul bloc de liens par client, même s'il y avait plusieurs appels. Si tu as mis à jour des artefacts existants, dis-le (« mêmes liens qu'avant, mis à jour avec l'appel du … »).

1. **Les liens des artefacts**, cliquables, chacun sur sa ligne :
   - Préparation de l'appel 2 (pour toi) : <lien>
   - Audit à montrer (présentation) : <lien>
   - Démo de <nom de l'agent> : <lien>
2. En 3 lignes : son vrai problème, l'agent choisi et pourquoi, ce qu'il faut encore lui demander.
3. Ce que l'utilisateur doit faire avant l'appel (ex. regarder son profil, vérifier un concurrent marqué « à vérifier »).
4. Le rappel : « Les artefacts sont privés. Pour envoyer un lien au client, ouvre l'artefact et partage-le depuis le menu Partager. Avant l'appel, ouvre la démo et clique une fois sur « Réécrire avec l'IA » : Claude te demandera de l'autoriser, et ensuite il écrira vraiment en direct devant le client. »

**Appel sans matière** : pas de lien. Utilise ce modèle :

> Pas de lien cette fois : je me suis arrêté au diagnostic.
> L'appel avec <prénom> dure <durée>. On y entend <ce qu'on entend>. Il ne dit pas <ce qui manque>, donc je n'ai rien inventé et je n'ai publié aucun artefact.
> À faire : regarde dans Fathom s'il y a un autre enregistrement de cet appel. Sinon, refais le diagnostic avec Fathom allumé : les questions sont dans `demos/<id>/diagnostic.md`.

---

## Règles

- **N'invente jamais** un chiffre, un outil, un fait ou un besoin que le client n'a pas évoqué. Une idée ajoutée est toujours marquée `[IDÉE AJOUTÉE]`. Un chiffre d'exemple n'est permis que dans la démo, toujours marqué « (exemple) », et jamais en euros.
- Les chiffres publics (moyennes du marché, prix des concurrents) sont permis **avec leur source**, et jamais présentés comme une promesse. Si le client demande « combien ça va me rapporter » ou un taux de conversion : donne les moyennes publiques sourcées, en disant bien ce qu'elles mesurent (des réponses, pas des ventes), puis le calcul à faire avec ses chiffres.
- **Aucune clé API pour la démo.** Les artefacts utilisent le compte Claude de l'utilisateur. Si une clé te semble vraiment nécessaire, **arrête-toi et demande** : quelle clé, pourquoi, où la créer, combien elle peut coûter. `docs/cles-et-outils.md` dit quelle clé sert à quoi.
- L'utilisateur met lui-même ses clés dans `.env` (ignoré par git ; modèle dans `.env.example`). Ne lui demande jamais de coller une clé dans la conversation, et n'écris jamais de clé dans le code.
- Les artefacts sont **privés** par défaut. Tu ne peux pas les partager : c'est l'utilisateur qui le fait depuis le menu Partager.
- Rien de privé ou de sensible dans ce que le client verra (audit, démo). La page de préparation est pour l'utilisateur seulement.
- Modèle par défaut pour les agents livrés : le Claude le plus récent adapté (Sonnet pour le volume, Opus pour le raisonnement difficile).
- En production, les comptes sont **au nom du client**. Celui qui construit l'agent est invité, pas propriétaire.
