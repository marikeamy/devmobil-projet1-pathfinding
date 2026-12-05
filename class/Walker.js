import Circle from './Circle.js';

// A circle that knows its cell { row, col } and moves cell by cell,
// following a flowMap. Only tweens move it.
export default class Walker extends Circle {
  constructor({ position, radius, color, cell, speed, tweens }) {
    super({ position, radius, color });  // the parent handles drawing
    this.cell = cell;       // { row, col } of the cell the walker is on
    this.speed = speed;     // in pixels per millisecond
    this.tweens = tweens;   // the Tweens instance shared with main.js
    this.terrain = null;    // set by followFlow: gives the flowMap and the cell → canvas conversion
    this.moveTween = null;  // the movement tween in progress, or null when the walker is still
  }

  // Starts the trip. The terrain must already contain the flowMap towards the destination.
  followFlow(terrain) {
    this.terrain = terrain;
    this.moveToNextCell();
  }

  // Moves one segment: from the current cell to the next one given by the flowMap.
  // At the end of the segment, onComplete calls this method again → the segments are chained.
  moveToNextCell() {
    const next = this.terrain.flowMap[this.cell.row][this.cell.col];

    // false = we are on the destination (or no path): the trip is over
    if (next === false) {
      this.moveTween = null;
      return;
    }

    // start is cloned: it must stay fixed during the whole tween,
    // while this.position changes at every frame
    const start = this.position.clone();
    const target = this.terrain.cellToCanvas(next);

    // Duration = distance / speed (ms = px / (px/ms)), so a diagonal lasts longer (× √2)
    const distance = Math.hypot(target.x - start.x, target.y - start.y);

    this.moveTween = this.tweens.create({
      from: 0,
      to: 1,
      dur: distance / this.speed,
      ease: 'linear',
      // progress goes from 0 to 1. lerp modifies the vector it is called on,
      // so we call it on a copy of start, never on start itself
      animate: (progress) => {
        this.position = start.clone().lerp(target, progress);
      },
      // Arrow functions: "this" stays the walker
      onComplete: () => {
        this.cell = next;       // the walker is now on the next cell
        this.moveToNextCell();  // next segment (or stop if next is the destination)
      },
    });
  }

  // True while a movement tween is running
  isMoving() {
    return this.moveTween !== null;
  }

  // True if the walker is on this cell.
  // Two different objects are never === even with the same values, so we compare row and col.
  isOn({ row, col }) {
    return this.cell.row === row && this.cell.col === col;
  }
}
