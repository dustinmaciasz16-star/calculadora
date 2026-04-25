const canvas = document.createElement("canvas");
document.body.appendChild(canvas);

const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let symbols = ["+", "-", "*", "/", "=", "7", "3", "9", "5"];

let particles = [];

for (let i = 0; i < 100; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    text: symbols[Math.floor(Math.random() * symbols.length)],
    speed: Math.random() * 1 + 0.5
  });
}

function draw() {
  ctx.fillStyle = "rgba(2, 6, 23, 0.2)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#38bdf8";
  ctx.font = "20px monospace";

  particles.forEach(p => {
    ctx.fillText(p.text, p.x, p.y);
    p.y += p.speed;

    if (p.y > canvas.height) {
      p.y = 0;
      p.x = Math.random() * canvas.width;
    }
  });

  requestAnimationFrame(draw);
}

draw();