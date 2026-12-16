import Platform from "./platform";
import Character from "./character";
import Button from "./buttonPlay";


let platforms = [];
let character;
let characterImage;
let buttonPlay;
let backgroundImage;
let platformImage;
let breakingPlatformImage;
let winHeight = 220; 
let introImage;
let buttonPlayAgainImage;
let youWinImage;
let playAgainButton;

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

   
function preload() {
    backgroundImage = loadImage("image/background.png");
    platformImage = loadImage("image/platform.png");
    breakingPlatformImage = loadImage("image/breakingplatform.png");
    buttonPlayImage = loadImage("image/buttonplay.png");
    characterImage = loadImage("image/zombiecat.png");
    introImage = loadImage("image/intro.png");
    buttonPlayAgainImage = loadImage("image/playagain.png");
    youWinImage = loadImage("image/win.png");
    playAgainButton = loadImage("image/playagain.png");
}
 
function setup() { 
 
    createCanvas(400, 600);  

    // Create character
    character = new Character(190, 2520, 70, 80, null, characterImage);
    cameraY = character.y - height / 2;  

    //Create button play
    buttonPlay = new Button(100, 400, 200, 100, buttonPlayImage); 

    //Play again after lose button
    buttonPlayAgain = new Button(50, 250, 300, 100, buttonPlayAgainImage);

    //Win table
    youWin = new Button(50, 100, 300, 200, youWinImage);

    // Play again after win button
    playAgainButton = new Button(75, 320, 250, 100, buttonPlayAgainImage);

    //Creatre platforms
    createPlatforms();

}

    //Creatre platforms
    function createPlatforms() {
    platforms = [];

    // Starting platforms
    platforms.push(new Platform(140, 2600, 100, 30, false, false, platformImage, false));
   
    let previousX = 140;
    let previousY = 2600;
    let previousWasMoving = false;


    for (let i = 0; i < 30; i++) {

    // Random horizontal position
    let x;

    do {
        x = random(20, 280);
    } while (Math.abs(x - previousX) < 100);

    // Random vertical distance
     let y = previousY - random(90, 110);
     if (y < winHeight) {
    break;
}
    

    // Platform types
    let isMovingX = false;
    let isMovingY = false;
    let isBreakingPlatform = false;

    let type = random(100);

    if (type < 25 && !previousWasMoving) {
    isMovingX = true;
    x = constrain(x, 0, 150);
    previousWasMoving = true;
    } else if (type < 35 && !previousWasMoving) {
    isMovingY = true;
    previousWasMoving = true;
    } else if (type < 50) {
    isBreakingPlatform = true;
    previousWasMoving = false;

    } else {
    previousWasMoving = false;
  }
 
    // Platform image based on type
    let image = platformImage;
     if (isBreakingPlatform) {
        image = breakingPlatformImage;
     }

     // Create platform and add to array
    platforms.push(new Platform(x, y, 100, 30, isMovingY, isMovingX, image, isBreakingPlatform));
    previousX = x;
    previousY = y;
    }
}


function draw() {

    if (currentGameState === gameState.intro) { 
        image(introImage, 0, 0, 400, 600);
        buttonPlay.draw();

    } else if (currentGameState === gameState.active) {
        gameLoop();
    } else if (currentGameState === gameState.win) {
        youWin.draw();
        playAgainButton.draw();
    } else if (currentGameState === gameState.lose) {
        buttonPlayAgain.draw();
    }
 
}

function mousePressed() {
    if (currentGameState === gameState.intro && buttonPlay.isClicked()){
          currentGameState = gameState.active;
     }  if (currentGameState === gameState.lose && buttonPlayAgain.isClicked()){
        restartGame();
    } else if (currentGameState === gameState.win && playAgainButton.isClicked()){
        restartGame();
    }
}

function restartGame() {
    character = new Character(190, 2520, 70, 80, null, characterImage);
    cameraY = character.y - height / 2;
    createPlatforms();
    currentGameState = gameState.active;
}

 

function gameLoop() {
    // Player movement
    if (keyIsDown(LEFT_ARROW)) {
        character.moveX(-7);
    }

    if (keyIsDown(RIGHT_ARROW)) {
        character.moveX(7);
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
        platform.update();
    }

    // Move character together with its current platform
    if (character.currentPlatform !== null) {
        let platform = character.currentPlatform;

        if (platform.isBroken || platform.isBreaking) {
        character.currentPlatform = null;
        } else {
       
        character.x = character.x + (platform.x - platform.previousX);
        character.y = character.y + (platform.y - platform.previousY);
        // Check if character is still above the platform
        if (
            character.x + character.width / 4 > platform.x &&
            character.x - character.width / 4 < platform.x + platform.width
        ) {
            character.isGrounded = true;
            character.velocityY = 0;
        } else {
            character.currentPlatform = null;
        }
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

    image(backgroundImage, 0, 120, 400, 2700);

     
 

    // Check collisions with platforms
    for (let platform of platforms) {
        if (!platform.isBroken && character.velocityY > 0 && character.isColliding(platform)) {
            character.y = platform.y - character.height / 2;
            character.velocityY = 0;

        if (platform.isBreakingPlatform) {
        character.breakingPlatform = true;
        platform.breakPlatform();
        character.currentPlatform = null;
        
        } else {
            character.isGrounded = true;
            character.currentPlatform = platform;
        }
        character.jump();
        
     }
 
        platform.draw();
    }
 
    character.draw();
    pop();
}
  

