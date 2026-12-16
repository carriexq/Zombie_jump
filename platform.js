export default class Platform {
    constructor(
        x, 
        y, 
        width, 
        height, 
        isMovingY = false, 
        isMovingX = false, 
        image,
        isBreakingPlatform = false
    ) {

        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.isMovingY = isMovingY; // Set to true to enable movementY
        this.isMovingX = isMovingX; // Set to true to enable movementX
        this.image = image; // Store the image for the platform

        
        // Motion
        this.speed = 2;
        this.direction = 1; // 1 for down/right, -1 for up/left
        this.startY = y; // Store the initial y position
        this.endY = y + 150; // Set the end position for the platform's movement
        this.startX = x;
        this.endX = x + 150; // Set the end position for the platform's movement

         // Breaking platform
        this.isBreakingPlatform = isBreakingPlatform;
        this.isBreaking = false;
        this.isBroken = false;
        this.breakTimer = 30;

    }

    moveX() {
        if (this.isMovingX === true) {
            this.x = this.x + this.speed * this.direction;
            if (this.x >= this.endX || this.x <= this.startX) {
                this.direction = this.direction * -1;
            }
        }
    }

    moveY() {
        if (this.isMovingY === true) {
            this.y = this.y + this.speed * this.direction;
            if (this.y >= this.endY || this.y <= this.startY) {
                this.direction = this.direction * -1;
            }
        }
    }

     breakPlatform() {
        if (this.isBreakingPlatform && !this.isBreaking && !this.isBroken) {
            this.isBreaking = true;
        }
    }

    update() {
        if (this.isBreaking) {
            this.breakTimer--;

            if (this.breakTimer <= 0) {
                this.isBroken = true;
            }
        }
    }

    draw() {
        if (!this.isBroken) {
            image(this.image, this.x, this.y, this.width, this.height);
        }
    }
}

