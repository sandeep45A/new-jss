const player = document.querySelector(".player");
const arrow = document.querySelector(".arrow");
const scoreElement = document.querySelector(".score");

const startButton = document.getElementById("startButton");
const resetButton = document.getElementById("resetButton");
const gameOverText = document.querySelector(".gameOver");

let playerY = 180;
let arrowX = 450;
let arrowY = 150;

let score = 0;

let gameLoop = null;
let gameRunning = false;

// Initial position
player.style.top = playerY + "px";
arrow.style.left = arrowX + "px";
arrow.style.top = arrowY + "px";

// Player movement
document.addEventListener("keydown", function(e){

    if(!gameRunning) return;

    if(e.key === "ArrowUp"){
        playerY -= 20;

        if(playerY < 0){
            playerY = 0;
        }
    }

    if(e.key === "ArrowDown"){
        playerY += 20;

        if(playerY > 350){
            playerY = 350;
        }
    }

    player.style.top = playerY + "px";

});
function moveArrow(){

    arrowX -= 5;

    arrow.style.left = arrowX + "px";

    // Collision
    const p = player.getBoundingClientRect();
    const a = arrow.getBoundingClientRect();

    if(
        p.left < a.right &&
        p.right > a.left &&
        p.top < a.bottom &&
        p.bottom > a.top
    ){
        endGame();
        return;
    }

    if(arrowX < -50){

        score++;
        scoreElement.textContent = score;

        arrowX = 450;
        arrowY = Math.floor(Math.random()*350);

        arrow.style.left = arrowX + "px";
        arrow.style.top = arrowY + "px";
    }

}

function startGame(){

    if(gameRunning) return;

    gameRunning = true;

    gameOverText.style.display = "none";

    gameLoop = setInterval(moveArrow,30);

}

function endGame(){

    clearInterval(gameLoop);

    gameRunning = false;

    gameOverText.style.display = "block";

}

function resetGame(){

    clearInterval(gameLoop);

    gameRunning = false;

    score = 0;
    scoreElement.textContent = score;

    playerY = 180;
    arrowX = 450;
    arrowY = 150;

    player.style.top = playerY + "px";

    arrow.style.left = arrowX + "px";
    arrow.style.top = arrowY + "px";

    gameOverText.style.display = "none";

}

startButton.addEventListener("click", startGame);
resetButton.addEventListener("click", resetGame);