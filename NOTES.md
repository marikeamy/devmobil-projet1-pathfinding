# Notes

## Vector2D est l'objet qui sert pour la position du cercle en pixels. 
On lui passe x et y.
Il a 8 méthodes : 
- clone() : créer une copie indépendante (pour protéger l'original de toutes les méthodes qui le modifient (add, multiply, lerp, normalize...))
- add(v), multiply(n) : additionner un vecteur, multiplier par un nombre
- length(), angle() : longueur et angle
- normalize(), setAngle(a) : ramène la longueur à 1, change l'angle
- lerp(other, progress) : avance vers other d'une fraction progress (0 -> 1)
    -> lerp permet de savoir ou on se trouve en fonction du progress effectué.
    -> Si je marche de l'école à la maison : 
    const home = new Vector2D({ x: 0, y: 0 });
    const school = new Vector2D({ x: 200, y: 100 });

    home.clone().lerp(school, 0)     // → { x: 0,   y: 0 }    pas encore parti
    home.clone().lerp(school, 0.5)   // → { x: 100, y: 50 }   à mi-chemin
    home.clone().lerp(school, 1)     // → { x: 200, y: 100 }  arrivé


## Tweens : faire varier un nombre dans le temps.
Tweens est une gestionnaire qui contient une liste de tweens et les fait avancer quand on dit update.
On donne un début (from:0) et une fin (to:1) et une durée (dur:1000) et le tween calcule toutes les valeurs intermédiaires. 



## Flowmap : tableau 2D de la même taille que la grille
On range dans chaque case la case suivant à prendre pour aller vers le destination (ou false si c'est un mur, la destination ou une case innaccessible).

## AutomatonWithPathfinding
[Qu'est-ce que le BFS ?]

## countAliveNeighbors(row, col)
Parcourt le carré 3 × 3 autour de la case, avec des décalages de −1 à +1. Il saute la case elle-même et ce qui est hors de la grille (« hors grille = mur »). Pour les autres, il additionne la valeur de la case : 1 si c'est du sol, 0 si c'est un mur.

## cellToCanvas
Dans le projet, un même endroit peut être décrit de deux manières :

  ┌─────────┬──────────┬────────────────────┬───────────────────────────────────────────────────┐
  │ Système │  Unité   │      Exemple       │                   Qui l'utilise                   │
  ├─────────┼──────────┼────────────────────┼───────────────────────────────────────────────────┤
  │ Grille  │ une case │ { row: 2, col: 5 } │ le terrain, le BFS, la flowMap : toute la logique │
  ├─────────┼──────────┼────────────────────┼───────────────────────────────────────────────────┤
  │ Canvas  │ un pixel │ (110, 50)          │ le dessin (ctx.arc) et l'animation (lerp)         │
  └─────────┴──────────┴────────────────────┴───────────────────────────────────────────────────┘

La logique raisonne en cases : « le cercle est sur la case ligne 2, colonne 5, et la prochaine case est ligne 3, colonne 6 ». Mais pour dessiner le cercle, ctx.arc a besoin de pixels. Il faut donc traduire de l'un à l'autre, et c'est le rôle de cellToCanvas.

---

# À revoir plus tard (questions et exercices)

## Étape 4 : à comprendre
- [ ] Relire `getRandomWalkableCell()` (AutomatonWithPathfinding.js) : pourquoi lister d'abord toutes les cases libres au lieu de tirer au hasard jusqu'à tomber sur du sol ?
- [ ] Relire le `do...while` dans `main.js` : pourquoi `do...while` et pas `while` ? (le corps doit s'exécuter au moins une fois)

## Questions de compréhension
- [ ] `cellToCanvas` : quelle valeur (`row` ou `col`) donne x, laquelle donne y ? Pourquoi c'est un piège ?
- [ ] `Math.floor(Math.random() * 4)` : quels indices peut-on obtenir, et pourquoi jamais 4 ?
- [ ] Dans `getRandomWalkableCell`, pourquoi tester `=== 1` plutôt que juste `this.cells[row][col]` ? Est-ce que ça changerait le résultat ?
- [ ] Pourquoi `getRandomWalkableCell` est dans `AutomatonWithPathfinding` et pas dans `Automaton` ?
- [ ] MainLoop : à comprendre et expliquer (voir commentaire dans index.html).
- [ ] Qu'est-ce que le BFS ? (étape 6)

## Petites modifications à faire seule
- [ ] Dans `Automaton.draw`, ajouter l'effet grille : dessiner des carrés de `this.cellSize - 1`.
- [ ] Après l'étape 5 : remplacer `this.cells[row][col] === 1` par `this.isWalkable(row, col)` dans `getRandomWalkableCell`.
- [ ] Faire le test `console.log(terrain.cellToCanvas({ row: 2, col: 5 }))` dans la console du navigateur (attendu : 110, 50).
