const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const TILE_SIZE = 20;
const MAZE_WIDTH = canvas.width / TILE_SIZE;
const MAZE_HEIGHT = canvas.height / TILE_SIZE;

// 0: dot, 1: wall, 2: empty
const maze = [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 2, 1],
    [1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 1],
    [1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1],
    [1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1],
    [1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1],
    [0, 0, 0, 1, 0, 1, 1, 0, 0, 0, 2, 2, 0, 0, 0, 1, 1, 0, 1, 0, 0, 0],
    [1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 2, 2, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 2, 2, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1],
    [0, 0, 0, 1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1, 0, 0, 0],
    [1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 1],
    [1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1],
    [1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1],
    [1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1],
    [1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1],
    [1, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
];


function drawMaze() {
    for (let y = 0; y < MAZE_HEIGHT; y++) {
        for (let x = 0; x < MAZE_WIDTH; x++) {
            if (maze[y] && maze[y][x] === 1) {
                ctx.fillStyle = 'blue';
                ctx.fillRect(x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
            }
        }
    }
}

function drawDots() {
    ctx.fillStyle = 'white';
    for (let y = 0; y < MAZE_HEIGHT; y++) {
        for (let x = 0; x < MAZE_WIDTH; x++) {
            if (maze[y] && maze[y][x] === 0) {
                ctx.beginPath();
                ctx.arc(x * TILE_SIZE + TILE_SIZE / 2, y * TILE_SIZE + TILE_SIZE / 2, 3, 0, 2 * Math.PI);
                ctx.fill();
            }
        }
    }
}

const pacman = {
    x: TILE_SIZE * 1.5,
    y: TILE_SIZE * 1.5,
    radius: TILE_SIZE / 2 - 2,
    dx: 0,
    dy: 0,
    speed: 2,
};

function isWall(x, y) {
    const tileX = Math.floor(x / TILE_SIZE);
    const tileY = Math.floor(y / TILE_SIZE);
    return maze[tileY] && maze[tileY][tileX] === 1;
}

document.addEventListener('keydown', (e) => {
    switch (e.key) {
        case 'ArrowUp':
            pacman.dx = 0;
            pacman.dy = -pacman.speed;
            break;
        case 'ArrowDown':
            pacman.dx = 0;
            pacman.dy = pacman.speed;
            break;
        case 'ArrowLeft':
            pacman.dx = -pacman.speed;
            pacman.dy = 0;
            break;
        case 'ArrowRight':
            pacman.dx = pacman.speed;
            pacman.dy = 0;
            break;
    }
});

let score = 0;
let gameOver = false;

function drawScore() {
    ctx.fillStyle = 'white';
    ctx.font = '20px Arial';
    ctx.fillText('Score: ' + score, 10, canvas.height - 10);
}

const ghosts = [
    { x: TILE_SIZE * 10.5, y: TILE_SIZE * 11.5, color: 'red', dx: 0, dy: 0 },
    { x: TILE_SIZE * 11.5, y: TILE_SIZE * 11.5, color: 'pink', dx: 0, dy: 0 },
    { x: TILE_SIZE * 10.5, y: TILE_SIZE * 12.5, color: 'cyan', dx: 0, dy: 0 },
    { x: TILE_SIZE * 11.5, y: TILE_SIZE * 12.5, color: 'orange', dx: 0, dy: 0 },
];

function moveGhosts() {
    ghosts.forEach(ghost => {
        const nextX = ghost.x + ghost.dx;
        const nextY = ghost.y + ghost.dy;

        if (isWall(nextX, nextY) || Math.random() < 0.25) { // change direction if wall or randomly
            const directions = [
                { dx: 0, dy: -pacman.speed }, // up
                { dx: 0, dy: pacman.speed },  // down
                { dx: -pacman.speed, dy: 0 }, // left
                { dx: pacman.speed, dy: 0 },  // right
            ];
            const randomDirection = directions[Math.floor(Math.random() * directions.length)];
            ghost.dx = randomDirection.dx;
            ghost.dy = randomDirection.dy;
        } else {
            ghost.x = nextX;
            ghost.y = nextY;
        }
    });
}

function drawGhosts() {
    ghosts.forEach(ghost => {
        ctx.fillStyle = ghost.color;
        ctx.fillRect(ghost.x - TILE_SIZE / 2, ghost.y - TILE_SIZE / 2, TILE_SIZE, TILE_SIZE);
    });
}

function drawPacman() {
    ctx.beginPath();
    ctx.arc(pacman.x, pacman.y, pacman.radius, 0, 2 * Math.PI);
    ctx.fillStyle = 'yellow';
    ctx.fill();
    ctx.closePath();
}

function checkCollisions() {
    ghosts.forEach(ghost => {
        const distance = Math.sqrt(
            Math.pow(pacman.x - ghost.x, 2) + Math.pow(pacman.y - ghost.y, 2)
        );
        if (distance < pacman.radius + TILE_SIZE / 2) {
            gameOver = true;
        }
    });
}

function gameLoop() {
    if (gameOver) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = 'white';
        ctx.font = '40px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Game Over', canvas.width / 2, canvas.height / 2);
        return;
    }

    const nextX = pacman.x + pacman.dx;
    const nextY = pacman.y + pacman.dy;

    if (!isWall(nextX, nextY)) {
        pacman.x = nextX;
        pacman.y = nextY;
    }

    const tileX = Math.floor(pacman.x / TILE_SIZE);
    const tileY = Math.floor(pacman.y / TILE_SIZE);
    if (maze[tileY] && maze[tileY][tileX] === 0) {
        maze[tileY][tileX] = 2; // eat dot
        score += 10;
    }

    moveGhosts();
    checkCollisions();

    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    drawMaze();
    drawDots();
    drawPacman();
    drawGhosts();
    drawScore();
    requestAnimationFrame(gameLoop);
}

gameLoop();
