// mascot.js
const mascotPhrases = [
    "Let's Play!",
    "You're a Star!",
    "Ready?",
    "Go Kooki!",
    "Fun Time!",
    "Look at you!"
];

function triggerMascot() {
    const mascot = document.getElementById('mascot');
    const bubble = document.getElementById('speechBubble');
    if (!mascot || !bubble) return;

    // Animation
    mascot.classList.remove('animating');
    void mascot.offsetWidth;
    mascot.classList.add('animating');

    // Color
    const colors = ['#4AA4F7', '#FF9800', '#9C27B0', '#4CAF50', '#F44336'];
    bubble.style.color = colors[Math.floor(Math.random() * colors.length)];

    // Speech
    const text = mascotPhrases[Math.floor(Math.random() * mascotPhrases.length)];
    bubble.innerText = text;
    bubble.classList.add('show');

    soundManager.playTone('pop');
    soundManager.speak(text);

    setTimeout(() => bubble.classList.remove('show'), 2000);
}
