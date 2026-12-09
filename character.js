export default class Character {
    constructor(x, y, width, height, currentPlatform = null) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.currentPlatform = currentPlatform;

        this.velocityY = 0;
        this.gravity = 0.5;
        this.isGrounded = true;
    }

    jump() {
        if (this.isGrounded) {
            this.velocityY = -12;
            this.isGrounded = false;
            this.currentPlatform = null;
        }
    }

    fall() {
        if (this.isGrounded === false) {
            this.previousY = this.y;
            this.velocityY = this.velocityY + this.gravity;
            this.y = this.y + this.velocityY;
        }
    }

    moveX(direction) {
        this.x = this.x + direction;
    }

    isColliding(platform) {
        if (
        this.previousY + this.height / 2 <= platform.y &&
        this.y + this.height / 2 >= platform.y &&
        this.x + this.width / 2 >= platform.x &&
        this.x - this.width / 2 <= platform.x + platform.width
        ) {
            return true;
        }
        return false;
    }

    draw() {
        // Ears
        fill("green");
        noStroke();
        triangle(
            this.x - 25, this.y - 5,
            this.x - 30, this.y - 50,
            this.x - 5, this.y - 25
        );
        triangle(
            this.x + 25, this.y - 5,
            this.x + 30, this.y - 50,
            this.x + 5, this.y - 25
        );

        // Inner ears
        fill("hotpink");
        noStroke();
        triangle(
            this.x - 20, this.y - 5,
            this.x - 27.5, this.y - 45,
            this.x - 10, this.y - 25
        );
        triangle(
            this.x + 20, this.y - 5,
            this.x + 27.5, this.y - 45,
            this.x + 10, this.y - 25
        );

        // Head
        fill("green");
        ellipse(this.x, this.y, 60, 60);

        // Eyes
        fill("black");
        noStroke();
        ellipse(this.x - 10, this.y - 4, 6, 9);
        ellipse(this.x + 10, this.y - 4, 6, 9);

        // Eye highlights
        fill("white");
        noStroke();
        ellipse(this.x - 11, this.y - 6, 2, 2);
        ellipse(this.x + 9, this.y - 6, 2, 2);
        // Nose
fill("pink");
noStroke();
triangle(
    this.x - 4, this.y + 5,
    this.x + 4, this.y + 5,
    this.x, this.y + 10
);

        // Whiskers
        stroke("black");
        strokeWeight(1.5);

        line(this.x - 15, this.y + 5, this.x - 35, this.y);
        line(this.x - 15, this.y + 10, this.x - 35, this.y + 15);

        line(this.x + 15, this.y + 5, this.x + 35, this.y);
        line(this.x + 15, this.y + 10, this.x + 35, this.y + 15);

        // Mouth
        fill("hotpink");
        stroke(50);
        ellipse(this.x, this.y + 18.5, 5, 4.5);
    }
}