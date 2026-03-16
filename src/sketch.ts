import p5 from "p5";
import { PLAYER_1, SYSTEM } from "@rcade/plugin-input-classic";

// Rcade game dimensions
const WIDTH = 336;
const HEIGHT = 262;

const sketch = (p: p5) => {
    let x: number;
    let y: number;
    const speed = 4;
    const rabbitSize = 20;
    let gameStarted = false;

    p.setup = () => {
        p.createCanvas(WIDTH, HEIGHT);
        x = WIDTH / 2;
        y = HEIGHT / 2;
    };

    p.draw = () => {
        p.background(26, 26, 46);

        if (!gameStarted) {
            // Show start screen
            p.fill(255);
            p.textSize(18);
            p.textAlign(p.CENTER, p.CENTER);
            p.text("Press 1P START", WIDTH / 2, HEIGHT / 2);
            p.textSize(12);
            p.text("Use D-PAD to move", WIDTH / 2, HEIGHT / 2 + 30);

            if (SYSTEM.ONE_PLAYER) {
                gameStarted = true;
            }
            return;
        }

        // Handle input from arcade controls
        if (PLAYER_1.DPAD.up) {
            y -= speed;
        }
        if (PLAYER_1.DPAD.down) {
            y += speed;
        }
        if (PLAYER_1.DPAD.left) {
            x -= speed;
        }
        if (PLAYER_1.DPAD.right) {
            x += speed;
        }

        // Keep rabbit in bounds
        x = p.constrain(x, rabbitSize / 2, WIDTH - rabbitSize / 2);
        y = p.constrain(y, rabbitSize / 2, HEIGHT - rabbitSize / 2);

        // Pick rabbit color
        let rabbitColor: [number, number, number];
        if (PLAYER_1.A) {
            rabbitColor = [255, 100, 100];
        } else if (PLAYER_1.B) {
            rabbitColor = [100, 255, 100];
        } else {
            rabbitColor = [220, 220, 230];
        }

        // Draw rabbit
        p.noStroke();
        p.push();
        p.translate(x, y);

        // Ears
        p.fill(...rabbitColor);
        p.ellipse(-5, -14, 6, 16);
        p.ellipse(5, -14, 6, 16);
        // Inner ears
        p.fill(255, 180, 180);
        p.ellipse(-5, -13, 3, 10);
        p.ellipse(5, -13, 3, 10);

        // Body
        p.fill(...rabbitColor);
        p.ellipse(0, 0, rabbitSize, rabbitSize);

        // Eyes
        p.fill(30);
        p.ellipse(-4, -2, 3, 3);
        p.ellipse(4, -2, 3, 3);

        // Nose
        p.fill(255, 150, 150);
        p.ellipse(0, 2, 3, 2);

        p.pop();
    };
};

new p5(sketch, document.getElementById("sketch")!);
