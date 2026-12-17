# Démo + devis automatisés à partir d'un Fathom

Tu as eu un ou plusieurs appels avec un prospect, enregistrés sur Fathom. Tu colles les liens dans Claude Code. Il te prépare tout de suite deux **artefacts Claude** et te les ouvre, puis il te pose ses questions (ton prix, ton délai, ce qui reste flou) pour les compléter, et te donne le message qui va avec :

| Livrable | Ce qu'il y a dedans |
|---|---|
| **La démo** | Le futur outil du client, à **ses couleurs** (reprises de son LinkedIn ou de son site). Ses agents sont de **petits employés animés** qui travaillent l'un après l'autre. Chaque agent a sa fiche **Input · Contexte · Output** (quand il se lance, ce qu'il reçoit, ce qu'il sait, ce qu'il rend, s'il faut valider) et ce qu'il coûte. Un **onglet Abonnement** montre ce que le client paiera chaque mois, outil par outil, avec les vrais prix publics : par défaut, ses agents tournent sur **son abonnement Claude, via Claude Code**, sans crédits à recharger. Un gros bouton par agent fait apparaître le résultat. |
| **Le devis** | Ton prix (et ton geste commercial s'il y en a un), la TVA selon ton statut, le **délai de livraison** bien visible, le paiement en deux fois, le déroulé, la signature. |
| **Les messages WhatsApp** | Prêts à copier, à chaque fois : un pour envoyer la démo (avec la précision que c'est une maquette), un pour le devis une fois complété. |

## Utilisation en 1 message

Dans **Claude Code, dans l'app Claude de bureau** (onglet Code), colle :

```text
Clone https://github.com/emailshared819-ui/demo-a-partir-d-un-fathom, va dans le dossier, lis CLAUDE.md et applique-le à ces appels : https://fathom.video/share/XXXXXXXX https://fathom.video/share/YYYYYYYY
```

Si tu as déjà le repo sur ton ordinateur, ouvre son dossier dans Claude Code et tape :

```text
/demo https://fathom.video/share/XXXXXXXX
```

## Ce qui se passe

1. Claude Code récupère les appels (plusieurs appels avec le même client sont fusionnés).
2. Il écrit le diagnostic : ce que le client vend, son vrai problème, les agents à lui proposer.
3. Il regarde le LinkedIn (ou le site) du client pour reprendre sa charte. LinkedIn demande d'être connecté : il passe par **Claude in Chrome**, dans ton navigateur où tu es connecté. Sans lien, il fait une charte sobre adaptée au métier.
4. Il vérifie les prix des outils (l'abonnement Claude du client et ses autres outils) sur leurs pages officielles.
5. **Il construit la démo et le devis d'une traite, les vérifie, les publie et te les ouvre**, avec **le message WhatsApp** prêt à copier pour envoyer la démo. Ce qu'il ne sait pas encore (ton prix, ta TVA, les infos de ta société, l'adresse du client) est surligné « à compléter », jamais inventé.
6. **Ensuite, il te pose ses questions, toutes en une fois** :
   - la première fois seulement, les infos de ta société pour le devis : nom, adresse, numéro, régime de TVA. Elles restent dans `entreprise.local.json`, sur ton ordinateur, jamais sur GitHub ;
   - pour chaque client : le prix (HT ou TTC), un éventuel geste commercial, le délai de livraison, le paiement, ce qui reste flou dans l'appel, son adresse, son LinkedIn ou son site.
7. Avec tes réponses, il complète et republie les deux artefacts **aux mêmes liens**, puis te donne le message WhatsApp pour envoyer le devis.

## Ce qu'il te faut

- **L'app Claude de bureau, avec Claude Code.** C'est là que les artefacts existent.
- **Node.js 18 ou plus**, pour lire la page Fathom. Claude Code l'installe s'il manque.
- **Un lien Fathom partagé publiquement** (dans Fathom : Share → lien public).
- **Claude in Chrome** (conseillé) dans un navigateur où tu es connecté à LinkedIn, pour reprendre la charte du client. Sinon, des captures d'écran de son profil suffisent.
- **Aucune clé API.**

## Les questions qu'on se pose

**Il va inventer un prix ?**
Non. Le devis affiche « Prix à compléter » tant que tu ne le lui as pas donné, et il te le demande juste après t'avoir ouvert les artefacts. Les seuls prix qu'il cherche lui-même sont ceux des outils (Unipile, Buffer, OpenRouter…), sur leurs pages officielles, avec la date et le lien.

**Mes infos de société vont se retrouver sur GitHub ?**
Non. Elles sont dans `entreprise.local.json`, et les données de tes clients dans `demos/`. Les deux sont ignorés par git. Le repo ne contient que des exemples fictifs.

**La démo fonctionne pour de vrai ?**
Non, et ce n'est pas le but : elle montre à quoi ressemblera son outil. Chaque bouton fait apparaître un résultat déjà préparé pour lui. En bonus, « Réécrire avec l'IA » fait écrire Claude en direct, avec le compte Claude de la personne qui regarde. La première fois, Claude demande d'autoriser la page : fais un essai avant de l'envoyer.

**J'ai eu deux appels avec le même client ?**
Colle les deux liens dans le même message : un seul dossier, une seule démo, un seul devis. Si tu colles plus tard un nouvel appel, il met à jour les mêmes liens.

**Je veux changer le prix ou le délai après coup ?**
Dis-le simplement. Il republie le devis au même lien. Attention : une fois le lien partagé, le client voit la nouvelle version tout de suite.

**Et la préparation d'appel, l'audit en présentation ?**
Toujours disponibles, sur demande : « fais-moi aussi l'audit ».

**Et si j'envoie le lien au client ?**
Les artefacts sont privés. Pour envoyer un lien, ouvre l'artefact et partage-le depuis le menu Partager.

## Ce que contient le repo

| Dossier | Rôle |
|---|---|
| `CLAUDE.md` | Le prompt : tout le workflow que Claude Code suit |
| `templates/artefact/` | La démo : petits employés animés, fiches Input · Contexte · Output, onglet Abonnement, charte du client |
| `templates/devis/` | Le devis, avec calcul de la TVA, geste commercial et délai |
| `entreprise.example.json` | Le modèle des infos de ta société. Ta vraie copie (`entreprise.local.json`) reste sur ton ordinateur |
| `scripts/fetch-fathom.mjs` | Récupère le résumé et la transcription d'un lien Fathom |
| `docs/methode-dddc.md` | La méthode DDDC : diagnostic, démo, delivery, coaching |
| `docs/cles-et-outils.md` | Les outils habituels des agents, ce qu'ils coûtent et où vérifier leurs prix |
| `docs/hebergement.md` | Où faire tourner les agents une fois livrés |
| `templates/preparation/`, `templates/audit/`, `templates/agent-vocal/` | En option, sur demande |
| `templates/dashboard-vercel/`, `automatisation-trigger/`, `claude-code-vps/` | Pour la production, après la signature |
| `demos/` | Tes fichiers de travail. **Ignoré par git** |

## Pourquoi un script pour lire Fathom ?

Une page de partage Fathom est vide tant que son JavaScript n'a pas tourné. Le script ouvre donc la page dans un vrai navigateur invisible (Playwright), attend le résumé, clique sur « Transcript » et enregistre tout dans `demos/<client>/fathom.md`. S'il échoue, Claude Code passe par un navigateur.

## Confidentialité

- Les artefacts sont privés tant que tu ne les partages pas.
- Ne commite jamais `demos/`, `entreprise.local.json` ni `.env` (déjà dans `.gitignore`).
- Si tu forkes ce repo, vérifie qu'aucune transcription, info personnelle ni clé n'y traîne.
