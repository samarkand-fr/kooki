// Phonics Game - Game Logic
// Handles user interactions, answer checking, and game flow

function loadLevel(idx) {
    if (idx >= levels.length) {
        // Game Over / Restart
        PhonicsUI.showGameOver();
        return;
    }

    const level = levels[idx];
    PhonicsUI.renderLevel(level);
}

function checkAnswer(val) {
    const level = levels[PhonicsState.getCurrentLevel()];
    const targetSlot = document.getElementById('targetSlot');

    // Find correct option object
    const correctOpt = level.options.find(o => o.correct);

    if (!targetSlot || targetSlot.innerText !== "?") return; // Already answered

    if (val === correctOpt.val) {
        // Correct
        soundManager.playTone('correct');
        soundManager.speak("Correct!", false);
        targetSlot.innerText = val;
        targetSlot.classList.remove("empty");
        targetSlot.classList.add("correct-anim");

        // Update Score
        PhonicsState.addScore(10);
        PhonicsUI.updateScore(PhonicsState.getScore());

        // Play Confetti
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

        // NEXT LEVEL LOGIC
        setTimeout(() => {
            PhonicsState.nextLevel();
            loadLevel(PhonicsState.getCurrentLevel());
        }, 1500);

    } else {
        // Incorrect
        soundManager.playTone('incorrect');
        targetSlot.classList.add("shake-anim");
        setTimeout(() => targetSlot.classList.remove("shake-anim"), 500);
    }
}

// --- INTERACTION HANDLERS ---
function handleDragStart(e) {
    const val = e.target.getAttribute('data-val');
    soundManager.speak(val); // Speak letter on drag start
    e.dataTransfer.setData("text", val);
    e.target.classList.add('dragging');
}

document.addEventListener('dragend', (e) => {
    if (e.target.classList.contains('option-btn')) {
        e.target.classList.remove('dragging');
    }
});

function allowDrop(e) {
    e.preventDefault();
}

function handleDrop(e) {
    e.preventDefault();
    const val = e.dataTransfer.getData("text");
    checkAnswer(val);
}

function toggleParentMode() {
    alert("Parent Mode Locked. (Simulation)");
}
