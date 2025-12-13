// Numbers Game - Initialization
// Initializes the game when the page loads

function initGame() {
    // Initialize UI
    NumbersUI.init();

    // Set initial score display
    NumbersUI.updateScore(NumbersState.getScore());

    // Load first level
    loadLevel(NumbersState.getCurrentLevel());
}

// Start game when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGame);
} else {
    initGame();
}
