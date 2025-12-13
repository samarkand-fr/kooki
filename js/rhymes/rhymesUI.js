// Rhymes Game - UI Management

const RhymesUI = {
    imageContainer: null,
    optionsTray: null,
    scoreEl: null,

    init() {
        this.imageContainer = document.getElementById('imageContainer');
        this.optionsTray = document.getElementById('optionsTray');
        this.scoreEl = document.getElementById('scoreVal');
    },

    updateScore(score) {
        this.scoreEl.innerText = score;
    },

    renderLevel(level) {
        // 1. Set Target Image
        this.imageContainer.innerHTML = level.targetSvg;
        this.imageContainer.style.opacity = '0';
        requestAnimationFrame(() => {
            this.imageContainer.style.transition = 'opacity 0.5s ease';
            this.imageContainer.style.opacity = '1';
        });

        // Speak Target with new Prompt
        setTimeout(() => {
            playRhymePrompt(level);
        }, 600);

        // 2. Set Options (Images instead of letters)
        this.optionsTray.innerHTML = '';
        level.options.forEach((opt, index) => {
            const btn = document.createElement('div');
            btn.className = `option-btn ${opt.color}`;
            btn.style.width = '100px'; // Larger for images
            btn.style.height = '100px';
            btn.innerHTML = `<div style="width: 70%; height: 70%; pointer-events: none;">${opt.svg}</div>`;
            btn.setAttribute('data-val', opt.val);

            // Animation
            btn.style.opacity = '0';
            btn.style.transform = 'translateY(10px)';
            setTimeout(() => {
                btn.style.opacity = '1';
                btn.style.transform = 'translateY(0)';
            }, index * 100);

            btn.onclick = () => {
                soundManager.playTone('pop');
                soundManager.speak(opt.val);
                checkRhyme(opt);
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
