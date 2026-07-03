import { Container } from "pixi.js";

class PixContainer extends Container {
  constructor() {
    super();
    window.addEventListener("resize", this.resize.bind(this));
  }
  resize() {}
}
export default PixContainer;
