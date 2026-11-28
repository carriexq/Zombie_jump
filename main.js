import Character from "./character";
let character;
function setup() {
    createCanvas(400, 600);
    character = new Character(100, 300, 100, 100);
}
 function draw (){
    background("gray");      
    character.draw();
    character.fall();   
 }

function keyPressed(){
    if (key === UP_ARROW) {
        character.jump();
    }
} 