import Platform from "./platform";
import Character from "./character";
let platforms = [];
let character;
function setup() {
    createCanvas(400, 600);
    character = new Character(155, 3, 60, 60);
    
    platforms.push(new Platform(100, 400, 120, 15));
    platforms.push(new Platform(200, 300, 120, 15));
    platforms.push(new Platform(50, 200, 120, 15));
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