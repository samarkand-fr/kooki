// frogLogic.js
function initLevel() {
    let seq;
    if (levelIdx < sequences.length) {
        seq = sequences[levelIdx];
    } else {
        seq = sequences[Math.floor(Math.random() * sequences.length)];
    }

    if (levelIdx < 3) missingIndex = 2;
    else missingIndex = Math.floor(Math.random() * 3);

    currentSequence = seq;
    renderLevel();
}

function checkAnswer(val, btn) {
    const correctVal = currentSequence[missingIndex];

    if (val === correctVal) {
        handleCorrect(val);
    } else {
        handleIncorrect(btn);
    }
}

function handleCorrect(val) {
    soundManager.playTone('correct');
    soundManager.speak(val + "! Good Job!");

    const pad = document.getElementById(`pad-${missingIndex}`);
    pad.classList.remove('empty');
    pad.classList.add('filled');
    pad.innerText = val;

    moveFrogTo(missingIndex, true);

    updateScore(score + 10);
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
        levelIdx++;
        initLevel();
    }, 2000);
}

function handleIncorrect(btn) {
    soundManager.playTone('incorrect');
    btn.classList.add('anim-wobble');
    setTimeout(() => btn.classList.remove('anim-wobble'), 400);
}
