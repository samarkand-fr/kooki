// frogState.js
let score = parseInt(localStorage.getItem('soundStartScore')) || 0;
let currentSequence = [];
let missingIndex = -1;
let levelIdx = 0;



function updateScore(val) {
    score = val;
    localStorage.setItem('soundStartScore', score);
    document.getElementById('scoreVal').innerText = score;
}
