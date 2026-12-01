export default class Platform{
    constructor(x, y, width, height){
        this.x = x; 
        this.y = y;
        this.width = width;
        this.height = height;
        this.isMoving = isMoving; // Set to true to enable movement

        //Motion 
        this.speed = 2;
        this.direction = 1; // 1 for down, -1 for up
        this.startY = y; // Store the initial y position
        this.endY = y + 150; // Set the end position for the platform's movement
    }

    move(){
        if (this.isMoving === true) {
            this.y = this.y + this.speed * this.direction;
            if (this.y >= this.endY || this.y <= this.startY){
                this.direction = this.direction * -1;
            }
        }
    }
    draw() {
    fill("green");
    noStroke();
    rect(this.x, this.y, this.width, this.height);
}
}

