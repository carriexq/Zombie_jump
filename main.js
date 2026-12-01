import Platform from "./platform";
let platforms = [];

function setup() { 

    createCanvas(400, 2100);  
    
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
  
    for (let platform of platforms){
        platform.draw();
        platform.move();
    }       
}