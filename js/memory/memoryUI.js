// gameUI.js
function highlightButton(color, duration = 800) {
    return new Promise(resolve => {
        const btn = document.getElementById(`btn-${color}`);
        btn.classList.add('active');
        soundManager.speak(color);

        setTimeout(() => {
            btn.classList.remove('active');
            resolve();
        }, duration);
    });
}

function shakeBoard() {
    board.style.transform = "translateX(5px)";
    setTimeout(() => board.style.transform = "translateX(-5px)", 50);
    setTimeout(() => board.style.transform = "none", 100);
}
