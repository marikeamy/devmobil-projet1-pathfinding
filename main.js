// Assembly: creates the objects, listens to the pointer, runs MainLoop.
// No grid or animation logic here: main.js only connects the objects.
import Vector2D from './class/Vector2D.js';
import Tweens from './class/Tweens.js';
import AutomatonWithPathfinding from './class/AutomatonWithPathfinding.js';
import Walker from './class/Walker.js';
import Circle from './class/Circle.js';
// MainLoop is not imported: it is a global variable created by lib/mainloop.min.js (see index.html)

const CELL_SIZE = 20;       // in pixels
const WALKER_SPEED = 0.2;   // in pixels per millisecond
const INITIAL_ALIVE_PROB = 0.55; // probability that a cell starts as free ground
const GENERATIONS = 8;           // number of generations before the terrain is fixed
const WALKER_COLOR = 'yellow';
const DESTINATION_COLOR = 'hsl(140, 70%, 40%)'; // green
const UNREACHABLE_COLOR = 'red';                // destination that no path can reach

const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');

// The internal drawing size must match the displayed size, otherwise the drawing is stretched
canvas.width = canvas.clientWidth;
canvas.height = canvas.clientHeight;

// One Tweens instance for the whole project: main.js updates it, the walker creates its tweens in it
const tweens = new Tweens();

// Terrain: a grid that fits the canvas, rule B678/S345678
const terrain = new AutomatonWithPathfinding({
  rows: Math.floor(canvas.height / CELL_SIZE),
  cols: Math.floor(canvas.width / CELL_SIZE),
  cellSize: CELL_SIZE,
  aliveColor: '#815854',  // free ground
  deadColor: '#F9EBDE',  // walls
  birth: new Set([6, 7, 8]),
  survival: new Set([3, 4, 5, 6, 7, 8]),
});

// Random noise, then 8 generations turn it into caves. After that, the terrain stays fixed.
// Called at startup and by the "Nouveau terrain" button. Returns a random walkable cell.
function generateTerrain() {
  // do...while runs the body at least once, then again as long as there is no walkable cell
  let startCell;
  do {
    terrain.randomize(INITIAL_ALIVE_PROB);
    for (let i = 0; i < GENERATIONS; i++) {
      terrain.nextGeneration();
    }
    startCell = terrain.getRandomWalkableCell(); // false if the terrain is only walls
  } while (startCell === false);
  return startCell;
}

const startCell = generateTerrain();

// Legend: the dots take the same constants as the drawing, so the colors are defined only once
document.querySelector('#legend-walker').style.backgroundColor = WALKER_COLOR;
document.querySelector('#legend-destination').style.backgroundColor = DESTINATION_COLOR;
document.querySelector('#legend-unreachable').style.backgroundColor = UNREACHABLE_COLOR;

// The walker starts at the center of the start cell
const walker = new Walker({
  position: terrain.cellToCanvas(startCell),
  radius: CELL_SIZE / 3,
  color: WALKER_COLOR,
  cell: startCell,
  speed: WALKER_SPEED,
  tweens,
});

// The destination is a simple Circle, created on click (null = no destination yet)
let destination = null;

canvas.addEventListener('pointerdown', (event) => {
  // Only one trip at a time: ignore new destinations while the walker is moving
  if (walker.isMoving()) return;

  // The canvas fills the whole window from (0, 0), so clientX / clientY are canvas pixels
  const cell = terrain.canvasToCell(event.clientX, event.clientY);

  // Outside the grid or on a wall: ignore the click (isWalkable checks both)
  if (!terrain.isWalkable(cell.row, cell.col)) return;

  // Already at this destination: nothing to do
  if (walker.isOn(cell)) return;

  destination = new Circle({
    position: terrain.cellToCanvas(cell),
    radius: CELL_SIZE / 4,
    color: DESTINATION_COLOR,
  });

  // BFS from the destination: fills terrain.flowMap
  terrain.flowFieldTo(cell.row, cell.col);

  // The walker is not on a wall, and not on the destination (checked above),
  // so false on its cell means: no path from the walker to the destination
  if (terrain.flowMap[walker.cell.row][walker.cell.col] === false) {
    destination.color = UNREACHABLE_COLOR;
    return;
  }

  // Reachable: the walker follows the flowMap, segment by segment
  walker.followFlow(terrain);
});

// Personalization: the button creates a new terrain and puts the walker on a new free cell
document.querySelector('#regenerate').addEventListener('click', () => {
  // The old walker cell may become a wall: never regenerate in the middle of a trip
  if (walker.isMoving()) return;

  const newCell = generateTerrain();
  walker.cell = newCell;
  walker.position = terrain.cellToCanvas(newCell);
  destination = null; // the old destination may be a wall in the new terrain
});

// Simulation tick: advances the tweens by dt milliseconds
MainLoop.setUpdate((dt) => {
  tweens.update(dt);
});

// Render tick: draws everything, from back to front
MainLoop.setDraw(() => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  terrain.draw(ctx);
  destination?.draw(ctx);
  walker.draw(ctx);
});

MainLoop.start();
