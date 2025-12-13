// score.js
function loadHomeScore() {
    const savedScore = parseInt(localStorage.getItem('soundStartScore')) || 0;
    const scoreEl = document.getElementById('homeScore');
    if (scoreEl) scoreEl.innerText = savedScore;
    return savedScore;
}
