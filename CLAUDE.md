# Démo + devis à partir d'un Fathom

Ce repo transforme **un ou plusieurs appels avec un prospect, enregistrés sur Fathom**, en deux **artefacts Claude** prêts à envoyer :

| Artefact | Pour qui | Ce qu'il y a dedans |
|---|---|---|
| **La démo** | Le client, par lien ou en partage d'écran | Son futur outil : ses agents comme de petits employés animés, avec pour chacun sa fiche **Input · Contexte · Output**, ce qu'il coûte et un gros bouton qui fait apparaître le résultat. Ses outils connectés, ses réglages, et un onglet **Crédits** qui dit ce qu'il paie, outil par outil. Le tout aux couleurs de son LinkedIn ou de son site. (`templates/artefact/`) |
| **Le devis** | Le client | Le prix que **l'utilisateur** a fixé, le geste commercial s'il y en a un, la TVA, le délai de livraison bien visible, le paiement en deux fois, le déroulé, la signature. (`templates/devis/`) |

Plus, dans le chat : **le message d'envoi** (WhatsApp ou email) à copier-coller.

La méthode est dans `docs/methode-dddc.md` : lis-la avant de commencer. On l'utilise dans **Claude Code, dans l'app Claude de bureau** : tu as l'outil **Artifact**, sers-t'en.

Dès que l'utilisateur colle un ou plusieurs liens `https://fathom.video/share/...`, déroule le workflow ci-dessous. Tu poses **toutes tes questions en une fois, à l'étape 3, avant de générer quoi que ce soit**. Ensuite, tu enchaînes sans redemander de confirmation. Parle à l'utilisateur en français, tutoie-le, fais des phrases simples.

Ce qu'il faut garder en tête :

- Le client ne sait pas ce qu'est un agent IA. La démo doit lui faire **comprendre comment chaque agent travaille** (quand il se lance, ce qu'il reçoit, ce qu'il sait, ce qu'il rend, s'il faut valider) et lui donner envie : c'est **son** outil, à **ses** couleurs, avec **ses** mots.
- Sa vraie question est souvent « comment je trouve plus de clients ? », parfois « comment je gagne du temps ? ». Les agents répondent à **sa** douleur principale.
- Il veut savoir **ce que ça lui coûtera chaque mois** en plus du prix : abonnements, crédits à recharger, outils gratuits. L'onglet Crédits y répond, avec les vrais prix publics.
- **Rien de personnel dans le repo.** Le repo est public et partagé. Les données des clients restent dans `demos/`, les infos de l'utilisateur dans `entreprise.local.json`. Ces deux emplacements sont ignorés par git.

---

## Étape 0 · Préparer

- Si `node_modules/` n'existe pas : `npm run setup` (installe Playwright et Chromium, une seule fois).
- Ne commite jamais `demos/`, `entreprise.local.json` ni `.env`.

## Étape 1 · Récupérer le ou les appels

```bash
node scripts/fetch-fathom.mjs "<lien-fathom>"
```

Le script écrit `demos/<titre-de-l-appel>/fathom.md`. Une fois l'appel lu, renomme le dossier en `demos/<metier-prenom>/` (minuscules, sans accents, ex. `cuisiniste-marc`). C'est `<id>` dans la suite.

**Plusieurs appels avec le même client** (même prénom, même entreprise ou même produit, même si le titre Fathom diffère) : un seul dossier. Pour ajouter un appel à un client existant : `node scripts/fetch-fathom.mjs "<lien>" demos/<id>` (le script écrit `fathom-2.md`, `fathom-3.md`…). Lis-les tous dans l'ordre des dates : le plus récent l'emporte quand ils se contredisent, et les promesses s'additionnent. En cas de doute sur « est-ce le même client ? », demande (tu peux le faire à l'étape 3).

**Si le client a déjà ses artefacts** (`demos/<id>/liens.md` existe) : republie chacun **à son lien existant** (paramètre `url` de l'outil Artifact, après `action: "read"`). Le client garde les mêmes liens.

**Si le script échoue** : relance-le une fois. Sinon, ouvre le lien dans un navigateur (navigateur intégré ou Claude in Chrome), attends une dizaine de secondes, lis le texte de la page, clique sur l'onglet « Transcript » (en JavaScript : l'élément dont le texte est exactement `TRANSCRIPT`), attends 3 secondes et relis. En dernier recours, demande à l'utilisateur de coller la transcription (« Copy Transcript » sur Fathom). N'utilise jamais un simple fetch, WebFetch ou curl : la page est vide sans JavaScript.

## Étape 2 · Le diagnostic → `demos/<id>/diagnostic.md`

Lis **toute** la transcription, pas seulement le résumé Fathom (il contient parfois des erreurs). Les noms sont souvent mal transcrits : vérifie l'orthographe sur son profil LinkedIn ou son site à l'étape 4, et marque `à confirmer` ce dont tu n'es pas sûr.

**S'il n'y a pas assez de matière** (appel vide, coupé, on ne sait pas ce que le client vend) : arrête-toi. N'invente rien, ne publie rien. Écris `diagnostic.md` avec ce que tu sais et les questions à poser, et dis-le à l'utilisateur.

Sinon, écris :

1. **Le contexte** : chaque appel (date, durée, qui l'a mené), **tu ou vous** (ce que verra le client reprend ce choix), ce qui lui a été promis (une démo, des images, un tableau de bord…), les liens qu'il a donnés (site, LinkedIn).
2. **Le client** : ce qu'il vend, à qui, à quel prix, ses outils et abonnements actuels (LinkedIn Premium, Gmail, CRM, ChatGPT…), ce qu'il veut garder à la main (souvent : répondre lui-même aux prospects).
3. **Comment il trouve ses clients aujourd'hui** et ce qui n'a pas marché.
4. **Son vrai problème**, en une phrase.
5. **Les signaux** : déçu par une agence, veut payer au résultat, a peur pour son compte LinkedIn, budget, ROI.
6. **Les agents**, dans l'ordre où ils travaillent. Si son idée est « un gros agent qui fait tout », découpe-la en **3 à 5 agents** qui font chacun une seule chose. Tout ce qui lui a été promis pendant les appels doit apparaître dans un agent. Ajoute au besoin un agent **Relances** (sans suivi, les contacts tombent à l'eau) et un agent **Suivi des résultats** (il veut voir ce que l'outil lui rapporte) : marque-les `[IDÉE AJOUTÉE]`.
7. **Les informations sensibles** (santé, conflits, remarques sur des tiers) : seulement ici, jamais dans la démo ni le devis.

## Étape 3 · Les questions, toutes en une fois, AVANT de générer

Ne génère ni la démo ni le devis avant d'avoir les réponses. Pose les questions avec l'outil `AskUserQuestion` (4 questions maximum par appel : fais deux appels de suite si besoin ; pour une réponse libre comme un prix, propose 2 ou 3 options plausibles, l'utilisateur peut toujours taper « Autre »). Sans cet outil, pose-les dans un seul message numéroté et attends la réponse.

**A. Une seule fois : l'entreprise de l'utilisateur** (pour le devis). Si `entreprise.local.json` existe, relis-le et ne repose pas ces questions. Sinon, demande : nom légal de la société, nom commercial, adresse, numéro d'immatriculation (SIRET, company number…), régime de TVA (TVA française 20 %, micro-entreprise en franchise, société hors UE, autre), nom de contact, prénom pour signer les messages. Enregistre les réponses dans `entreprise.local.json` (modèle : `entreprise.example.json`). Ce fichier ne part jamais sur GitHub.

**B. Pour chaque client :**
1. **Le prix** à facturer, et s'il est **HT ou TTC**. Tu ne proposes jamais de prix toi-même comme une évidence, et tu n'en inventes jamais.
2. **Un geste commercial ?** Si oui, le prix habituel (affiché barré) et la raison à donner dans le message (ex. un délai de réponse).
3. **Le délai de livraison** (par défaut : 2 semaines maximum après l'acompte) et **le paiement** (par défaut : 50 % à la signature, le travail démarre à réception, 50 % à la livraison). Le suivi compris (par défaut : 3 mois de coaching et de maintenance).
4. **Ce qui reste flou dans l'appel** et change la démo : un canal, un outil, un agent promis à confirmer, le tu ou le vous si l'appel est ambigu.
5. **L'adresse du client** pour le devis (sinon le champ restera « à compléter »).
6. **Son LinkedIn ou son site**, si l'appel ne le donne pas (pour la charte de l'étape 4).

Ne reprends **aucune date de rendez-vous** entendue dans l'appel (« on se revoit le 6 ») dans le devis ou le message sans que l'utilisateur la confirme : ce qui compte, c'est le délai de livraison après paiement.

## Étape 4 · La charte du client (LinkedIn ou site)

La démo doit ressembler à **son** univers : couleurs, typo des titres, accroche, style de ses visuels et de ses posts.

1. Ouvre son profil LinkedIn (ou son site). LinkedIn demande d'être connecté : le navigateur intégré ne l'est généralement pas. Utilise **Claude in Chrome**, dans le navigateur où l'utilisateur est connecté : `list_connected_browsers`, puis essaie chaque navigateur relié (`select_browser`) jusqu'à voir le profil, pas la page « Join LinkedIn ». Ne te connecte jamais à la place de l'utilisateur. Si aucun navigateur n'est connecté, demande des captures d'écran (bannière, en-tête, 2 posts avec image).
2. Relève : les couleurs de la bannière (fond, couleur des titres, couleur d'accent), le style de typo (à empattements ou non), l'accroche et ses mots-clés, son titre de profil, sa ville, une phrase signature s'il en a une, le style de ses images de posts (fond, décor), la façon dont il écrit ses posts (format des titres, longueur, hashtags, mention légale).
3. Vérifie l'orthographe exacte de son nom.
4. N'utilise **jamais** sa photo ni ses images : la démo montre ses initiales. Ferme les onglets que tu as ouverts.

Ces infos vont dans `demos/<id>/charte.md`, puis dans la démo (étape 6).

## Étape 5 · Les crédits : ce que le client paiera chaque mois

Pour chaque outil dont les agents ont besoin, **vérifie le prix sur la page de tarifs officielle, le jour même** (recherche web), et note la source et la date. Les prix changent : ne reprends jamais un prix de mémoire. Repères et outils habituels : `docs/cles-et-outils.md`.

- Classe chaque outil : **Abonnement**, **Crédits à recharger**, **Gratuit**, **Déjà payé** (ce que le client a déjà), **À chiffrer** (quand tu n'as pas trouvé de prix fiable).
- Pour l'IA (crédits) : calcule un **coût par action** (un post, un email, une invitation, une relance, un bilan) à partir du prix du modèle par million de tokens et d'une estimation de ce que lit et écrit chaque action. Multiplie par un volume mensuel réaliste (ex. 20 invitations par jour ouvré). Écris la base de calcul. Tout ce qui est estimé est marqué « estimation ».
- Ce qui n'a pas de prix officiel clair (ex. le prix d'une image) : « à confirmer sur les premiers essais ».
- Attention aux devises : n'additionne pas des € et des $ sans le dire.

## Étape 6 · La démo → `demos/<id>/demo.html`, publiée en artefact

Copie `templates/artefact/index.html` dans `demos/<id>/demo.html`, lis-la, puis personnalise trois endroits (le README du template les détaille) :

1. **Le bloc « CHARTE DU CLIENT »** dans le `<style>` : ses couleurs en clair et en sombre, la police des titres (et le `<link>` Google Fonts), les couleurs de la bannière (`--ban-*`) et des images de posts (`--vis-*`).
2. **Le `<title>`** : « Nom de son activité · Agents ».
3. **Le bloc `DEMO`** :
   - `app`, `client.prenom` (le tableau de bord dit « Bonjour <prénom> »), `pied` (qui dit ce qui est exemple).
   - `banniere` : son accroche avec un `motCle` mis en couleur, ses `piliers` (les étapes de ses agents), ses initiales, son nom, son titre de profil et sa ville, sa phrase signature, un `decor` proche de sa bannière (`courbe`, `montagnes`, `vagues` ou `aucun`).
   - `connexions` : ses vrais outils et ceux à brancher, avec leur `cout` en un mot (« 49 €/mois », « Gratuit », « Déjà payé », « Crédits »…).
   - `reglages` : sa cible, son offre, **son ton tel qu'il écrit vraiment** (format de ses posts, hashtags, mentions légales), sa signature, ses règles (limites d'envoi, validation, arrêt dès qu'un prospect répond).
   - `activite` et `enDirect` : quelques événements, toujours marqués « (exemple) ».
   - `agents` (3 à 5), chacun avec :
     - `equipe` : un **surnom de petit employé** (« La Plume », « Le Détective », « Le Facteur », « Le Relanceur », « L'Analyste »…), son animation (`plume`, `loupe`, `facteur`, `relance`, `analyste`, `bulle`), une phrase de repos (« Prochain lot lundi 8 h »), 3 à 5 phrases de travail **avec ses vrais mots** (« J'ouvre tes deux livres… »), une phrase de fin.
     - `fiche` : **Input** (`lancement` : « Automatique », « Manuel » ou « Automatique + manuel » ; `quand` ; `recoit`), **Contexte** (`fixe` : ce qu'il sait toujours, ex. ses livres, sa charte, sa cible ; `variable` : ce qui change à chaque tâche, ex. le profil du prospect, l'actu), **Output** (`rend`), `cout` (en une phrase, depuis l'étape 5), `validation` (true/false) et `validationTexte` (qui valide quoi, avant quelle publication).
     - Le contenu déjà écrit selon la vue : `table` (10 à 15 **vraies entreprises** de sa cible, sources publiques, source indiquée, jamais de particuliers nommés), `inbox` (un message complet pour au moins 3 lignes + un `modele` avec `{nom}` pour les autres), `composer` (un exemple complet **dans son style d'écriture** pour chaque type de post, et `visuels` pour l'image à sa charte), `sequence`, `stats` (tout marqué « exemple » sauf ses vrais chiffres), `chat`.
     - `consigne` de chaque agent qui écrit : métier, cible, ton, règles, format, et « N'invente aucun fait sur la personne ou l'entreprise à qui tu écris. »
   - `credits` (étape 5) : `resume` (3 ou 4 chiffres : abonnements fixes, crédits par mois, gratuits, total par mois), `outils` (une carte par outil avec prix, type, à quoi il sert, quels agents, ce qu'il faut faire, lien vers les tarifs), `actions` (coût par action et total), `baseCalcul`, `recharge` (solde d'exemple, seuil, montant, consommation mensuelle), `maj` (« Prix publics vérifiés le <date> »).

Règles : ses mots, son métier, ses vrais outils. Aucun jargon (pas de « API », « webhook », « prompt »). Jamais de montant en euros inventé pour ses résultats : les chiffres inventés sont marqués « (exemple) ».

## Étape 7 · Le devis → `demos/<id>/devis.html`, publié en artefact

Copie `templates/devis/index.html` dans `demos/<id>/devis.html` et remplis le bloc `DEVIS` (voir `templates/devis/README.md`) :

- `emetteur` depuis `entreprise.local.json` ; `client` depuis l'appel et l'étape 3 (champ vide = « à compléter », jamais inventé).
- `vous` selon l'appel ; `numero` (`DEV-<année>-<suite>`), `date` du jour, `validite` (+30 jours par défaut).
- `objet` en 2 phrases ; `lignes` = les agents de la démo, puis tableau de bord, onboarding et coaching, maintenance.
- `prix` : montant, base HT/TTC et régime de TVA **donnés par l'utilisateur**, `prixHabituel` s'il y a un geste commercial.
- `delai`, `paiement`, `deroule` selon l'étape 3. Le délai doit sauter aux yeux : « livré en 2 semaines maximum à compter de la réception de l'acompte ».
- `mesure` : ce que le tableau de bord lui montrera (ce qui répond à son besoin de ROI).
- `conditions` : rappelle que les abonnements et crédits des outils (onglet Crédits de la démo) sont à sa charge, sur des comptes à son nom.

## Étape 8 · Vérifier, puis publier

1. Ouvre chaque page une fois dans le navigateur intégré (`file://…/demos/<id>/demo.html?v=1`). Un fichier local s'ouvre comme une page figée qui garde son état : pour repartir de zéro, rouvre-le avec un autre `?v=`. Découpe tes tests JavaScript en appels de moins de 40 secondes.
2. Démo : « Lancer mes agents » (chaque petit employé attend son tour, travaille, coche « terminé »), chaque agent et son bouton, sa fiche Input · Contexte · Output, l'onglet Crédits (cartes, recharge), Connexions, Réglages. Regarde une capture du tableau de bord : la bannière doit rappeler son LinkedIn.
3. Devis : totaux justes, geste commercial, délai visible, aucun champ inventé.
4. Publie la démo avec l'outil **Artifact** et `capabilities: {"sample": {}}` (« Réécrire avec l'IA » fait alors écrire Claude en direct). Publie le devis sans capacité.
5. Écris les deux liens dans `demos/<id>/liens.md`. Pour toute modification ensuite : republie le même fichier, au même lien. Une fois un artefact partagé, le client voit chaque nouvelle version tout de suite : préviens l'utilisateur.

## Étape 9 · Le message final, dans le chat

1. Les deux liens, chacun sur sa ligne : « Démo : … » et « Devis : … ».
2. En 3 lignes : son vrai problème, les agents et pourquoi, ce que ça lui coûtera par mois (onglet Crédits).
3. Ce qui reste « à compléter » dans le devis ou « à confirmer » dans la démo.
4. **Le message d'envoi**, prêt à copier, dans un bloc de code : WhatsApp par défaut, **tu ou vous comme dans l'appel**, signé avec le prénom de `entreprise.local.json`. Il présente la démo et le devis, le prix (et le geste commercial avec sa raison, s'il y en a un), le délai de livraison après paiement, et invite à poser des questions. Pas de date de rendez-vous non confirmée.
5. Le rappel : « Les artefacts sont privés. Pour les envoyer, ouvre-les et partage-les depuis le menu Partager. »

---

## Optionnel, seulement si l'utilisateur le demande

- **La préparation de l'appel suivant** (`templates/preparation/`) : diagnostic, déroulé, objections. Pour l'utilisateur seulement.
- **L'audit** en présentation (`templates/audit/`, type Slides) : où il en est, pourquoi ça bloque, ce qui marche ailleurs.
- **Un agent vocal** à tester au téléphone (`templates/agent-vocal/`).

## Règles

- **N'invente jamais** un prix, un chiffre, un outil, un fait ou un besoin. Une idée ajoutée est marquée `[IDÉE AJOUTÉE]`, un chiffre d'exemple « (exemple) », une estimation « estimation ».
- Les prix des outils viennent des pages officielles, avec la date et le lien.
- **Aucune information personnelle dans le repo** : ni sur l'utilisateur ou sa société (`entreprise.local.json`), ni sur ses clients (`demos/`). Ne commite jamais ces fichiers. Les exemples des templates restent fictifs.
- **Aucune clé API pour la démo** : elle utilise le compte Claude de la personne qui regarde. Si une clé te semble nécessaire, arrête-toi et demande (laquelle, pourquoi, où la créer, combien elle coûte). Ne demande jamais à l'utilisateur de coller une clé ou un token dans la conversation.
- Rien de sensible dans ce que voit le client.
- Ne te connecte jamais à un site à la place de l'utilisateur ; ne réutilise pas ses photos ou images.
- Modèle par défaut pour les agents livrés : le Claude le plus récent adapté (Sonnet pour le volume, Opus pour le raisonnement difficile).
- En production, les comptes sont **au nom du client**. Celui qui construit l'agent est invité, pas propriétaire.
