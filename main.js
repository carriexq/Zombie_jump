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
    platforms.push(new Platform(40, 2470, 100, 30, false, false, platformImage, false));
    platforms.push(new Platform(200, 2340, 100, 30, false, true, platformImage, false));

    // Lower part
    platforms.push(new Platform(100, 2210, 100, 30, false, false, breakingPlatformImage, true));
    platforms.push(new Platform(250, 2030, 100, 30, true, false, platformImage, false));
    platforms.push(new Platform(70, 1950, 100, 30, false, false, platformImage, false));
  
    // Middle part
    platforms.push(new Platform(220, 1820, 100, 30, false, false, platformImage, false));
    platforms.push(new Platform(40, 1690, 100, 30, false, true, platformImage, false));
    platforms.push(new Platform(180, 1560, 100, 30, false, false, breakingPlatformImage, true));
    platforms.push(new Platform(250, 1430, 100, 30, false, false, platformImage, false));

    // Upper part
    platforms.push(new Platform(80, 1250, 100, 30, true, false, platformImage, false));
    platforms.push(new Platform(220, 1170, 100, 30, false, false, breakingPlatformImage, true));
    platforms.push(new Platform(30, 980, 100, 30, true, false, platformImage, false));
    platforms.push(new Platform(180, 910, 100, 30, false, false, platformImage, false));

    // Top part
    platforms.push(new Platform(250, 780, 100, 30, false, false, platformImage, false));
    platforms.push(new Platform(80, 650, 100, 30, false, false, platformImage, false));
    platforms.push(new Platform(200, 520, 100, 30, false, false, breakingPlatformImage, true));
    platforms.push(new Platform(40, 390, 100, 30, false, false, platformImage, false));
    platforms.push(new Platform(180, 260, 100, 30, false, false, platformImage, false));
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
        }
 
        platform.draw();
    }
 
    character.draw();
    pop();
}
  
function keyPressed() {
    if (keyCode === UP_ARROW && (character.isGrounded || character.breakingPlatform)) {
        character.jump();
    }
}
