# 🎀 Kooki Land - Fun Learning for Kids

## 🎯 Project Summary

**Kooki Land**  is a highly focused, single-page educational mobile web app designed for early elementary school children. It features a clean, neumorphic interface and rich audio feedback to teach foundational phonological awareness and numeracy skills. The app is built with a modular vanilla JavaScript architecture, ensuring high performance and maintainability.

## ✨ Core Features & Games

The app contains six primary learning activities:

| Module | Game Name | Educational Focus |
| :--- | :--- | :--- |
| **Phonics** | **Phonics Fun** | CVC words, sound isolation, and blending. |
| **Rhymes** | **Rhyme Time** | Auditory rhyming and word retrieval. |
| **Numbers** | **Match the Number** | Quantity recognition and counting (1-10). |
| **Shapes** | **Shapes & Colors** | Visual recognition of shapes and colors. |
| **Number Line** | **Number Hop** | Sequencing and identifying missing numbers. |
| **Memory** | **Memory Match** | Auditory and visual sequence memory. |

## ⚙️ Technical Architecture

This project uses a **Component-Based Architecture** with Vanilla JavaScript (ES6+). Each game is encapsulated in its own module directory with strict separation of concerns:

*   **Structure:**
    *   `js/[game]/[game]Data.js` - Static data (levels, questions, SVGs).
    *   `js/[game]/[game]State.js` - State management (score, current level).
    *   `js/[game]/[game]Logic.js` - Core game mechanics and rules.
    *   `js/[game]/[game]UI.js` - DOM manipulation and rendering.
    *   `js/[game]/[game]Init.js` - Entry point and initialization.

*   **Shared Utilities:**
    *   `js/audio.js` - Centralized audio manager (Speech Synthesis + SFX).
    *   `js/confetti.js` - Custom physics-based particle system.
    *   `js/transitions.js` - Smooth page navigation.

## 🚀 Getting Started

1.  **Clone the Repository:**
    ```bash
    git clone https://github.com/samarkand-fr/kooki.git
    cd kooki
    ```
2.  **Run Locally:**
    Open `index.html` in your browser. For the best experience (especially audio), use a local development server:
    ```bash
    npx serve
    # OR using Python
    python3 -m http.server
    ```

## 🎨 Design Principles

*   **Neumorphism:** Soft, tactile UI elements that feel like pressing real buttons.
*   **Mobile-First:** optimized for touch interactions.
*   **Positive Reinforcement:** Constant audio-visual feedback (Confetti, "Good job!", Stars).
*   **Child-Friendly:** No locked features in the main UI, simple navigation.

## 🤝 Contribution

Contributions are welcome! Please follow the existing modular pattern when adding new games.