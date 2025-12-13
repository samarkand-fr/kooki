// Shapes Game - Initialization

function initGame() {
    ShapesUI.init();
    ShapesUI.updateScore(ShapesState.getScore());
    loadLevel(ShapesState.getCurrentLevel());
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGame);
} else {
    initGame();
}
