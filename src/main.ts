import { Application, Graphics, Renderer } from "pixi.js";
import { PlinkoGame } from "./game";
import PixContainer from "./component/PixContainer";

class App {
  protected app: Application<Renderer> | undefined;
  protected appContainer: PixContainer | undefined;
  protected guideRect: Graphics | undefined;

  constructor() {
    this.createApp();
    window.addEventListener("resize", this.resize.bind(this));
  }

  async createApp() {
    // Create a new Pixi application
    this.app = new Application();

    // Initialize the application with custom settings
    await this.app.init({
      backgroundColor: 0x1a1a2e,
      resizeTo: window,
      antialias: true,
    });

    // Append the canvas to the page
    document.getElementById("pixi-container")!.appendChild(this.app.canvas);

    this.appContainer = new PixContainer();
    this.app.stage.addChild(this.appContainer);

    this.guideRect = new Graphics()
      .rect(0, 0, window.innerWidth, window.innerHeight)
      .fill(0x000000)
    this.appContainer.addChild(this.guideRect)

    // Initialize the Plinko game
    const plinkoScreen = new PlinkoGame();
    this.appContainer.addChild(plinkoScreen);

  }
  resize() {
    if(this.guideRect){
      this.guideRect.clear();
      this.guideRect.rect(0, 0, window.innerWidth, window.innerHeight).fill(0x000000);
    }
  }
}

new App();
