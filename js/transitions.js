function handleNavigation(url) {
    document.body.classList.add('page-exiting');

    // Check if soundManager exists and try to play a sound? Maybe too much coupling.
    // Let's stick to visual transition.

    setTimeout(() => {
        window.location.href = url;
    }, 400); // Wait for animation (should match CSS)
}

// Auto-trigger load animation
window.addEventListener('DOMContentLoaded', () => {
    // Small delay to ensure render
    setTimeout(() => {
        document.body.classList.add('page-loaded');
    }, 50);
});
