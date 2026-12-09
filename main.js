import Platform from "./platform";
import Character from "./character";
let platforms = [];
let character;
let backgroundImage;
let platformImage;


function preload() {
    backgroundImage = loadImage("image/pixel background.png");
    platformImage = loadImage("image/platform.png");
}

function setup() { 

    createCanvas(400, 2700);  
    
    character = new Character(300, 2020, 50, 50);


    platforms.push(new Platform(40, 1350, 120, 15, false, true, platformImage));
    platforms.push(new Platform(200, 1480, 120, 15, false, false, platformImage));
    platforms.push(new Platform(50, 1850, 120, 15, true, false, platformImage));
    platforms.push(new Platform(20, 1580, 120, 15, false, false, platformImage));
    platforms.push(new Platform(100, 1700, 120, 15, false, true, platformImage));
    platforms.push(new Platform(250, 1820, 120, 15, false, false, platformImage));
    platforms.push(new Platform(250, 2050, 120, 15, false, false, platformImage));

}

function draw (){
    background(backgroundImage);

    character.fall();
    character.isGrounded = false;


    

    if (keyIsDown(LEFT_ARROW)){
        character.moveX(-5);
    }

    if (keyIsDown(RIGHT_ARROW)) {
        character.moveX(5);
    }
  
for (let platform of platforms) {
    let previousX = platform.x;
    let previousY = platform.y;

    platform.moveY();
    platform.moveX();

    if (character.currentPlatform === platform) {
        character.x = character.x +  (platform.x - previousX);
        character.y = character.y +  (platform.y - previousY);
        
        if (character.x + character.width / 2 > platform.x &&
            character.x - character.width / 2 < platform.x + platform.width) {
            character.isGrounded = true;
        } else {
            character.currentPlatform = null;
        }
    } 
    platform.draw(); 
  
if (character.velocityY > 0 && character.isColliding(platform)) {
    character.y = platform.y - character.height / 2;
    character.velocityY = 0;
    character.isGrounded = true;
    character.currentPlatform = platform;
}


    character.draw();
}
}
 
function keyPressed() {
    if (keyCode === UP_ARROW && character.isGrounded) {
        character.jump();
    }
}