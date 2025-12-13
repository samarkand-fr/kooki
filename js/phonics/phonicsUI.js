// Phonics Game - UI Management
// Handles all DOM manipulation and rendering

const PhonicsUI = {
    // DOM Elements
    imageContainer: null,
    wordRow: null,
    optionsTray: null,
    scoreEl: null,

    init() {
        this.imageContainer = document.getElementById('imageContainer');
        this.wordRow = document.getElementById('wordRow');
        this.optionsTray = document.getElementById('optionsTray');
        this.scoreEl = document.getElementById('scoreVal');
    },

    updateScore(score) {
        this.scoreEl.innerText = score;
    },

    renderLevel(level) {
        // 1. Set Image with animation reset
        this.imageContainer.innerHTML = level.svg;
        this.imageContainer.style.opacity = '0';
        requestAnimationFrame(() => {
            this.imageContainer.style.transition = 'opacity 0.5s ease';
            this.imageContainer.style.opacity = '1';
        });

        // Allow time for transitions before speaking
        setTimeout(() => {
            soundManager.speak(level.word);
        }, 500);

        // 2. Set Word Slots
        this.renderWordSlots(level);

        // 3. Set Options
        this.renderOptions(level);
    },

    renderWordSlots(level) {
        this.wordRow.innerHTML = '';
        for (let i = 0; i < level.word.length; i++) {
            const slot = document.createElement('div');
            slot.className = 'letter-slot';

            if (i === level.missingIndex) {
                slot.className += ' empty';
                slot.innerText = '?';
                slot.id = 'targetSlot'; // Unique ID for target
                // Drop events
                slot.ondragover = allowDrop;
                slot.ondrop = handleDrop;
            } else {
                slot.innerText = level.word[i];
            }
            this.wordRow.appendChild(slot);
        }
    },

    renderOptions(level) {
        this.optionsTray.innerHTML = '';
        level.options.forEach((opt, index) => {
            const btn = document.createElement('div');
            btn.className = `option-btn ${opt.color}`;
            btn.draggable = true;
            btn.innerText = opt.val;
            btn.setAttribute('data-val', opt.val);

            // Staggered Fade In
            btn.style.opacity = '0';
            btn.style.transform = 'translateY(10px)';
            setTimeout(() => {
                btn.style.transition = 'opacity 0.3s, transform 0.3s, box-shadow 0.1s';
                btn.style.opacity = '1';
                btn.style.transform = 'translateY(0)';
            }, index * 100);

            // Drag events
            btn.ondragstart = handleDragStart;

            // Click event
            btn.onclick = () => {
                soundManager.playTone('pop');
                soundManager.speak(opt.val);
                checkAnswer(opt.val);
            };

            this.optionsTray.appendChild(btn);
        });
    },

    showGameOver() {
        soundManager.playTone('correct');
        soundManager.speak("Great Job! You solved all words!", false);
        const card = document.querySelector('.game-card');
        card.innerHTML = `
            <div style="text-align: center; padding: 20px;">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#FFD700" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
                <h2 style="color:var(--primary-blue)">Great Job!</h2>
                <p style="font-size: 1.2rem; color: #4A5568;">You solved all words!</p>
                <button onclick="location.reload()" style="
                    background: var(--primary-blue);
                    color: white;
                    border: none;
                    padding: 12px 24px;
                    border-radius: 50px;
                    font-family: inherit;
                    font-size: 1.2rem;
                    font-weight: bold;
                    cursor: pointer;
                    box-shadow: var(--neumorph-btn);
                    margin-top: 20px;
                ">Play Again</button>
                <button onclick="handleNavigation('index.html')" style="
                    background: var(--bg-color);
                    color: var(--primary-blue);
                    border: none;
                    padding: 12px 24px;
                    border-radius: 50px;
                    font-family: inherit;
                    font-size: 1.2rem;
                    font-weight: bold;
                    cursor: pointer;
                    box-shadow: var(--neumorph-btn);
                    margin-top: 10px;
                    width: 100%;
                ">Back Home</button>
            </div>
         `;
        this.optionsTray.innerHTML = '';
    }
};
