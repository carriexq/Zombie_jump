export default class Platform{
    constructor(x, y, width, height, image){
        this.x = x; 
        this.y = y;
        this.width = width;
        this.height = height;
        this.image = image;
        

    }
    draw() {
    image(this.image, this.x, this.y-8, this.width, this.height);

    }
}

