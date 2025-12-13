// Rhymes Game - Initialization

function initGame() {
    RhymesUI.init();
    RhymesUI.updateScore(RhymesState.getScore());
    loadRhymeLevel(RhymesState.getCurrentLevel());
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGame);
} else {
    initGame();
}
