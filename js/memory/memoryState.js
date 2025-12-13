// gameState.js
let score = parseInt(localStorage.getItem('soundStartScore')) || 0;


let sequence = [];
let playerIndex = 0;

const statusText = document.getElementById('statusText');
const board = document.getElementById('gameBoard');
const startBtn = document.getElementById('startBtn');

function updateScore(val) {
    score = val;
    localStorage.setItem('soundStartScore', score);
    document.getElementById('scoreVal').innerText = score;
}
