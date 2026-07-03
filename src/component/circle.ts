import { Graphics, Application } from "pixi.js";

export class Circle {
  graphics: Graphics;
  x: number;
  y: number;
  vx: number = 0;
  vy: number = 0;
  radius: number;
  gravity: number = 0.5;
  friction: number = 0.99;
  bounce: number = 0.7;

  constructor(x: number, y: number, radius: number = 8, randomColor: string) {
    this.x = x;
    this.y = y;
    this.radius = radius;

    this.graphics = new Graphics();
    this.graphics.circle(0, 0, radius);
    this.graphics.fill({ color: 0xff6b9d });
    this.graphics.position.set(x, y);
  }

  update(width: number, height: number, pegs: Array<{ x: number; y: number; radius: number }>) {
    // Apply gravity
    this.vy += this.gravity;

    // Apply friction
    this.vx *= this.friction;
    this.vy *= this.friction;

    // Update position
    this.x += this.vx;
    this.y += this.vy;

    // Wall collisions
    if (this.x - this.radius < 0) {
      this.x = this.radius;
      this.vx = Math.abs(this.vx) * this.bounce;
    }
    if (this.x + this.radius > width) {
      this.x = width - this.radius;
      this.vx = -Math.abs(this.vx) * this.bounce;
    }

    // Floor collision
    if (this.y + this.radius > height) {
      this.y = height - this.radius;
      this.vy = -Math.abs(this.vy) * this.bounce;
    }

    // Peg collisions
    for (let peg of pegs) {
      const dx = this.x - peg.x;
      const dy = this.y - peg.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const minDist = this.radius + peg.radius;

      if (distance < minDist) {
        const angle = Math.atan2(dy, dx);
        this.x = peg.x + Math.cos(angle) * minDist;
        this.y = peg.y + Math.sin(angle) * minDist;

        const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
        this.vx = Math.cos(angle) * speed * this.bounce;
        this.vy = Math.sin(angle) * speed * this.bounce;
      }
    }

    this.graphics.position.set(this.x, this.y);
  }
}
