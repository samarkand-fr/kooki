// Numbers Game - Game Logic
// Handles user interactions, answer checking, and game flow

function loadLevel(idx) {
    if (idx >= levels.length) {
        NumbersUI.showGameOver();
        return;
    }

    const level = levels[idx];
    NumbersUI.renderLevel(level);
}

// --- DRAG & DROP LOGIC ---
function allowDrop(ev) {
    ev.preventDefault();
}

function handleDrop(ev) {
    ev.preventDefault();
    const data = ev.dataTransfer.getData("text");
    const num = parseInt(data);
    checkAnswer(num);
}

function checkAnswer(num) {
    const level = levels[NumbersState.getCurrentLevel()];
    const targetSlot = NumbersUI.targetSlot;

    if (num === level.count) {
        // Correct
        targetSlot.innerText = num;
        targetSlot.className = 'target-slot correct-anim';

        soundManager.playTone('correct');
        soundManager.speak("Correct!", false);

        NumbersState.addScore(10);
        NumbersUI.updateScore(NumbersState.getScore());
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
            NumbersState.nextLevel();
            loadLevel(NumbersState.getCurrentLevel());
        }, 1500);
    } else {
        // Incorrect
        soundManager.playTone('incorrect');
        targetSlot.classList.add('shake-anim');
        setTimeout(() => targetSlot.classList.remove('shake-anim'), 500);
    }
}
