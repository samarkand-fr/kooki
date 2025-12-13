// Rhymes Game - State Management

const RhymesState = {
    currentLevelIdx: 0,
    score: parseInt(localStorage.getItem('soundStartScore')) || 0,

    getCurrentLevel() {
        return this.currentLevelIdx;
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
    }
};
