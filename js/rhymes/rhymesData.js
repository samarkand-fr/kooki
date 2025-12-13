// Rhymes Game - SVG Data and Level Definitions

// SVG Graphics for rhyming words
const svgFox = `<svg class="fox-svg" viewBox="0 0 100 100"><path d="M20 60 Q10 40 30 50 Q40 60 30 70" fill="#e65100" /><path d="M20 60 Q15 50 22 52" fill="white" /><ellipse cx="50" cy="80" rx="30" ry="25" fill="#e65100" /><ellipse cx="50" cy="80" rx="18" ry="20" fill="#fff3e0" /><path d="M25 40 Q50 85 75 40 L65 15 L50 25 L35 15 Z" fill="#e65100" /><path d="M25 40 L35 15 L40 35 Z" fill="#e65100" /><path d="M75 40 L65 15 L60 35 Z" fill="#e65100" /><path d="M30 20 L35 35 L40 35 Z" fill="#3e2723" /><path d="M70 20 L65 35 L60 35 Z" fill="#3e2723" /><circle cx="42" cy="50" r="3" fill="black" /><circle cx="58" cy="42" r="3" fill="black" /><circle cx="50" cy="58" r="4" fill="black" /></svg>`;

const svgCat = `<svg viewBox="0 0 100 100"><path d="M70 70 Q90 60 80 40" stroke="#CBD5E0" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="50" cy="75" rx="30" ry="22" fill="#E2E8F0" /><circle cx="50" cy="45" r="22" fill="#E2E8F0" /><polygon points="35,30 25,15 45,28" fill="#E2E8F0" /><polygon points="65,30 75,15 55,28" fill="#E2E8F0" /><polygon points="35,30 28,18 42,29" fill="#FFB6C1" /><polygon points="65,30 72,18 58,29" fill="#FFB6C1" /><circle cx="42" cy="42" r="2.5" fill="#2D3748" /><circle cx="58" cy="42" r="2.5" fill="#2D3748" /><path d="M48 50 Q50 52 52 50" fill="none" stroke="#2D3748" stroke-width="1.5" /><polygon points="47,48 53,48 50,51" fill="#FFB6C1" /><line x1="60" y1="48" x2="75" y2="45" stroke="#A0AEC0" stroke-width="1" /><line x1="60" y1="50" x2="75" y2="52" stroke="#A0AEC0" stroke-width="1" /><line x1="40" y1="48" x2="25" y2="45" stroke="#A0AEC0" stroke-width="1" /><line x1="40" y1="50" x2="25" y2="52" stroke="#A0AEC0" stroke-width="1" /></svg>`;

const svgSun = `<svg viewBox="0 0 100 100"><g stroke="#F6E05E" stroke-width="6" stroke-linecap="round"><line x1="50" y1="10" x2="50" y2="20" /><line x1="50" y1="90" x2="50" y2="80" /><line x1="10" y1="50" x2="20" y2="50" /><line x1="90" y1="50" x2="80" y2="50" /><line x1="22" y1="22" x2="29" y2="29" /><line x1="78" y1="78" x2="71" y2="71" /><line x1="78" y1="22" x2="71" y2="29" /><line x1="22" y1="78" x2="29" y2="71" /></g><circle cx="50" cy="50" r="22" fill="#ECC94B" /><circle cx="42" cy="45" r="2.5" fill="#744210" /><circle cx="58" cy="45" r="2.5" fill="#744210" /><path d="M40 58 Q50 65 60 58" fill="none" stroke="#744210" stroke-width="2" stroke-linecap="round" /><circle cx="35" cy="52" r="3" fill="#F687B3" opacity="0.6" /><circle cx="65" cy="52" r="3" fill="#F687B3" opacity="0.6" /></svg>`;

const svgDog = `<svg viewBox="0 0 100 100"><path d="M25 35 Q20 50 25 60" stroke="#8D6E63" stroke-width="12" stroke-linecap="round" fill="none"/><path d="M75 35 Q80 50 75 60" stroke="#8D6E63" stroke-width="12" stroke-linecap="round" fill="none"/><circle cx="50" cy="50" r="30" fill="#A1887F" /><ellipse cx="50" cy="60" rx="12" ry="10" fill="#D7CCC8" /><circle cx="50" cy="56" r="4" fill="#3E2723" /><path d="M46 65 Q50 68 54 65" fill="none" stroke="#3E2723" stroke-width="2" stroke-linecap="round"/><circle cx="40" cy="45" r="3" fill="#3E2723" /><circle cx="60" cy="45" r="3" fill="#3E2723" /></svg>`;

const svgBus = `<svg viewBox="0 0 100 100"><rect x="15" y="35" width="70" height="40" rx="5" fill="#FFC107" /><rect x="15" y="50" width="70" height="2" fill="#FFB300" /><rect x="20" y="40" width="15" height="10" fill="#E0F7FA" /><rect x="40" y="40" width="15" height="10" fill="#E0F7FA" /><rect x="60" y="40" width="15" height="10" fill="#E0F7FA" /><circle cx="30" cy="75" r="8" fill="#333" /><circle cx="30" cy="75" r="3" fill="#999" /><circle cx="70" cy="75" r="8" fill="#333" /><circle cx="70" cy="75" r="3" fill="#999" /></svg>`;

const svgPig = `<svg viewBox="0 0 100 100"><path d="M30 35 L25 25 L40 30 Z" fill="#F48FB1" /><path d="M70 35 L75 25 L60 30 Z" fill="#F48FB1" /><circle cx="50" cy="50" r="30" fill="#F8BBD0" /><ellipse cx="50" cy="55" rx="10" ry="8" fill="#F06292" /><circle cx="47" cy="55" r="2" fill="#880E4F" /><circle cx="53" cy="55" r="2" fill="#880E4F" /><circle cx="40" cy="45" r="2.5" fill="#333" /><circle cx="60" cy="45" r="2.5" fill="#333" /></svg>`;

const svgAnt = `<svg viewBox="0 0 100 100"><ellipse cx="80" cy="50" rx="15" ry="12" fill="#3E2723" /><ellipse cx="50" cy="50" rx="10" ry="8" fill="#3E2723" /><circle cx="25" cy="50" r="12" fill="#3E2723" /><path d="M50 50 L40 70 M50 50 L60 70 M50 50 L40 30 M50 50 L60 30" stroke="#3E2723" stroke-width="2" /><circle cx="20" cy="46" r="2" fill="white" /><path d="M25 40 L15 30 M25 40 L35 30" stroke="#3E2723" stroke-width="1.5" /></svg>`;

const svgBat = `<svg viewBox="0 0 100 100"><path d="M50 50 Q20 20 10 50 Q30 70 50 50 Q70 70 90 50 Q80 20 50 50" fill="#37474F" /><ellipse cx="50" cy="50" rx="10" ry="15" fill="#455A64" /><path d="M45 40 L42 30 L50 38 L58 30 L55 40" fill="#455A64" /><circle cx="46" cy="48" r="2" fill="white" /><circle cx="54" cy="48" r="2" fill="white" /></svg>`;

const svgCow = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="30" fill="white" stroke="#333" stroke-width="2"/><path d="M30 40 Q40 50 30 60" fill="black" /><path d="M70 30 Q60 40 70 50" fill="black" /><ellipse cx="50" cy="65" rx="15" ry="10" fill="#F48FB1" /><circle cx="45" cy="65" r="2" fill="#880E4F" /><circle cx="55" cy="65" r="2" fill="#880E4F" /><circle cx="40" cy="45" r="3" fill="black" /><circle cx="60" cy="45" r="3" fill="black" /><path d="M30 30 L25 20" stroke="#FFD54F" stroke-width="4" stroke-linecap="round"/><path d="M70 30 L75 20" stroke="#FFD54F" stroke-width="4" stroke-linecap="round"/></svg>`;

// Rhyme Level Data
const rhymeLevels = [
    {
        targetWord: "CAT",
        targetSvg: svgCat,
        options: [
            { val: "BAT", correct: true, svg: svgBat, color: "opt-blue" },
            { val: "DOG", correct: false, svg: svgDog, color: "opt-purple" },
            { val: "SUN", correct: false, svg: svgSun, color: "opt-green" }
        ]
    },
    {
        targetWord: "DOG",
        targetSvg: svgDog,
        options: [
            {
                val: "LOG", correct: true, color: "opt-green", svg: `
                <svg viewBox="0 0 100 100">
                     <rect x="25" y="30" width="50" height="40" fill="#795548" rx="5" />
                     <ellipse cx="25" cy="50" rx="10" ry="20" fill="#8D6E63" />
                     <ellipse cx="75" cy="50" rx="10" ry="20" fill="#5D4037" />
                     <path d="M25 30 L75 30" stroke="#5D4037" stroke-width="2" />
                     <path d="M30 40 L60 40" stroke="#5D4037" stroke-width="1" opacity="0.5" />
                     <path d="M40 55 L70 55" stroke="#5D4037" stroke-width="1" opacity="0.5" />
                </svg>`
            },
            { val: "PIG", correct: false, svg: svgPig, color: "opt-blue" },
            { val: "ANT", correct: false, svg: svgAnt, color: "opt-purple" }
        ]
    },
    {
        targetWord: "FOX",
        targetSvg: svgFox,
        options: [
            {
                val: "BOX", correct: true, color: "opt-purple", svg: `
                <svg viewBox="0 0 100 100">
                    <rect x="20" y="35" width="60" height="50" fill="#D7CCC8" stroke="#8D6E63" stroke-width="2" />
                    <path d="M20 35 L35 15 L80 15 L95 35 Z" fill="#D7CCC8" stroke="#8D6E63" stroke-width="2" />
                     <path d="M20 35 L5 15 L35 15" fill="#BCAAA4" stroke="#8D6E63" stroke-width="2" />
                     <line x1="20" y1="35" x2="80" y2="35" stroke="#8D6E63" stroke-width="2" />
                </svg>`
            },
            { val: "COW", correct: false, svg: svgCow, color: "opt-green" },
            { val: "BUS", correct: false, svg: svgBus, color: "opt-blue" }
        ]
    },
    {
        targetWord: "SUN",
        targetSvg: svgSun,
        options: [
            {
                val: "BUN", correct: true, color: "opt-yellow", svg: `
                 <svg viewBox="0 0 100 100">
                    <path d="M20 60 Q50 10 80 60" fill="#FFB74D" stroke="#E65100" stroke-width="2" />
                    <rect x="15" y="60" width="70" height="20" rx="10" fill="#FFB74D" stroke="#E65100" stroke-width="2" />
                     <circle cx="35" cy="40" r="2" fill="#3E2723" opacity="0.6" />
                     <circle cx="50" cy="30" r="2" fill="#3E2723" opacity="0.6" />
                     <circle cx="65" cy="45" r="2" fill="#3E2723" opacity="0.6" />
                </svg>`
            },
            { val: "BAT", correct: false, svg: svgBat, color: "opt-blue" },
            { val: "FOX", correct: false, svg: svgFox, color: "opt-green" }
        ]
    }
];
