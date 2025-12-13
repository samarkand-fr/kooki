// Numbers Game - UI Management
// Handles all DOM manipulation and rendering

const NumbersUI = {
    // DOM Elements
    countArea: null,
    optionsRow: null,
    scoreEl: null,
    targetSlot: null,

    init() {
        this.countArea = document.getElementById('countArea');
        this.optionsRow = document.getElementById('optionsRow');
        this.scoreEl = document.getElementById('scoreVal');
        this.targetSlot = document.getElementById('targetSlot');
    },

    updateScore(score) {
        this.scoreEl.innerText = score;
    },

    renderLevel(level) {
        // Set SVG
        this.countArea.style.opacity = '0';
        this.countArea.innerHTML = '';

        // Reset Target Slot
        this.targetSlot.className = 'target-slot empty';
        this.targetSlot.innerText = '?';

        // Reset Options Animation
        this.optionsRow.innerHTML = '';

        setTimeout(() => {
            this.countArea.innerHTML = level.svg;
            requestAnimationFrame(() => {
                this.countArea.style.transition = 'opacity 0.5s';
                this.countArea.style.opacity = '1';
            });

            // Audio Instruction
            setTimeout(() => {
                soundManager.speak(`How many? Match the number!`);
            }, 500);
        }, 50);

        // Set Options
        this.renderOptions(level);
    },

    renderOptions(level) {
        level.options.forEach((num, index) => {
            const btn = document.createElement('div');
            btn.className = 'num-btn';
            btn.innerText = num;
            btn.draggable = true;

            // Animation Stagger
            btn.style.opacity = '0';
            btn.style.transform = 'translateY(10px)';
            setTimeout(() => {
                btn.style.transition = 'opacity 0.3s, transform 0.3s, box-shadow 0.1s';
                btn.style.opacity = '1';
                btn.style.transform = 'translateY(0)';
            }, index * 100);

            // Drag Logic
            btn.ondragstart = (e) => {
                soundManager.playTone('pop');
                soundManager.speak(num.toString());
                e.dataTransfer.setData("text", num);
                e.target.classList.add('dragging');
            };

            btn.ondragend = (e) => {
                e.target.classList.remove('dragging');
            };

            // Fallback Click
            btn.onclick = () => {
                soundManager.playTone('pop');
                soundManager.speak(num.toString());
                checkAnswer(num);
            };

            this.optionsRow.appendChild(btn);
        });
    },

    showGameOver() {
        soundManager.playTone('correct');
        soundManager.speak("Math Genius! You counted them all!", false);
        const card = document.querySelector('.game-card');
        card.style.height = 'auto';
        card.innerHTML = `
            <div style="text-align: center; padding: 20px;">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#FF9800" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
                <h2 style="color:var(--primary-orange)">Math Genuis!</h2>
                <p style="font-size: 1.2rem; color: #4A5568;">You counted them all!</p>
                <button onclick="location.reload()" style="
                    background: var(--primary-orange);
                    color: white;
                    border: none;
                    padding: 12px 24px;
                    border-radius: 50px;
                    font-family: inherit;
                    font-size: 1.2rem;
                    font-weight: bold;
                    cursor: pointer;
                    box-shadow: var(--shadow-out);
                    margin-top: 20px;
                ">Count Again</button>
                <button onclick="handleNavigation('index.html')" style="
                    background: var(--bg-color);
                    color: var(--primary-orange);
                    border: none;
                    padding: 12px 24px;
                    border-radius: 50px;
                    font-family: inherit;
                    font-size: 1.2rem;
                    font-weight: bold;
                    cursor: pointer;
                    box-shadow: var(--shadow-out);
                    margin-top: 10px;
                    width: 100%;
                ">Back Home</button>
            </div>
         `;
    }
};
