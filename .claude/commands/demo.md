---
description: Transforme un ou plusieurs liens Fathom en démo + devis prêts à envoyer (artefacts Claude)
argument-hint: <lien(s) fathom.video/share/...>
---

Lien(s) Fathom : $ARGUMENTS

Applique le workflow complet décrit dans `CLAUDE.md` (étapes 0 à 9).

- Si plusieurs liens concernent le même client, ou si ce client a déjà un dossier dans `demos/`, fusionne : un seul dossier, une seule démo, un seul devis, aux mêmes liens.
- Pose **toutes tes questions en une fois à l'étape 3** (prix HT ou TTC, geste commercial, délai, paiement, points flous, adresse du client, son LinkedIn ou son site, et les infos de la société si `entreprise.local.json` n'existe pas), **avant** de générer la démo ou le devis. Ensuite, enchaîne sans t'arrêter.
- Ne mets aucune information personnelle (la tienne, celle de l'utilisateur ou de ses clients) ailleurs que dans `demos/` et `entreprise.local.json`.
