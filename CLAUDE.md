# CLAUDE.md — DevMobil, Projet 1 : recherche de chemin

## Contexte

Je suis Marike, étudiante en Ingénierie des Médias à la HEIG-VD. Ce dépôt contient mon **Projet 1** du cours **DevMobil — Temps réel** (Nicolas Chabloz), à rendre pour le **6 décembre 2026**.

- Énoncé : https://chabloz.eu/devmobil/projet1.html
- Démo du résultat attendu : https://chabloz.eu/files/pathfinding/
- Supports du cours : https://chabloz.eu/devmobil/supports.html
- Corrections et live code du prof (GitHub) :
  - https://github.com/Chabloz/IM53_DevMobilCor
  - https://github.com/Chabloz/IM53_Live_DevMobil

**Avant de coder une étape, relis l'énoncé correspondant** : ce fichier en est un résumé, l'énoncé fait foi.

## Règle n° 1 : je dois comprendre tout le code

Le projet est évalué **à l'oral**. Je dois expliquer mes classes, mes méthodes et leurs interactions, répondre à des questions, et **modifier moi-même le code en direct**. L'IA est autorisée, mais seulement si je comprends l'intégralité du code.

Donc :
- Avance par petites étapes. Une étape = un concept, un commit.
- Avant d'écrire du code, explique en deux ou trois phrases ce qu'on va faire et pourquoi.
- Explique les notions nouvelles au moment où on en a besoin (automate cellulaire, MainLoop, tweens, événements pointeur…).
- Après chaque étape, pose-moi une ou deux questions de compréhension, et propose-moi une petite modification à faire moi-même (le genre de chose que le prof demandera à l'oral).
- Pas de code « magique » ni d'abstraction que je n'ai pas demandée. Code lisible, noms explicites, en anglais pour le code, en français pour les explications.
- **Ne supprime jamais mon code de test ni mes commentaires** : commente-les plutôt.
- **Quand je dis que je veux coder moi-même**, arrête d'écrire du code : guide-moi (indices, comportement attendu) et relis ce que j'écris, jusqu'à ce que je te redonne la main.
- Si je te demande de « juste le faire », fais-le, mais résume ensuite ce qui a changé.

## Stack et conventions

- JavaScript vanilla, **modules ES** (`import`/`export`), pas de bundler ni de framework.
- Serveur local nécessaire pour les modules : extension Live Server de VS Code ou `npx serve`.
- Vitesses en **pixels par milliseconde**, Δt en millisecondes.
- Les méthodes de vecteur (`add`, `multiply`, `normalize`, `setAngle`, `lerp`…) **modifient l'objet appelant** et le retournent ; utiliser `clone()` pour garder une valeur intacte.
- Fichiers fournis par le prof : **lis-les avant de les utiliser**, n'invente pas leur API.
  - `class/Vector2D.js` : https://chabloz.eu/devmobil/Vector2D.js (comme `Vector2` du TP 1, avec `lerp` en plus)
  - `class/Tweens.js` : https://chabloz.eu/devmobil/Tweens.js
  - `lib/mainloop.min.js` : https://github.com/IceCreamYou/MainLoop.js/

## Organisation du dépôt

```
projet1-pathfinding/
├── CLAUDE.md
├── index.html, style.css
├── main.js        # assemblage : crée les objets, écoute le pointeur, lance MainLoop
├── class/         # une classe par fichier
└── lib/           # bibliothèques et utilitaires
```

Architecture prévue (proposition, à valider) : `Automaton` (terrain) → `AutomatonWithPathfinding` (BFS) ; `Circle` (dessin) → `PathFollower` (animation par tweens) ; `main.js` relie le tout.

---

## Projet 1 — Recherche de chemin

Un terrain généré par automate cellulaire ; un cercle rejoint la destination choisie au clic/toucher en suivant un chemin calculé par BFS, animé par tweens.

### Fonctionnalités

1. **Terrain** : grille adaptée au canvas, `randomize(0.55)`, règle **B678/S345678** pendant **8 générations**, puis terrain figé. `1` = sol libre, `0` = mur, couleurs bien distinctes.
2. **Position initiale** : cercle au centre d'une cellule libre (position en `Vector2D`), coordonnées `{ row, col }` mémorisées. Aucune cellule libre → régénérer. Conversions cellule ↔ canvas.
3. **BFS** : classe `AutomatonWithPathfinding extends Automaton`.
   - `getWalkableNeighbors({ row, col })` : Moore (8 directions), dans la grille et libres uniquement, **pas de tore**. Diagonale autorisée seulement si les deux cellules qui la bordent sont libres.
   - `flowMap` calculée depuis la destination avec `initFlowMap()` et `flowFieldTo(row, col)` (code fourni sur la page du projet).
4. **Destination** : `pointerdown` ; ignorer hors grille et murs ; afficher la destination ; si déjà à destination, ne rien faire ; si la cellule du cercle vaut `false` dans `flowMap`, signaler visuellement « inaccessible » et ne pas bouger.
5. **Animation** : `lerp` + tween de 0 à 1 (easing `linear`), durée d'un segment = `distance / vitesse` (une diagonale dure plus longtemps). Enchaîner les segments dans `onComplete` jusqu'à `false`. Une seule tween de déplacement à la fois ; ignorer les nouvelles destinations pendant le trajet.
6. **Boucle** : MainLoop.js, tweens mis à jour dans `setUpdate` avec `dt`, dessin (terrain, destination, cercle) dans `setDraw`. Pas de simulation par défaut de MainLoop (pas de pas lent). Pas de déplacement par vélocité du cercle : seules les tweens le font bouger.
7. **Personnalisation** (au moins une) : flèches du flot, bouton de régénération, plusieurs cercles vers la même destination, ou autre.

### Contraintes

- Classes et modules ; `Vector2D.js` et `Tweens.js` dans `class/`.
- `lerp` modifie l'objet et le retourne → `clone()` le point de départ, qui reste fixe pendant toute la tween.
- Le BFS compte chaque pas pareil, diagonales comprises : moins de pas, pas forcément la distance la plus courte. Savoir l'expliquer.
- **Tester d'abord sur une petite grille** dont on connaît les cellules libres.

### Barème (oral)

| Critère | Poids |
|---|---|
| Architecture, POO, modularité (terrain, recherche, animation, dessin, interactions) | 40 % |
| Clarté et qualité du code | 25 % |
| Objectifs réalisés | 25 % |
| Personnalisation intégrée et expliquée | 10 % |

L'architecture pèse 40 % : tout changement de découpage en classes se discute avec moi avant d'être codé.

### Préparation de l'oral

- Fais-moi passer un faux oral : questions sur chaque classe, sur le BFS, sur `lerp`/`clone`, sur la différence simulation/rendu.
- Donne-moi 5 petites modifications à faire seule, sans aide (ex. changer la vitesse, autoriser le passage en diagonale sans condition, changer la couleur des murs, changer l'easing, ajouter un deuxième cercle).
