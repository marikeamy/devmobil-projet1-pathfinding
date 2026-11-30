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

  getRandomWalkableCell() {
    // Step 4: return the { row, col } of a random walkable cell (or false if there is none)
  }

  initFlowMap() {
    // Step 6: code given on the project page
  }

  flowFieldTo(row, col) {
    // Step 6: code given on the project page (BFS from the destination)
  }
}
