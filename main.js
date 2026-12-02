function setup() {
    createCanvas(400, 600);
}
 function draw (){
    background("gray");
    image(playButton, 100, 100, 180, 70); 
 }

function mousePressed() {

    if (
        mouseX > 100 &&
        mouseX < 280 &&
        mouseY > 100 &&
        mouseY < 170
    ) {
        console.log("PLAY button clicked!");
    }

}

let playButton;

function preload() {
    playButton = loadImage("assets/play-button.png");
}
