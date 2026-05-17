const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const healthText = document.getElementById("health");

// Player

const player = {
  x: 400,
  y: 250,
  size: 40,
  speed: 5,
  color: "white",
  health: 100
};

// Zombie

const zombies = [];

// Keyboard Input

const keys = {};

document.addEventListener("keydown", (e) => {
  keys[e.key] = true;
});

document.addEventListener("keyup", (e) => {
  keys[e.key] = false;
});

// Spawn Zombies

function spawnZombie() {

  zombies.push({
    x: Math.random() * canvas.width,
    y: -50,
    size: 40,
    speed: 1 + Math.random() * 2,
    color: "green"
  });
}

setInterval(spawnZombie, 1500);

// Move Player

function movePlayer() {

  if (keys["ArrowUp"]) {
    player.y -= player.speed;
  }

  if (keys["ArrowDown"]) {
    player.y += player.speed;
  }

  if (keys["ArrowLeft"]) {
    player.x -= player.speed;
  }

  if (keys["ArrowRight"]) {
    player.x += player.speed;
  }

  // Keep Player Inside Canvas

  if (player.x < 0) player.x = 0;
  if (player.y < 0) player.y = 0;

  if (player.x > canvas.width - player.size) {
    player.x = canvas.width - player.size;
  }

  if (player.y > canvas.height - player.size) {
    player.y = canvas.height - player.size;
  }
}

// Move Zombies Toward Player

function moveZombies() {

  zombies.forEach((zombie) => {

    if (zombie.x < player.x) {
      zombie.x += zombie.speed;
    }

    if (zombie.x > player.x) {
      zombie.x -= zombie.speed;
    }

    if (zombie.y < player.y) {
      zombie.y += zombie.speed;
    }

    if (zombie.y > player.y) {
      zombie.y -= zombie.speed;
    }
  });
}

// Collision Detection

function checkCollision(a, b) {

  return (
    a.x < b.x + b.size &&
    a.x + a.size > b.x &&
    a.y < b.y + b.size &&
    a.y + a.size > b.y
  );
}

// Draw Player

function drawPlayer() {

  ctx.fillStyle = player.color;

  ctx.fillRect(
    player.x,
    player.y,
    player.size,
    player.size
  );
}

// Draw Zombies

function drawZombies() {

  zombies.forEach((zombie) => {

    ctx.fillStyle = zombie.color;

    ctx.fillRect(
      zombie.x,
      zombie.y,
      zombie.size,
      zombie.size
    );
  });
}

// Main Game Loop

function gameLoop() {

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  movePlayer();

  moveZombies();

  drawPlayer();

  drawZombies();

  // Zombie Attacks

  zombies.forEach((zombie) => {

    if (checkCollision(player, zombie)) {

      player.health -= 1;

      healthText.innerText =
        "Health: " + player.health;

      if (player.health <= 0) {

        alert("Game Over");

        location.reload();
      }
    }
  });

  requestAnimationFrame(gameLoop);
}

// Start Game

gameLoop();