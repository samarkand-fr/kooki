// Shapes Game - UI Management

const ShapesUI = {
    grid: null,
    scoreEl: null,

    init() {
        this.grid = document.getElementById('shapesGrid');
        this.scoreEl = document.getElementById('scoreVal');
    },

    updateScore(score) {
        this.scoreEl.innerText = score;
    },

    renderLevel(level) {
        this.grid.innerHTML = ''; // Clear grid

        // Combine target and distractors
        let options = [level.target, ...level.distractors];
        // Shuffle
        options = options.sort(() => Math.random() - 0.5);

        // Render Options
        options.forEach((opt, index) => {
            const btn = document.createElement('button');
            btn.className = 'shape-btn';
            btn.innerHTML = `<svg class="shape-svg" viewBox="0 0 100 100">${shapes[opt.shape](colors[opt.color])}</svg>`;

            // Entrance Animation
            btn.style.opacity = '0';
            btn.style.transform = 'scale(0.8)';
            setTimeout(() => {
                btn.style.transition = 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                btn.style.opacity = '1';
                btn.style.transform = 'scale(1)';
            }, index * 100);

            btn.onclick = () => handleChoice(opt, level.target, btn);
            this.grid.appendChild(btn);
        });

        // Play Instruction
        const instruction = `Find the ${level.target.color} ${level.target.shape}!`;
        setTimeout(() => {
            soundManager.speak(instruction);
        }, 600);
    },

    showGameOver() {
        soundManager.playTone('correct');
        soundManager.speak("You found all the shapes! Amazing!", false);
        const card = document.querySelector('.game-card');
        card.innerHTML = `
            <div style="text-align: center; padding: 20px;">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#9C27B0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                </svg>
                <h2 style="color:var(--primary-purple)">Shape Master!</h2>
                <p style="font-size: 1.2rem; color: #4A5568;">You found all the Shapes!</p>
                <button onclick="location.reload()" style="
                    background: var(--primary-purple);
                    color: white;
                    border: none;
                    padding: 12px 24px;
                    border-radius: 50px;
                    font-family: inherit;
                    font-size: 1.2rem;
                    font-weight: bold;
                    cursor: pointer;
                    box-shadow: 4px 4px 10px rgba(156, 39, 176, 0.4);
                    margin-top: 20px;
                ">Play Again</button>
                <button onclick="handleNavigation('index.html')" style="
                    background: var(--bg-color);
                    color: var(--primary-purple);
                    border: none;
                    padding: 12px 24px;
                    border-radius: 50px;
                    font-family: inherit;
                    font-size: 1.2rem;
                    font-weight: bold;
                    cursor: pointer;
                    box-shadow: 4px 4px 10px rgba(156, 39, 176, 0.2);
                    margin-top: 10px;
                    width: 100%;
                ">Back Home</button>
            </div>
         `;
    }
};
