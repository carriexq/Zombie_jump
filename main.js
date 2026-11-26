import Platform from "./platform";
let platforms = [];
function setup() {
    createCanvas(400, 600);
    
    platforms.push(new Platform(100, 400, 120, 15));
    platforms.push(new Platform(200, 300, 120, 15));
    platforms.push(new Platform(50, 200, 120, 15));
}
 function draw (){
    background("gray");
    
    for (let platform of platforms){
        platform.draw();
    }
 }