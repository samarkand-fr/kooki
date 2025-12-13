// gameInit.js
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('scoreVal').innerText = score;
    initConfetti();

    // Tutorial voice
    setTimeout(() => soundManager.speak("Listen and Watch!"), 1000);
});
