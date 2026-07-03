import { Application, Container, Graphics, Text, TextStyle, Ticker } from "pixi.js";
import { Circle } from "./component/circle";
import { Peg } from "./component/peg";
import PixContainer from "./component/PixContainer";

export class PlinkoGame extends PixContainer {
    ticker: Ticker;
    divider: Graphics;
    gameContainer: Container;
    balls: Circle[] = [];
    pegs: Peg[] = [];
    ballsDropped: number = 0;
    score: number = 0;
    scoreText: Text;
    instructionsText: Text;

    constructor() {
        super();
        this.gameContainer = new Container();
        this.addChild(this.gameContainer);

        // Create pegs
        this.createPegs();
        this.resize();

        // // Create UI
        // const textStyle = new TextStyle({
        //   fontFamily: "Arial",
        //   fontSize: 16,
        //   fill: 0xffffff,
        //   align: "center",
        // });

        // this.scoreText = new Text({
        //   text: `Balls Dropped: ${this.ballsDropped} | Score: ${this.score}`,
        //   style: textStyle,
        // });
        // this.scoreText.position.set(10, 10);
        // this.gameContainer.addChild(this.scoreText);

        // this.instructionsText = new Text({
        //   text: "Click to drop balls | Avoid the bottom zones",
        //   style: new TextStyle({
        //     fontFamily: "Arial",
        //     fontSize: 14,
        //     fill: 0xcccccc,
        //     align: "center",
        //   }),
        // });
        // this.instructionsText.position.set(10, 35);
        // this.gameContainer.addChild(this.instructionsText);

        // Start game loop
        this.ticker = new Ticker();
        this.ticker.add(() => this.update());
    }

    createPegs() {
        const width = window.innerWidth;
        const startY = 100;
        const spacingX = 50;
        const spacingY = 50;
        const rows = 8;

        for (let row = 0; row < rows; row++) {
            const pegsInRow = 6 + row;
            const rowStartX = (width - (pegsInRow - 1) * spacingX) / 2;

            for (let col = 0; col < pegsInRow; col++) {
                const x = rowStartX + col * spacingX;
                const y = startY + row * spacingY;
                const peg = new Peg(x, y);
                peg.graphics.label = 'peg'
                this.pegs.push(peg);
                this.gameContainer.addChild(peg.graphics);
            }
        }
        this.divider = new Graphics().rect(0, 0, this.width, 20).fill(0x1a1a2e);
        this.divider.y = this.pegs[this.pegs.length - 1].y + this.divider.height;
        this.divider.x = (this.pegs[this.pegs.length - 1].x - this.divider.width) + this.pegs[this.pegs.length - 1].radius * 0.5;
        this.gameContainer.addChild(this.divider);
    }

    // setupInput() {
    //     this.app.canvas.addEventListener("click", (e) => {
    //         const rect = this.app.canvas.getBoundingClientRect();
    //         const x = ((e.clientX - rect.left) / rect.width) * this.app.canvas.width;
    //         this.dropBall(x);
    //     });
    // }

    dropBall(x: number) {

        const randomColor = Math.floor(Math.random() * 0xFFFFFF) | 0x555555;
        const ball = new Circle(x, 50, 8, `${randomColor}`);
        this.balls.push(ball);
        this.gameContainer.addChild(ball.graphics);
        this.ballsDropped++;
        this.updateScore();
    }

    update() {
        const width = this.app.canvas.width;
        const height = this.app.canvas.height;
        const pegData = this.pegs.map((p) => ({ x: p.x, y: p.y, radius: p.radius }));

        // Update and clean up balls
        for (let i = this.balls.length - 1; i >= 0; i--) {
            const ball = this.balls[i];
            ball.update(width, height, pegData);

            // Remove balls that fell off the bottom
            if (ball.y > height + 50) {
                // Score based on where the ball landed
                this.score += Math.floor(Math.abs(width / 2 - ball.x) / 10);
                this.gameContainer.removeChild(ball.graphics);
                this.balls.splice(i, 1);
                this.updateScore();
            }
        }
    }

    updateScore() {
        this.scoreText.text = `Balls Dropped: ${this.ballsDropped} | Score: ${this.score}`;
    }
    resize(): void {
        this.scale.set(1);
        const bounds = this.getLocalBounds();
        this.pivot.set(bounds.x, bounds.y)
        if (this.width > window.innerWidth * 0.9) {
            this.width = window.innerWidth * 0.9;
            this.scale.set(this.scale.x);
        }
        this.x = (window.innerWidth - this.width) * 0.5;
        this.y = (window.innerHeight - this.height) * 0.5;
    }

}
