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

