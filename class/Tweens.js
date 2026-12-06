// Provided by the teacher (https://chabloz.eu/devmobil/Tweens.js), comments added.
// Tweens: a manager of animations over time. A tween makes a number go from `from`
// to `to` in `dur` milliseconds, and calls `animate(value)` at each update with the
// current value. An easing function decides how fast the value changes along the way.
// update(dt) must be called at each tick (in main.js: MainLoop's setUpdate).

// --- Easing functions ---
// An easing receives t (fraction of time elapsed, from 0 to 1) and returns
// the progress (usually from 0 to 1, but 'back' and 'elastic' go a bit beyond).
// 'linear' (t => t) means: half the time elapsed = half the way done.

// Builds the "Out" version of an easing: the curve played backwards
// (fast at the start, slow at the end, instead of slow then fast).
const makeEaseOut = (timing) => (t) => 1 - timing(1 - t);

// Builds the "InOut" version of an easing: the normal version on the first half
// of the time, the "Out" version on the second half (slow, fast, then slow again).
const makeEaseInOut = (timing) => (t) => {
  if (t < 0.5) return timing(2 * t) / 2;
  return (2 - timing(2 * (1 - t))) / 2;
};

// All the easings, by name: 'linear', 'quad', 'cubic'... → function (t) => progress
const easingFct = new Map();

easingFct.set('linear', (t) => t);
easingFct.set('quad', (t) => t ** 2);
easingFct.set('cubic', (t) => t ** 3);
easingFct.set('circ', (t) => 1 - Math.sin(Math.acos(t)));
easingFct.set('back', (t) => t ** 2 * (2.5 * t - 1.5));
easingFct.set('bounce', (t) => {
  for (let a = 0, b = 1; ; a += b, b /= 2) {
    if (t >= (7 - 4 * a) / 11) {
      return -(((11 - 6 * a - 11 * t) / 4) ** 2) + b ** 2;
    }
  }
});
easingFct.set('elastic', (t) => {
  if (t === 0 || t === 1) return t;
  return 2 ** (10 * (t - 1)) * Math.cos(10 * Math.PI * t);
});

// For each basic easing, also add its "Out" and "InOut" versions
// (e.g. 'quad' gives 'quadOut' and 'quadInOut').
for (const name of ['quad', 'cubic', 'circ', 'back', 'bounce', 'elastic']) {
  const timing = easingFct.get(name);
  easingFct.set(`${name}Out`, makeEaseOut(timing));
  easingFct.set(`${name}InOut`, makeEaseInOut(timing));
}

// The list of all easing names (useful to show them in a menu, for example)
export const easings = [...easingFct.keys()];

export default class Tweens {
  constructor() {
    this.tweens = new Set(); // the tweens in progress (a Set: no duplicates, easy to delete)
  }

  // Creates a tween, adds it to the running ones and returns it
  // (keep it to test isRunning() or to delete() it later).
  // - dur: duration in milliseconds
  // - from, to: start and end values
  // - loop: restart from the beginning when finished, forever
  // - yoyo: when finished, go back from `to` to `from` (once, or forever with loop)
  // - ease: name of the easing function (see easingFct above)
  // - animate(value): called at each update with the current value
  // - onComplete(): called once at the end (never called if loop is true)
  create({
    dur = 1000,
    from = 0,
    to = 1,
    loop = false,
    yoyo = false,
    ease = 'linear',
    animate,
    onComplete,
  } = {}) {
    const tween = {
      time: 0, dur, // time: milliseconds elapsed since the start of the tween
      // ease: we store the easing function itself, found by its name in easingFct
      ease: easingFct.get(ease), from, to, loop, yoyo, animate, onComplete,
    };
    this.tweens.add(tween);
    return tween;
  }

  // True if the tween is still in progress (not finished and not deleted)
  isRunning(tween) {
    return this.tweens.has(tween);
  }

  // Stops a tween right away (onComplete is not called)
  delete(tween) {
    this.tweens.delete(tween);
  }

  // Stops all the tweens
  deleteAll() {
    this.tweens.clear();
  }

  // Advances all the tweens by dt milliseconds. Called at each tick.
  update(dt) {
    // [...this.tweens] is a copy: animate() or onComplete() may create or delete tweens
    // during the loop (Walker creates the next segment in onComplete). With a copy,
    // a tween created now only starts at the next update.
    for (const tween of [...this.tweens]) {
      // The tween may have been deleted by another tween earlier in this loop: skip it
      if (!this.tweens.has(tween)) continue;
      tween.time += dt;

      // t = fraction of time elapsed, from 0 to 1 (Math.min: never more than 1)
      const t = Math.min(tween.time / tween.dur, 1);
      // progress = t transformed by the easing
      const progress = tween.ease(t);
      // value = from + (distance between from and to) × progress
      // e.g. from 0 to 100, progress 0.5 → 50
      const value = tween.from + (tween.to - tween.from) * progress;

      tween.animate(value); // the tween's user decides what to do with the value

      if (t !== 1) continue; // not finished yet: go to the next tween

      // The tween is finished
      if (tween.loop || tween.yoyo) {
        // yoyo: swap from and to, so the next round goes back the other way
        if (tween.yoyo) [tween.from, tween.to] = [tween.to, tween.from];
        // yoyo without loop: only one way back, so turn yoyo off after this swap
        if (tween.yoyo && !tween.loop) tween.yoyo = false;
        // Restart the time, keeping the extra milliseconds beyond dur
        tween.time -= tween.dur;
      } else {
        // Really finished: remove it first, then call onComplete
        // (so onComplete can create a new tween, e.g. the next segment of the path)
        this.tweens.delete(tween);
        tween.onComplete?.();
      }
    }
  }
}
