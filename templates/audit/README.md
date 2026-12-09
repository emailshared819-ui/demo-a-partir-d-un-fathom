# Template · Audit en présentation (type d'artefact Slides)

La présentation montrée au client au début de l'appel 2 : où il en est, pourquoi ça bloque, ce qui marche chez les autres, ce que ça coûte, son agent, ce que ça peut rapporter, la suite.

## Utiliser
1. Outil **Artifact**, `action: "quickstart"`, `intent: "slides"`. Lis les instructions du type : si elles diffèrent de ce modèle, ce sont elles qui comptent.
2. Écris les fichiers de `project/` dans `demos/<id>/audit/project/`, avec l'outil d'écriture comme le demande le type Slides (pas de script). Mets la date du jour dans `createdOnFiles.at` de `deck.json`.
3. Remplace tout ce qui est entre crochets. Les `<aside>` sont les notes pour l'utilisateur (ce qu'il dit à l'oral), le client ne les voit pas.
4. Mets `title` dans `deck.json`, et les couleurs du client dans `deck.css` si tu les connais.
5. Publie comme le type Slides l'indique, avec `root` sur `demos/<id>/audit/`.

## Règles
- Tutoie ou vouvoie le client **comme dans l'appel**. Les textes de ce modèle tutoient : passe au « vous » si besoin.
- Uniquement des chiffres dits pendant l'appel ou trouvés sur une source citée. Sinon, une case vide à remplir avec lui.
- Pas de prix à l'écran.
- Supprime une diapositive qui n'a rien à dire plutôt que de la laisser vide.
- Pour un chiffre long (« 600 à 1 000 € »), utilise `class="num mid"` : la taille normale déborde d'une carte.
- Chaque diapositive doit tenir dans la hauteur : 3 cartes ou 4 lignes maximum, des phrases courtes.
