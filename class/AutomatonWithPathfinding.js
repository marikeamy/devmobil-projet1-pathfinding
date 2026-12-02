import Automaton from './Automaton.js';

// The terrain, plus path finding: knows which cells are walkable
// and computes the flowMap towards a destination (BFS).
export default class AutomatonWithPathfinding extends Automaton {
  constructor(options) {
    super(options);     // the parent builds the grid
    this.flowMap = [];  // Step 6: for each cell, the next cell towards the destination (or false)
  }

  // True if the cell is inside the grid and is free ground (1)
  isWalkable(row, col) {
    // isInside is checked first: outside the grid, this.cells[row] does not exist
    return this.isInside(row, col) && this.cells[row][col] === 1;
  }

  // Returns an array of { row, col }: the walkable cells among the 8 neighbors (Moore).
  // No torus: a cell outside the grid is simply not walkable.
  getWalkableNeighbors({ row, col }) {
    const neighbors = [];
    // The 3 × 3 square around the cell, like countAliveNeighbors in Automaton
    for (let rowOffset = -1; rowOffset <= 1; rowOffset++) {
      for (let colOffset = -1; colOffset <= 1; colOffset++) {
        if (rowOffset === 0 && colOffset === 0) continue; // the cell itself is not its own neighbor
        const neighborRow = row + rowOffset;
        const neighborCol = col + colOffset;
        if (!this.isWalkable(neighborRow, neighborCol)) continue;

        // Diagonal = both offsets are non-zero. It is allowed only if the two cells
        // that border it are walkable, so the circle never cuts the corner of a wall.
        // Example, up-right: the cell above (neighborRow, col) and the cell on the right (row, neighborCol).
        const isDiagonal = rowOffset !== 0 && colOffset !== 0;
        if (isDiagonal && (!this.isWalkable(neighborRow, col) || !this.isWalkable(row, neighborCol))) {
          continue;
        }

        neighbors.push({ row: neighborRow, col: neighborCol });
      }
    }
    return neighbors;
  }

  // Returns the { row, col } of a random walkable cell, or false if there is none
  getRandomWalkableCell() {
    // First list every free cell: picking random cells until one is free
    // would loop forever on a grid without any free cell
    const walkableCells = [];
    //visiting every cell of the grid row by row and line by line
    for (let row = 0; row < this.rows; row++) {
      for (let col = 0; col < this.cols; col++) {
        //1 = free cell.
        if (this.cells[row][col] === 1) {
          walkableCells.push({ row, col });
        }
      }
    }
    if (walkableCells.length === 0) return false;
    // Random index between 0 and length - 1
    const randomIndex = Math.floor(Math.random() * walkableCells.length);
    return walkableCells[randomIndex];
  }

  initFlowMap() {
    // Step 6: code given on the project page
  }

  flowFieldTo(row, col) {
    // Step 6: code given on the project page (BFS from the destination)
  }
}
