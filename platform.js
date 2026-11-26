export default class Platform{
    constructor(x, y, width, height){
        this.x = x; 
        this.y = y;
        this.width = width;
        this.height = height;
    }
    draw() {
    fill("green");
    noStroke();
    rect(this.x, this.y, this.width, this.height);
}
}

