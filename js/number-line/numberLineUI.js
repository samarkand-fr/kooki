// frogUI.js
function renderLevel() {
    const line = document.getElementById('numberLine');
    const optionsRow = document.getElementById('optionsRow');
    const frog = document.getElementById('frog');

    frog.style.transition = 'none';
    frog.style.left = '0px';
    frog.style.top = '-65px';

    line.innerHTML = '';
    line.appendChild(frog);

    currentSequence.forEach((num, idx) => {
        const pad = document.createElement('div');
        pad.className = 'lily-pad';
        pad.id = `pad-${idx}`;

        if (idx === missingIndex) {
            pad.classList.add('empty');
            pad.innerText = '?';
            pad.dataset.correctVal = num;
        } else {
            pad.innerText = num;
        }
        line.appendChild(pad);
    });

    requestAnimationFrame(positionFrog);

    renderOptions(optionsRow);
    setTimeout(playPrompt, 500);
}

function positionFrog() {
    const frog = document.getElementById('frog');
    const pads = document.querySelectorAll('.lily-pad');
    const startIdx = missingIndex - 1;

    if (startIdx >= 0) {
        moveFrogTo(startIdx, false);
    } else if (pads[0]) {
        frog.style.left = (pads[0].offsetLeft - 80) + 'px';
    }
}

function renderOptions(container) {
    const correctVal = currentSequence[missingIndex];
    let distractors = [];

    while (distractors.length < 2) {
        let r = Math.floor(Math.random() * 10) + 1;
        if (r !== correctVal && !distractors.includes(r) && !currentSequence.includes(r)) {
            distractors.push(r);
        }
    }

    const options = [correctVal, ...distractors].sort(() => Math.random() - 0.5);
    container.innerHTML = '';

    options.forEach(val => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = val;
        btn.onclick = () => checkAnswer(val, btn);
        container.appendChild(btn);
    });
}

function moveFrogTo(idx, animated = true) {
    const frog = document.getElementById('frog');
    const pads = document.querySelectorAll('.lily-pad');
    if (!pads[idx]) return;

    const centerPos = pads[idx].offsetLeft + 5;

    if (animated) {
        frog.style.transition =
            'left 0.5s cubic-bezier(0.68,-0.55,0.265,1.55), top 0.3s ease';
        frog.classList.add('hopping');
        setTimeout(() => frog.classList.remove('hopping'), 300);
    }

    frog.style.left = centerPos + 'px';
}

function playPrompt() {
    soundManager.speak("Help the frog hop to the next number!");
}
