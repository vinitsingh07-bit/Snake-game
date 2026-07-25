const board = document.querySelector(".board");

const blockHeight = 50;
const blockWidth = 50;

let highScore = parseInt(localStorage.getItem("highScore")) || 0;
let score = 0;




const startButton = document.querySelector(".start-btn");
const restartButton = document.querySelector(".restart-btn");

const model = document.querySelector(".model");
const startGameModel = document.querySelector(".start-game");
const endGameModel = document.querySelector(".end-game");

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);


const highScoreDisplay = document.getElementById("highScore");
highScoreDisplay.innerText = highScore;
const scoreDisplay = document.getElementById("score");
const timeLeftDisplay = document.getElementById("timeLeft");

const blocks = {};

let snake;
let direction;
let food;
let game = null;

let timerIntervalId = null;
let secondsElapsed = 0;

function updateTimerDisplay() {
    timeLeftDisplay.innerText = secondsElapsed;
}




for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
        const block = document.createElement("div");
        block.classList.add("block");

        board.appendChild(block);
        blocks[`${i}-${j}`] = block;
    }
}



function generateFood() {
    let newFood;

    do {
        newFood = {
            x: Math.floor(Math.random() * rows),
            y: Math.floor(Math.random() * cols)
        };
    } while (
        snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)
    );

    return newFood;
}

function renderSnake() {
    Object.values(blocks).forEach(block => {
        block.classList.remove("fill");
        block.classList.remove("food");
    });

    blocks[`${food.x}-${food.y}`].classList.add("food");

    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.add("fill");
    });
}

function resetGame() {

    score = 0;
    scoreDisplay.innerText = score;

    secondsElapsed = 0;
    updateTimerDisplay();

    snake = [
        { x: 1, y: 3 },
        { x: 1, y: 2 },
        { x: 1, y: 1 }
    ];

    direction = "right";
    food = generateFood();

    renderSnake();
}

function gameOver() {
    clearInterval(game);
    game = null;

    clearInterval(timerIntervalId);
    timerIntervalId = null;

    model.style.display = "flex";
    startGameModel.style.display = "none";
    endGameModel.style.display = "flex";
}

function startGame() {

    clearInterval(game);
    clearInterval(timerIntervalId);

    timerIntervalId = setInterval(() => {
        secondsElapsed++;
        updateTimerDisplay();
    }, 1000);

    game = setInterval(() => {

        let head = {
            x: snake[0].x,
            y: snake[0].y

        };

        switch (direction) {
            case "left":
                head.y--;
                break;

            case "right":
                head.y++;
                break;

            case "up":
                head.x--;
                break;

            case "down":
                head.x++;
                break;

        }

        // Wall collision
        if (
            head.x < 0 ||
            head.x >= rows ||
            head.y < 0 ||
            head.y >= cols
        ) {
            gameOver();
            return;
        }

        
        if (
            snake.some(segment => segment.x === head.x && segment.y === head.y)
        ) {
            gameOver();
            return;
        }

        snake.unshift(head);

        if (head.x === food.x && head.y === food.y) {

            score += 10;
            scoreDisplay.innerText = score;

            if (score > highScore) {
                highScore = score
                localStorage.setItem("highScore", highScore);
                highScoreDisplay.innerText = highScore;
            }

            food = generateFood();



        } else {
            snake.pop();
        }

        renderSnake();

    }, 300);
}



resetGame();





startButton.addEventListener("click", () => {
    model.style.display = "none";
    startGameModel.style.display = "flex";
    endGameModel.style.display = "none";

    resetGame();
    startGame();
});

restartButton.addEventListener("click", () => {
    model.style.display = "none";
    startGameModel.style.display = "flex";
    endGameModel.style.display = "none";

    resetGame();
    startGame();
});





document.addEventListener("keydown", (e) => {

    switch (e.key) {

        case "ArrowLeft":
            if (direction !== "right") direction = "left";
            break;

        case "ArrowRight":
            if (direction !== "left") direction = "right";
            break;

        case "ArrowUp":
            if (direction !== "down") direction = "up";
            break;

        case "ArrowDown":
            if (direction !== "up") direction = "down";
            break;
    }

});