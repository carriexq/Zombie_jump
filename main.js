import Platform from "./platform";
import Character from "./character";
let platforms = [];
let character;
let backgroundImage;
let platformImage1;
let platformImage2;
let platformImage3;

function preload() {
    backgroundImage = loadImage("image/pixel background.png");
    platformImage1 = loadImage("image/platform2.png");
    platformImage2 = loadImage("image/platform.png");
    platformImage3 = loadImage("image/platform3.png");
}

function setup() {
    createCanvas(400, 2700);
    character = new Character(155, 3, 60, 60);
    
    platforms.push(new Platform(100, 400, 90, 40, platformImage1));
    platforms.push(new Platform(200, 300, 90, 32, platformImage2));
    platforms.push(new Platform(50, 200, 90, 55, platformImage3));
    platforms.push(new Platform(150, 2600, 90, 40, platformImage2));
}



















 function draw (){
    background(backgroundImage);

    character.fall();

    if (keyIsDown(LEFT_ARROW)){
        character.moveX(-5);
    }

    if (keyIsDown(RIGHT_ARROW)) {
        character.moveX(5);
    }
  
    for (let platform of platforms){
        platform.draw();

         if (character.isColliding(platform)) {
            character.y = platform.y - character.height / 2;
            character.velocityY = 0;
            character.isGrounded = true;
        }
    }         
        character.draw();
        
 }
 function keyPressed (){
    if(key === 'ArrowUp'){
        character.jump();
    }
 }