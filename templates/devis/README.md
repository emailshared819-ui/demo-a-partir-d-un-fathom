# Template · Le devis

Une page artefact, envoyée au client avec la démo. Elle se remplit avec le bloc `DEVIS`, en bas de la page.

## D'où viennent les infos
- **L'émetteur** (toi) : `entreprise.local.json`, à la racine du repo. Claude Code le crée la première fois en te posant les questions. Ce fichier est dans `.gitignore` : il ne part jamais sur GitHub.
- **Le prix, la TVA, le délai, le paiement, le geste commercial** : tes réponses aux questions posées juste après la première publication. Avant, `prix.montant`, `prix.base` et `prix.tva` valent `null` : tous les montants s'affichent « à compléter ». Claude Code n'invente jamais un prix.
- **Les lignes de la prestation** : les agents de la démo, plus le tableau de bord, l'onboarding, le coaching et la maintenance.
- **Le client** : son nom et son entreprise viennent de l'appel. Son adresse, seulement si tu la donnes.

## Ce que la page calcule toute seule
- HT, TVA et TTC selon `prix.base` (`"HT"` ou `"TTC"`) et `prix.tva` :
  - `fr20` : TVA française à 20 % ;
  - `franchise` : « TVA non applicable, article 293 B du CGI » (micro-entreprise) ;
  - `hors_ue` : société établie hors de l'UE, TVA non facturée, autoliquidation par le client assujetti ;
  - `aucune` : pas de ligne de TVA.
  Fais valider la mention par ton comptable si tu as un doute.
- Le prix habituel barré et le geste commercial, si `prix.prixHabituel` est rempli.
- Le montant de chaque versement (`paiement[].part`).
- Un champ vide (adresse, numéro de société…) s'affiche surligné « à compléter » : rien n'est inventé.

## Le délai
Il apparaît trois fois : en haut à droite, dans un encadré doré avant le détail, et dans le déroulé. Par défaut : 2 semaines maximum après réception de l'acompte. Aucune date de rendez-vous tirée de l'appel n'est reprise sans ton accord.

## Publier
Avec l'outil **Artifact**, sans capacité. Pour le modifier ensuite, republie le même fichier (même lien). Attention : une fois partagé, le client voit chaque nouvelle version tout de suite.
