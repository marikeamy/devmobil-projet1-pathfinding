// Taken from TP 1. In the project, only tweens move the circle (see Walker),
// so velocity and update(dt) are commented out.
export default class Circle {
  constructor({ position, radius, color /*, velocity */ }) {
    this.position = position; // Vector2D, in pixels
    this.radius = radius;     // in pixels
    this.color = color;       // any CSS color string
    // this.velocity = velocity; // Vector2, in pixels per millisecond
  }

  draw(ctx) {
    ctx.beginPath();
    ctx.arc(this.position.x, this.position.y, this.radius, 0, 2 * Math.PI);
    ctx.fillStyle = this.color;
    ctx.fill();
  }

  // update(dt) {
  //   // le déplacement vaut vélocité x temps. On utilise clone() ici (et pas multiply()) pour ne pas
  //   // modifier le vecteur sur lequel on appelle le déplacement. On évite ainsi que le cercle accélère à l'infini.
  //   const displacement = this.velocity.clone().multiply(dt);
  //   this.position.add(displacement);
  // }
}
