const canvas = document.getElementById("treeCanvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// --- Tree Parameters ---
const treeHeight = () => canvas.height * 0.75;
const baseRadius = () => canvas.width * 0.22;
const numLights = 900;
const numSpirals = 3;
const turns = 7;

const bulbColors = ["#ff4b5c", "#ffd166", "#4dd4ff", "#9d4bff", "#fff7c0"];

// --- Snow Particles ---
const snowflakes = [];
for (let i = 0; i < 200; i++) {
  snowflakes.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 3 + 1,
    speed: Math.random() * 1 + 0.5
  });
}

// --- Draw Snow ---
function drawSnow() {
  ctx.fillStyle = "white";
  ctx.shadowColor = "white";

  snowflakes.forEach(flake => {
    ctx.beginPath();
    ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
    ctx.fill();

    flake.y += flake.speed;
    if (flake.y > canvas.height) flake.y = -5;
  });
}

// --- Draw Garlands ---
function drawGarlands(time, centerX, baseY) {
  ctx.lineWidth = 2;

  for (let g = 0; g < 4; g++) {
    ctx.beginPath();
    ctx.strokeStyle = "rgba(255, 215, 140, 0.8)";
    ctx.shadowColor = "#ffd78c";
    ctx.shadowBlur = 15;

    for (let t = 0; t <= 1; t += 0.01) {
      const y = baseY - treeHeight() * t;
      const r = baseRadius() * Math.pow(1 - t, 1.5);

      const wave = Math.sin(t * 20 + g + time * 0.002) * 10;
      const x = centerX + r * Math.cos(t * 10 + g) + wave;

      if (t === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }

    ctx.stroke();
  }
}

// --- Draw Tree ---
function drawTree(time) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawSnow();

  const centerX = canvas.width / 2;
  const baseY = canvas.height * 0.95;

  // Garlands first
  drawGarlands(time, centerX, baseY);

  // Lights
  for (let i = 0; i < numLights; i++) {
    const t = i / numLights;
    const y = baseY - treeHeight() * t;
    const r = baseRadius() * Math.pow(1 - t, 1.5);

    const spiralIndex = i % numSpirals;
    const phase = (2 * Math.PI * spiralIndex) / numSpirals;
    const angle = 2 * Math.PI * turns * t + phase + time * 0.001;

    const x = centerX + r * Math.cos(angle);

    const glow = Math.sin(time * 0.005 + i) * 0.5 + 0.5;
    const size = 2 + 4 * glow;

    ctx.beginPath();
    ctx.arc(x, y, size, 0, 2 * Math.PI);

    const color = bulbColors[i % bulbColors.length];
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 15 * glow;

    ctx.fill();
  }

  // Star on top
  const starY = baseY - treeHeight() - 25;
  ctx.beginPath();
  ctx.arc(centerX, starY, 14, 0, 2 * Math.PI);
  ctx.fillStyle = "#fff7c0";
  ctx.shadowColor = "#fff7c0";
  ctx.shadowBlur = 40;
  ctx.fill();
}

function animate(time) {
  drawTree(time);
  requestAnimationFrame(animate);
}
animate(0);