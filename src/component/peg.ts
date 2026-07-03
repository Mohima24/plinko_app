import { Graphics } from "pixi.js";

export class Peg {
  graphics: Graphics;
  x: number;
  y: number;
  radius: number = 6;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;

    this.graphics = new Graphics();
    this.graphics.circle(0, 0, this.radius);
    this.graphics.fill({ color: 0x4ecdc4 });
    this.graphics.position.set(x, y);
  }
}
