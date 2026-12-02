import Vector2D from './Vector2D.js';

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

  // One square per cell.
  draw(ctx) {
    for (let row = 0; row < this.rows; row++) {
      for (let col = 0; col < this.cols; col++) {
        ctx.fillStyle = this.cells[row][col] === 1 ? this.aliveColor : this.deadColor;
        //first argument of fillRect is the left edge of a cell. Second is the top edge of a cell.
        ctx.fillRect(col * this.cellSize, row * this.cellSize, this.cellSize, this.cellSize);
      }
    }
  }

  // Counts the alive cells among the 8 neighbors (Moore neighborhood).
  // Outside the grid counts as a wall (dead): no torus.
  countAliveNeighbors(row, col) {
    let count = 0;
    // The 3 × 3 square around the cell: offsets -1, 0, +1 on each axis
    for (let rowOffset = -1; rowOffset <= 1; rowOffset++) {
      for (let colOffset = -1; colOffset <= 1; colOffset++) {
        if (rowOffset === 0 && colOffset === 0) continue; // the cell itself is not its own neighbor 
        //continue jumps to the next iteration of the loop.
        const neighborRow = row + rowOffset;
        const neighborCol = col + colOffset;
        if (!this.isInside(neighborRow, neighborCol)) continue; // outside = wall: nothing to count
        count += this.cells[neighborRow][neighborCol]; // adds 1 if alive, 0 if dead
      }
    }
    return count;
  }

  // Computes one generation with the birth/survival rules.
  // First note the cells to change, then change them: changing a cell during the loop
  // would change the neighbor count of the cells checked after it.
  nextGeneration() {
    const cellsToToggle = [];
    for (let row = 0; row < this.rows; row++) {
      for (let col = 0; col < this.cols; col++) {
        const aliveNeighbors = this.countAliveNeighbors(row, col);
        const isAlive = this.cells[row][col] === 1;
        if (isAlive && !this.survival.has(aliveNeighbors)) {
          cellsToToggle.push({ row, col }); // dies
        } else if (!isAlive && this.birth.has(aliveNeighbors)) {
          cellsToToggle.push({ row, col }); // is born
        }
      }
    }
    for (const { row, col } of cellsToToggle) {
      this.cells[row][col] = 1 - this.cells[row][col]; // 1 becomes 0, 0 becomes 1
    }
  }

  //Return the Vector2D at the center of the cell, in pixels
  cellToCanvas({ row, col }) {
    //To point to the middle of the cell, we use the size and divide it by 2.
    const x = col * this.cellSize + this.cellSize / 2;
    const y = row * this.cellSize + this.cellSize / 2;
    return new Vector2D({ x, y });
  }

  // Returns the { row, col } of the cell under the point (x, y) in pixels.
  // The result can be outside the grid: the caller checks it (isInside / isWalkable).
  canvasToCell(x, y) {
    // Math.floor rounds down: with cellSize 20, every pixel from 40 to 59 gives column 2
    const col = Math.floor(x / this.cellSize);
    const row = Math.floor(y / this.cellSize);
    return { row, col };
  }

  // True if (row, col) is inside the grid
  isInside(row, col) {
    return row >= 0 && row < this.rows && col >= 0 && col < this.cols;
  }
}
