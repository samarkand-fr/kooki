// home.js(main controller)
document.addEventListener('DOMContentLoaded', () => {
    const score = loadHomeScore();

    initConfetti();

    if (score > 0) {
        soundManager.playTone('correct');
        fireConfetti({
    origin: 'top',
    shape: 'circle',
    gravity: 0,
    spreadX: 5,
    spreadY: 5,
    baseYVelocity: 2,
    size: 4,
    life: 150
});

    }
});
