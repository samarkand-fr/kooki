// gameLogic.js
function startGame() {
    startBtn.style.display = 'none';
    updateScore(0);
    sequence = [];
    addStep();
}

function addStep() {
    let availableColors = colors;
    if (sequence.length > 0) {
        const last = sequence[sequence.length - 1];
        availableColors = colors.filter(c => c !== last);
    }

    const next = availableColors[Math.floor(Math.random() * availableColors.length)];
    sequence.push(next);
    playerIndex = 0;

    statusText.innerText = "Listen & Watch!";
    board.classList.add('locked');

    setTimeout(playSequence, 1000);
}

async function playSequence() {
    for (const color of sequence) {
        await new Promise(r => setTimeout(r, 200));
        await highlightButton(color);
        await new Promise(r => setTimeout(r, 800));
    }

    statusText.innerText = "Your Turn!";
    soundManager.speak("Your Turn!");
    board.classList.remove('locked');
}

function handleInput(color) {
    if (board.classList.contains('locked')) return;

    highlightButton(color, 200);

    const expected = sequence[playerIndex];
    if (color === expected) {
        playerIndex++;

        if (playerIndex === sequence.length) {
            roundSuccess();
        }
    } else {
        roundFail();
    }
}

function roundSuccess() {
    soundManager.playTone('correct');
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

    const newScore = score + 5 * sequence.length;
    updateScore(newScore);

    if (sequence.length >= 8) {
        soundManager.speak("You are amazing!");
        setTimeout(() => {
            statusText.innerText = "You Won!";
            startBtn.style.display = 'block';
            startBtn.innerText = "Play Again";
        }, 1500);
        return;
    }

    setTimeout(addStep, 2000);
}

function roundFail() {
    statusText.innerText = "Oops! Try Again!";
    soundManager.playTone('incorrect');
    shakeBoard();

    board.classList.add('locked');
    setTimeout(() => {
        playerIndex = 0;
        statusText.innerText = "Watch Again...";
        playSequence();
    }, 1500);
}
