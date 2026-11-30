// The terrain: a grid of cells, 1 = alive (free ground), 0 = dead (wall).
// It evolves with birth/survival rules (cellular automaton), then stays fixed.
export default class Automaton {
  constructor({ rows, cols, cellSize = 20, aliveColor = 'white', deadColor = 'black', birth, survival }) {
    this.rows = rows;           // number of rows in the grid
    this.cols = cols;           // number of columns in the grid
    this.cellSize = cellSize;   // size of one cell, in pixels
    this.aliveColor = aliveColor;
    this.deadColor = deadColor;
    this.birth = birth;         // Set: numbers of alive neighbors that make a dead cell come alive
    this.survival = survival;   // Set: numbers of alive neighbors that keep an alive cell alive
    this.cells = [];            // Step 1: 2D array (rows × cols) filled with 0
  }

  randomize(prob) {
    // Step 1: each cell becomes alive (1) with probability prob
  }

  draw(ctx) {
    // Step 1: one square per cell, with a 1 px gap for the grid effect
  }

  countAliveNeighbors(row, col) {
    // Step 2: count the alive cells among the 8 neighbors (Moore neighborhood)
  }

  nextGeneration() {
    // Step 2: apply the birth/survival rules to every cell, without changing the grid during the loop
  }

  cellToCanvas({ row, col }) {
    // Step 4: return the Vector2D at the center of the cell, in pixels
  }

  canvasToCell(x, y) {
    // Step 7: return the { row, col } of the cell under the point (x, y) in pixels
  }

  isInside(row, col) {
    // Step 7: true if (row, col) is inside the grid
  }
}
