// Numbers Game - State Management
// Manages current level index and score with localStorage persistence

const NumbersState = {
    currentLevelIdx: 0,
    score: parseInt(localStorage.getItem('soundStartScore')) || 0,

    getCurrentLevel() {
        return this.currentLevelIdx;
    },

    setCurrentLevel(idx) {
        this.currentLevelIdx = idx;
    },

    nextLevel() {
        this.currentLevelIdx++;
    },

    getScore() {
        return this.score;
    },

    addScore(points) {
        this.score += points;
        localStorage.setItem('soundStartScore', this.score);
    },

    resetLevel() {
        this.currentLevelIdx = 0;
    }
};
