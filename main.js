const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const dropBtn = document.getElementById('dropBtn');
const resetBtn = document.getElementById('resetBtn');
const heightValue = document.getElementById('heightValue');
const velocityValue = document.getElementById('velocityValue');
const bounceCountDisplay = document.getElementById('bounceCount');

// Game constants
const GRAVITY = 0.5;
const RESTITUTION = 0.75; // Energy retained after bounce
const FRICTION = 0.99; // Air resistance (optional, subtly added)
const STOP_THRESHOLD = 0.2; // Velocity threshold to stop bouncing

// Ball state
let ball = {
    x: 0,
    y: 0,
    radius: 20,
    vy: 0,
    isFalling: false,
    bounces: 0,
    color: '#38bdf8'
};
let lastCanvasSize = { width: 0, height: 0 };

function init() {
    resize();
    resetBall();
    requestAnimationFrame(update);
}

function resize() {
    const container = canvas.parentElement;
    const newWidth = container.clientWidth;
    const newHeight = container.clientHeight;
    const oldWidth = lastCanvasSize.width || newWidth;
    const oldHeight = lastCanvasSize.height || newHeight;
    const dpr = window.devicePixelRatio || 1;

    canvas.width = newWidth * dpr;
    canvas.height = newHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (lastCanvasSize.width && lastCanvasSize.height) {
        ball.x = (ball.x / oldWidth) * newWidth;
        ball.y = (ball.y / oldHeight) * newHeight;
    }

    lastCanvasSize = { width: newWidth, height: newHeight };
}

function resetBall() {
    ball.x = canvas.clientWidth / 2;
    ball.y = 100; // Drop height
    ball.vy = 0;
    ball.isFalling = false;
    ball.bounces = 0;
    updateStats();
}

function dropBall() {
    if (!ball.isFalling) {
        ball.isFalling = true;
    }
}

function updateStats() {
    // Height calculation: ground is canvas.height - ball.radius
    const h = Math.max(0, (canvas.clientHeight - ball.radius - ball.y)).toFixed(0);
    heightValue.textContent = h;
    velocityValue.textContent = ball.vy.toFixed(1);
    bounceCountDisplay.textContent = ball.bounces;
}

function drawBall() {
    ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    
    // Draw trail or subtle glow
    ctx.shadowBlur = 15;
    ctx.shadowColor = ball.color;
    
    // Create gradient
    const gradient = ctx.createRadialGradient(
        ball.x - ball.radius/3, ball.y - ball.radius/3, ball.radius/4,
        ball.x, ball.y, ball.radius
    );
    gradient.addColorStop(0, '#7dd3fc');
    gradient.addColorStop(1, '#0369a1');

    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();
    ctx.closePath();
    
    // Reset shadow
    ctx.shadowBlur = 0;

    // Draw ground line (optional aesthetic)
    ctx.beginPath();
    ctx.moveTo(0, canvas.clientHeight);
    ctx.lineTo(canvas.clientWidth, canvas.clientHeight);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 2;
    ctx.stroke();
}

function update() {
    if (ball.isFalling) {
        // Apply gravity
        ball.vy += GRAVITY;
        ball.y += ball.vy;

        // Collision detection with ground
        if (ball.y + ball.radius > canvas.clientHeight) {
            // Snap to ground
            ball.y = canvas.clientHeight - ball.radius;
            
            // Reflect velocity with energy loss
            ball.vy = -ball.vy * RESTITUTION;
            
            // Check if ball should stop
            if (Math.abs(ball.vy) < STOP_THRESHOLD) {
                ball.vy = 0;
                ball.isFalling = false;
            } else {
                ball.bounces++;
            }
        }
    }

    drawBall();
    updateStats();
    requestAnimationFrame(update);
}

// Event Listeners
window.addEventListener('resize', resize);
if (window.ResizeObserver) {
    const container = canvas.parentElement;
    const resizeObserver = new ResizeObserver(() => resize());
    resizeObserver.observe(container);
}
dropBtn.addEventListener('click', dropBall);
resetBtn.addEventListener('click', resetBall);

// Initialize
init();
