import Platform from "./platform";
import Character from "./character";
let platforms = [];
let character;
let cameraY = 0;


function setup() { 

    createCanvas(400, 600);  
    character = new Character(300, 2020, 60, 60);
    
    platforms.push(new Platform(40, 1350, 120, 15));
    platforms.push(new Platform(200, 1480, 120, 15));
    platforms.push(new Platform(50, 1940, 120, 15));
    platforms.push(new Platform(20, 1580, 120, 15));
    platforms.push(new Platform(100, 1700, 120, 15));
    platforms.push(new Platform(250, 1820, 120, 15));
    platforms.push(new Platform(250, 2050, 120, 15));

}
 function draw (){
    background("lightblue");
    character.fall();

    if (keyIsDown(LEFT_ARROW)){
        character.moveX(-5);
    }

    if (keyIsDown(RIGHT_ARROW)) {
        character.moveX(5);
    }

    character.isGrounded = false;
    
    cameraY = character.y - height / 2;

    push();

    translate(0, -cameraY);
  
    for (let platform of platforms){
        platform.draw();

         if (character.isColliding(platform)) {
            character.y = platform.y - character.height / 2;
            character.velocityY = 0;
            character.isGrounded = true;
        }
    }         
        character.draw();

        pop();
        
 }
 function keyPressed (){
    if(key === 'ArrowUp'){
        character.jump();
    }
 }