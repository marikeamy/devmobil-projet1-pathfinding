import Automaton from './Automaton.js';

// The terrain, plus path finding: knows which cells are walkable
// and computes the flowMap towards a destination (BFS).
export default class AutomatonWithPathfinding extends Automaton {
  constructor(options) {
    super(options);     // the parent builds the grid
    this.flowMap = [];  // Step 6: for each cell, the next cell towards the destination (or false)
  }

  isWalkable(row, col) {
    // Step 5: true if the cell is inside the grid and is free ground (1)
  }

  getWalkableNeighbors({ row, col }) {
    // Step 5: the walkable cells among the 8 neighbors, no torus.
    // A diagonal is allowed only if the two cells that border it are walkable.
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
