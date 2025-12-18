const canvas = document.getElementById("drawCanvas");
const ctx = canvas.getContext("2d");

// Resize canvas to fill window
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Default brush settings
let brushColor = "black";
let brushSize = 2;

let drawing = false;
let lastX = 0;
let lastY = 0;

// Mouse events
canvas.addEventListener("mousedown", e => {
  drawing = true;
  lastX = e.clientX;
  lastY = e.clientY;
});

canvas.addEventListener("mouseup", () => {
  drawing = false;
});

canvas.addEventListener("mouseleave", () => {
  drawing = false;
});

canvas.addEventListener("mousemove", e => {
  if (!drawing) return;

  const dx = e.clientX - lastX;
  const dy = e.clientY - lastY;
  const distance = Math.sqrt(dx*dx + dy*dy);
  const step = 2;

  for (let i = 0; i < distance; i += step) {
    const x = lastX + (dx * i / distance);
    const y = lastY + (dy * i / distance);

    ctx.beginPath();
    ctx.arc(x, y, brushSize, 0, Math.PI * 2);
    ctx.fillStyle = brushColor;
    ctx.fill();
  }

  lastX = e.clientX;
  lastY = e.clientY;
});

// Button events
document.getElementById("blackBtn").addEventListener("click", () => {
  brushColor = "black";
  brushSize = 4;
});

document.getElementById("whiteBtn").addEventListener("click", () => {
  brushColor = "white";
  brushSize = 15; // 5x bigger
});