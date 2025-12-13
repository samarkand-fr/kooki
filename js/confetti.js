// confetti.js (UNIFIED)
let confettiCanvas, confettiCtx;
let confettiParticles = [];
let animationRunning = false;

// Default configuration
const DEFAULT_CONFETTI_CONFIG = {
    count: 50,
    origin: 'top',          // 'top' | 'center'
    shape: 'circle',        // 'circle' | 'square'
    gravity: 0,
    spreadX: 5,
    spreadY: 5,
    baseYVelocity: 2,
    size: 4,
    life: 150,
    saturation: '100%',
    lightness: '70%'
};

function initConfetti() {
    confettiCanvas = document.getElementById('confetti');
    if (!confettiCanvas) return;

    confettiCtx = confettiCanvas.getContext('2d');
    resizeConfetti();
    window.addEventListener('resize', resizeConfetti);
}

function resizeConfetti() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
}

function fireConfetti(config = {}) {
    if (!confettiCtx) return;

    const cfg = { ...DEFAULT_CONFETTI_CONFIG, ...config };

    for (let i = 0; i < cfg.count; i++) {
        const startX =
            cfg.origin === 'center'
                ? confettiCanvas.width / 2
                : Math.random() * confettiCanvas.width;

        const startY =
            cfg.origin === 'center'
                ? confettiCanvas.height / 2
                : -10;

        confettiParticles.push({
            x: startX,
            y: startY,
            vx: (Math.random() - 0.5) * cfg.spreadX,
            vy: (Math.random() * cfg.spreadY) + cfg.baseYVelocity,
            gravity: cfg.gravity,
            size: cfg.size,
            shape: cfg.shape,
            color: `hsl(${Math.random() * 360}, ${cfg.saturation}, ${cfg.lightness})`,
            life: cfg.life
        });
    }

    if (!animationRunning) {
        animationRunning = true;
        requestAnimationFrame(animateConfetti);
    }
}

function animateConfetti() {
    if (confettiParticles.length === 0) {
        animationRunning = false;
        confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        return;
    }

    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

    for (let i = confettiParticles.length - 1; i >= 0; i--) {
        const p = confettiParticles[i];

        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.life--;

        confettiCtx.fillStyle = p.color;

        if (p.shape === 'square') {
            confettiCtx.fillRect(p.x, p.y, p.size + 2, p.size + 2);
        } else {
            confettiCtx.beginPath();
            confettiCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            confettiCtx.fill();
        }

        if (p.life <= 0 || p.y > confettiCanvas.height + 20) {
            confettiParticles.splice(i, 1);
        }
    }

    requestAnimationFrame(animateConfetti);
}

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initConfetti);
} else {
    initConfetti();
}
