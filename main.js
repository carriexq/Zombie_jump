import Platform from "./platform";
import Character from "./character";
import Button from "./buttonPlay";


let platforms = [];
let character;
let characterImage;
let buttonPlay;
let backgroundImage;
let platformImage;
let winHeight = 100; 

// Camera roll 
let cameraY = 0;

// Game states
const gameState = {
    win: "gameWon",
	lose: "gameLose",
    intro: "gameIntro",
    active: "gameActive",
};

let currentGameState = gameState.intro;

let buttonPlayImage;

function preload() {
    backgroundImage = loadImage("image/pixel background.png");
    platformImage = loadImage("image/platform.png");
    buttonPlayImage = loadImage("assets/play-button.png");
    characterImage = loadImage("image/zombiecat.png");
}

function setup() { 

    createCanvas(400, 600);  

    // Create character
    character = new Character(230, 2520, 120, 100, null, characterImage);
    cameraY = character.y - height / 2;  

    //Create button play
    buttonPlay = new Button(50, 200, 300, 200, buttonPlayImage); 
    //Creatre platforms
    // Starting platforms
    platforms.push(new Platform(140, 2600, 100, 30, false, false, platformImage));
    platforms.push(new Platform(40, 2470, 100, 30, false, false, platformImage));
    platforms.push(new Platform(200, 2340, 100, 30, false, true, platformImage));
 
    // Lower part 
    platforms.push(new Platform(100, 2210, 100, 30, false, false, platformImage));
    platforms.push(new Platform(250, 2030, 100, 30, true, false, platformImage));
    platforms.push(new Platform(70, 1950, 100, 30, false, false, platformImage));
   
    // Middle part 
    platforms.push(new Platform(220, 1820, 100, 30, false, false, platformImage));
    platforms.push(new Platform(40, 1690, 100, 30, false, true, platformImage));
    platforms.push(new Platform(180, 1560, 100, 30, false, false, platformImage));
    platforms.push(new Platform(250, 1430, 100, 30, false, false, platformImage));

    // Upper part
   platforms.push(new Platform(80, 1250, 100, 30, true, false, platformImage));
   platforms.push(new Platform(220, 1170, 100, 30, false, false, platformImage));
   platforms.push(new Platform(30, 980, 100, 30, true, false, platformImage));
   platforms.push(new Platform(180, 910, 100, 30, false, false, platformImage));
 
   // Top part 
  platforms.push(new Platform(250, 780, 100, 30, false, false, platformImage));
  platforms.push(new Platform(80, 650, 100, 30, false, false, platformImage));
  platforms.push(new Platform(200, 520, 100, 30, false, false, platformImage));
  platforms.push(new Platform(40, 390, 100, 30, false, false, platformImage));
  platforms.push(new Platform(180, 260, 100, 30, false, false, platformImage));
  platforms.push(new Platform(70, 130, 100, 30, false, false, platformImage));
}
 

function draw() {

    if (currentGameState === gameState.intro) {
        buttonPlay.draw();


    } else if (currentGameState === gameState.active) {
        gameLoop();
    } else if (currentGameState === gameState.win) {
        fill("black");
        textSize(32);
        textAlign(CENTER, CENTER);
        text("You Win!", width / 2, height / 2);
    } else if (currentGameState === gameState.lose) {
        fill("black");
        textSize(32);
        textAlign(CENTER, CENTER);
        text("Game Over", width / 2, height / 2);
    }
 
}

function mousePressed() {
    if (currentGameState === gameState.intro && buttonPlay.isClicked()){
          currentGameState = gameState.active;
     }
 }


function gameLoop() {
    // Player movement
    if (keyIsDown(LEFT_ARROW)) {
        character.moveX(-5);
    }

    if (keyIsDown(RIGHT_ARROW)) {
        character.moveX(5);
    }

    if (character.y > cameraY + height + character.height) {
        currentGameState = gameState.lose;
    } else if (character.y < winHeight){
        currentGameState = gameState.win;
    }

    // Reset grounded state
    character.isGrounded = false;

    // Move platforms and save their previous positions
    for (let platform of platforms) {
        platform.previousX = platform.x;
        platform.previousY = platform.y;

        platform.moveY();
        platform.moveX();
    }

    // Move character together with its current platform
    if (character.currentPlatform !== null) {
        let platform = character.currentPlatform;

        character.x = character.x + (platform.x - platform.previousX);
        character.y = character.y + (platform.y - platform.previousY);
        // Check if character is still above the platform
        if (
            character.x + character.width / 2 > platform.x &&
            character.x - character.width / 2 < platform.x + platform.width
        ) {
            character.isGrounded = true;
            character.velocityY = 0;
        } else {
            character.currentPlatform = null;
        }
    }

    if (!character.isGrounded) {
        character.fall();
    }

    //Camera following the character
    let cameraTargetY = character.y - height / 2;
    if (cameraTargetY < cameraY) {
        cameraY = cameraTargetY;
    }
    push();
    translate(0, -cameraY);

    image(backgroundImage, 0, 0, 400, 2700);

    


    // Check collisions with platforms
    for (let platform of platforms) {
        if (character.velocityY > 0 && character.isColliding(platform)) {
            character.y = platform.y - character.height / 2;
            character.velocityY = 0;
            character.isGrounded = true;
            character.currentPlatform = platform;
        }

        platform.draw();
    }

    character.draw();
    pop();
}
 
function keyPressed() {
    if (keyCode === UP_ARROW && character.isGrounded) {
        character.jump();
    }
}
