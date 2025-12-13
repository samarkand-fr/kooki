// Phonics Game - Initialization
// Initializes the game when the page loads

function initGame() {
    // Initialize UI
    PhonicsUI.init();

    // Set initial score display
    PhonicsUI.updateScore(PhonicsState.getScore());

    // Load first level
    loadLevel(PhonicsState.getCurrentLevel());
}

// Start game when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGame);
} else {
    initGame();
}
