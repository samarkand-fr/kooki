// Shapes Game - Game Logic

function loadLevel(idx) {
    if (idx >= levels.length) {
        ShapesUI.showGameOver();
        return;
    }

    const level = levels[idx];
    ShapesUI.renderLevel(level);
}

function handleChoice(selected, target, btn) {
    if (selected.shape === target.shape && selected.color === target.color) {
        // Correct
        btn.classList.add('correct-anim');
        soundManager.playTone('correct');
        soundManager.speak("Correct!", false);

        ShapesState.addScore(10);
        ShapesUI.updateScore(ShapesState.getScore());
        fireConfetti({
            origin: 'center',
            shape: 'square',
            gravity: 0.2,
            spreadX: 10,
            spreadY: 10,
            baseYVelocity: -1,
            size: 6,
            life: 100
        });

        setTimeout(() => {
            ShapesState.nextLevel();
            loadLevel(ShapesState.getCurrentLevel());
        }, 1500);
    } else {
        // Incorrect
        btn.classList.add('shake-anim');
        soundManager.playTone('incorrect');
        setTimeout(() => btn.classList.remove('shake-anim'), 500);
    }
}
