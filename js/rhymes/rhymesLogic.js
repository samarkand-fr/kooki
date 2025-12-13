// Rhymes Game - Game Logic

function loadRhymeLevel(idx) {
    if (idx >= rhymeLevels.length) {
        RhymesUI.showGameOver();
        return;
    }

    const level = rhymeLevels[idx];
    RhymesUI.renderLevel(level);
}

function playRhymePrompt(level) {
    soundManager.speak("Tap the picture that rhymes with " + level.targetWord);
}

function checkRhyme(selectedOpt) {
    const level = rhymeLevels[RhymesState.getCurrentLevel()];
    if (selectedOpt.correct) {
        // Correct
        soundManager.playTone('correct');

        RhymesState.addScore(10);
        RhymesUI.updateScore(RhymesState.getScore());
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
            RhymesState.nextLevel();
            loadRhymeLevel(RhymesState.getCurrentLevel());
        }, 2000);
    } else {
        // Incorrect
        soundManager.playTone('incorrect');
    }
}

function toggleParentMode() {
    alert("Parent Mode Locked. (Simulation)");
}
