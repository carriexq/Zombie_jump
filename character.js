export default class Character {
    constructor(x, y, width, height, currentPlatform = null, image, ) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.currentPlatform = currentPlatform;
        this.image = image;
   

        this.velocityY = 0;
        this.gravity = 0.7;
        this.isGrounded = true;
        this.breakingPlatform = false;
    }

    jump() {
        if (this.isGrounded || this.breakingPlatform) {
            this.velocityY = -14;
            this.isGrounded = false;
            this.breakingPlatform = false;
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
        this.x + this.width / 4 >= platform.x &&
        this.x - this.width / 4 <= platform.x + platform.width
        ) {
            return true;
        }
        return false;
    }

   draw() {

    image(
        this.image,
        this.x - this.width / 2,
        this.y - this.height / 2 + 10,
        this.width,
        this.height
    );
}
}