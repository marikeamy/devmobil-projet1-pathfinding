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
    this.cells = this.createEmptyGrid(); // 2D array: this.cells[row][col] is 0 or 1
  }

  // Returns a new grid (rows × cols) where every cell is dead (0)
  createEmptyGrid() {
    const grid = [];
    for (let row = 0; row < this.rows; row++) {
      grid[row] = [];
      for (let col = 0; col < this.cols; col++) {
        grid[row][col] = 0;
      }
    }
    return grid;
  }

  // Each cell becomes alive (1) with probability prob (between 0 and 1), else dead (0)
  randomize(prob) {
    for (let row = 0; row < this.rows; row++) {
      for (let col = 0; col < this.cols; col++) {
        // Math.random() is between 0 and 1: it is below prob in prob × 100 % of the cases
        this.cells[row][col] = Math.random() < prob ? 1 : 0;
      }
    }
  }

  // One square per cell. The square is 1 px smaller than the cell: the gap draws the grid
  draw(ctx) {
    for (let row = 0; row < this.rows; row++) {
      for (let col = 0; col < this.cols; col++) {
        ctx.fillStyle = this.cells[row][col] === 1 ? this.aliveColor : this.deadColor;
        ctx.fillRect(col * this.cellSize, row * this.cellSize, this.cellSize - 1, this.cellSize - 1);
      }
    }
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
