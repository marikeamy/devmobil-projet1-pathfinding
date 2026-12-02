import Circle from './Circle.js';

// A circle that knows its cell { row, col } and moves cell by cell,
// following a flowMap. Only tweens move it.
export default class Walker extends Circle {
  constructor({ position, radius, color, cell, speed, tweens }) {
    super({ position, radius, color });  // the parent handles drawing
    this.cell = cell;       // { row, col } of the cell the walker is on
    this.speed = speed;     // in pixels per millisecond
    this.tweens = tweens;   // the Tweens instance shared with main.js
  }

  followFlow(flowMap) {
    // Step 8: remember the flowMap and start moving
  }

  moveToNextCell() {
    // Step 8: read the next cell in the flowMap, create a tween (lerp) towards it,
    // and call moveToNextCell() again in onComplete, until the flowMap gives false
  }

  isMoving() {
    // Step 8: true while a movement tween is running
  }

  // True if the walker is on this cell.
  // Two different objects are never === even with the same values, so we compare row and col.
  isOn({ row, col }) {
    return this.cell.row === row && this.cell.col === col;
  }
}
