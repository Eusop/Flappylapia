//board
let board;
let boardWidth = 360
let boardHeight = 640;
let context;

//fish
let tilapiaWidth = 34;
let tilapiaHeight = 24;
let tilapiaX = boardWidth/8;
let tilapiaY = boardHeight/2;
let tilapiaImg;

let tilapia = {
    x : tilapiaX,
    y : tilapiaY,
    width : tilapiaWidth,
    height : tilapiaHeight
}

//hooks
let hookArray = [];
let hookWidth = 64;
let hookHeight = 512;
let hookX = boardWidth;
let hookY = 0;

let topHookImg;
let bottomCoralImg;

let velocityX = -2; //hook speed
let velocityY = 0; //tilapia jump speed
let gravity = 0.2; //tilapia gravity

let gameOver = false;
let score = 0;

window.onload = function(){
    board = document.getElementById("board");
    board.height = boardHeight;
    board.width = boardWidth;
    context = board.getContext("2d");

    //draw tilapia
    context.fillRect(tilapia.x, tilapia.y, tilapia.width, tilapia.height);

    //load images
    tilapiaImg = new Image();
    tilapiaImg.src = "tilapia.png";
    tilapiaImg.onload = function(){
        context.drawImage(tilapiaImg, tilapia.x, tilapia.y, tilapia.width, tilapia.height);
    }

    topHookImg = new Image();
    topHookImg.src = "hook.png";

    bottomCoralImg = new Image();
    bottomCoralImg.src = "coral.png";

    requestAnimationFrame(update);
    setInterval(placeHooks, 1500);
    document.addEventListener("keydown", moveTilapia);
    
    // Add mobile touch support
    board.addEventListener("touchstart", function(e) {
        e.preventDefault(); // Prevent scrolling
        velocityY = -6;

        if (gameOver){
            tilapia.y = tilapiaY;
            hookArray = [];
            score = 0;
            gameOver = false;
        }
    });
    
    // Add click support for desktop
    board.addEventListener("click", function() {
        velocityY = -6;

        if (gameOver){
            tilapia.y = tilapiaY;
            hookArray = [];
            score = 0;
            gameOver = false;
        }
    });
}


function update(){
    requestAnimationFrame(update);
    
    if (gameOver) {
        return; // Stop updating the game when it's over
    }
    
    context.clearRect(0, 0, boardWidth, boardHeight);

    //tilapia
    velocityY += gravity;
    tilapia.y = Math.max(tilapia.y + velocityY, 0);
    context.drawImage(tilapiaImg, tilapia.x, tilapia.y, tilapia.width, tilapia.height);

    if (tilapia.y > boardHeight){
        gameOver = true;
    }

    //hooks
    for (let i = 0; i < hookArray.length; i++){
        let hook = hookArray[i];
        hook.x += velocityX;
        context.drawImage(hook.img, hook.x, hook.y, hook.width, hook.height);

        //scoring
        if (!hook.passed && tilapia.x > hook.x + hook.width){
            score += 0.5;
            hook.passed = true;
        }

        if (detectCollision(tilapia, hook)){
            gameOver = true;
        }
    }

    //clear hooks
    while (hookArray.length > 0 && hookArray[0].x < -hookWidth){
        hookArray.shift();
    }


    //score
    context.fillStyle = "white";
    context.font = "20px sans-serif";
    context.fillText(score, 5, 45);

    if (gameOver){
        context.fillText("Game Over!", 5, 90);
    }
}


function placeHooks(){

    if (gameOver){
        return;
    }

    let randomHookY = hookY - hookHeight/4 - Math.random() * (hookHeight/2);
    let openingSpace = boardHeight/11;

    let topHook = {
        img : topHookImg,
        x : hookX,
        y : randomHookY,
        width : hookWidth,
        height : hookHeight,
        passed : false
    }

    hookArray.push(topHook);

    let bottomCoral = {
        img : bottomCoralImg,
        x : hookX,
        y : randomHookY + hookHeight + openingSpace,
        width : hookWidth,
        height : hookHeight,
        passed : false
    }
    hookArray.push(bottomCoral);
}

function moveTilapia(e){
    if (e.code == "Space" || e.code == "ArrowUp"){
        velocityY = -6;

        if (gameOver){
            tilapia.y = tilapiaY;
            hookArray = [];
            score = 0;
            gameOver = false;
        }
    }
}

function detectCollision(a, b) {
    let fishBox = {
        x: a.x + 10,
        y: a.y + 10,
        width: a.width - 20,
        height: a.height - 20
    };
    
    let obstacleBox = {
        x: b.x + 30,
        y: b.y + 30,
        width: b.width - 60,
        height: b.height - 60
    };
    
    return fishBox.x < obstacleBox.x + obstacleBox.width &&
        fishBox.x + fishBox.width > obstacleBox.x &&
        fishBox.y < obstacleBox.y + obstacleBox.height &&
        fishBox.y + fishBox.height > obstacleBox.y;

}

