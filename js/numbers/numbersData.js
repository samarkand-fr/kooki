// Numbers Game - Level Data
// Each level contains a count (1-10), SVG graphics showing that many objects, and number options

const levels = [
    // 1. MOON
    {
        count: 1,
        svg: `
        <svg viewBox="0 0 300 200">
            <g transform="translate(150, 100)">
                <path d="M-15 -30 Q15 0 -15 30 Q30 0 30 -30 Z" fill="#90CAF9" /> <!-- Simple crescent shape -->
                <circle cx="0" cy="0" r="40" fill="#FFD700" stroke="#FFA000" stroke-width="2" />
                <path d="M-20 -20 Q20 20 -20 60 Q60 20 60 -20 Q20 -60 -20 -20" fill="#F4F6F7" opacity="0.6" style="display:none;"/> <!-- Simplified to full moon for better recognition -->
                <circle cx="-10" cy="-10" r="4" fill="#F57F17" opacity="0.4" />
                <circle cx="15" cy="10" r="6" fill="#F57F17" opacity="0.4" />
                <circle cx="-5" cy="20" r="3" fill="#F57F17" opacity="0.4" />
            </g>
        </svg>`,
        options: [1, 2, 3]
    },
    // 2. CARS
    {
        count: 2,
        svg: `
        <svg viewBox="0 0 300 200">
            <g transform="translate(80, 100)">
                <path d="M0 0 L60 0 L60 30 L0 30 Z" fill="#42A5F5" />
                <circle cx="15" cy="30" r="8" fill="#333" />
                <circle cx="45" cy="30" r="8" fill="#333" />
                <path d="M10 0 L20 -15 L40 -15 L50 0" fill="#90CAF9" />
            </g>
             <g transform="translate(180, 100)">
                <path d="M0 0 L60 0 L60 30 L0 30 Z" fill="#EF5350" />
                <circle cx="15" cy="30" r="8" fill="#333" />
                <circle cx="45" cy="30" r="8" fill="#333" />
                <path d="M10 0 L20 -15 L40 -15 L50 0" fill="#EF9A9A" />
            </g>
        </svg>`,
        options: [1, 2, 4]
    },
    // 3. APPLES
    {
        count: 3,
        svg: `
        <svg viewBox="0 0 300 200">
            <g transform="translate(50, 100) scale(0.8)">
                <circle cx="0" cy="0" r="30" fill="#FF5252" />
                <path d="M-5 -25 Q0 -40 10 -20" fill="none" stroke="#4CAF50" stroke-width="3" />
            </g>
            <g transform="translate(150, 100) scale(0.8)">
                <circle cx="0" cy="0" r="30" fill="#FF5252" />
                <path d="M-5 -25 Q0 -40 10 -20" fill="none" stroke="#4CAF50" stroke-width="3" />
            </g>
            <g transform="translate(250, 100) scale(0.8)">
                <circle cx="0" cy="0" r="30" fill="#FF5252" />
                <path d="M-5 -25 Q0 -40 10 -20" fill="none" stroke="#4CAF50" stroke-width="3" />
            </g>
        </svg>`,
        options: [2, 3, 5]
    },
    // 4. BALLS
    {
        count: 4,
        svg: `
        <svg viewBox="0 0 300 200">
            <circle cx="60" cy="60" r="25" fill="#E91E63" />
            <circle cx="240" cy="60" r="25" fill="#2196F3" />
            <circle cx="60" cy="140" r="25" fill="#4CAF50" />
            <circle cx="240" cy="140" r="25" fill="#FFC107" />
        </svg>`,
        options: [3, 4, 6]
    },
    // 5. STARS
    {
        count: 5,
        svg: `
        <svg viewBox="0 0 300 200">
            <g transform="translate(30, 80) scale(0.6)"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="#FFD700" stroke="#F57F17" stroke-width="2" transform="scale(3)" /></g>
            <g transform="translate(90, 40) scale(0.6)"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="#FFD700" stroke="#F57F17" stroke-width="2" transform="scale(3)" /></g>
            <g transform="translate(150, 80) scale(0.6)"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="#FFD700" stroke="#F57F17" stroke-width="2" transform="scale(3)" /></g>
            <g transform="translate(210, 40) scale(0.6)"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="#FFD700" stroke="#F57F17" stroke-width="2" transform="scale(3)" /></g>
            <g transform="translate(270, 80) scale(0.6)"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="#FFD700" stroke="#F57F17" stroke-width="2" transform="scale(3)" /></g>
        </svg>`,
        options: [4, 5, 7]
    },
    // 6. FLOWERS
    {
        count: 6,
        svg: `
        <svg viewBox="0 0 300 200">
            <g transform="translate(50, 60)"><circle r="15" fill="#FF4081"/><circle r="5" fill="#FFEB3B"/></g>
            <g transform="translate(120, 60)"><circle r="15" fill="#E040FB"/><circle r="5" fill="#FFEB3B"/></g>
            <g transform="translate(190, 60)"><circle r="15" fill="#7C4DFF"/><circle r="5" fill="#FFEB3B"/></g>
            <g transform="translate(80, 140)"><circle r="15" fill="#536DFE"/><circle r="5" fill="#FFEB3B"/></g>
            <g transform="translate(150, 140)"><circle r="15" fill="#448AFF"/><circle r="5" fill="#FFEB3B"/></g>
            <g transform="translate(220, 140)"><circle r="15" fill="#40C4FF"/><circle r="5" fill="#FFEB3B"/></g>
        </svg>`,
        options: [5, 6, 8]
    },
    // 7. CLOUDS
    {
        count: 7,
        svg: `
        <svg viewBox="0 0 300 200">
             <g fill="#B3E5FC">
                <circle cx="40" cy="50" r="20" />
                <circle cx="80" cy="40" r="20" />
                <circle cx="120" cy="50" r="20" />
                <circle cx="160" cy="40" r="20" />
                <circle cx="200" cy="50" r="20" />
                <circle cx="240" cy="40" r="20" />
                <circle cx="140" cy="120" r="25" /> 
            </g>
        </svg>`,
        options: [6, 7, 9]
    },
    // 8. BALLOONS
    {
        count: 8,
        svg: `
        <svg viewBox="0 0 300 200">
            <circle cx="40" cy="80" r="15" fill="#F44336" />
            <circle cx="70" cy="50" r="15" fill="#E91E63" />
            <circle cx="100" cy="80" r="15" fill="#9C27B0" />
            <circle cx="130" cy="50" r="15" fill="#673AB7" />
            <circle cx="160" cy="80" r="15" fill="#3F51B5" />
            <circle cx="190" cy="50" r="15" fill="#2196F3" />
            <circle cx="220" cy="80" r="15" fill="#03A9F4" />
            <circle cx="250" cy="50" r="15" fill="#00BCD4" />
            <path d="M40 95 L40 120 M70 65 L70 90 M100 95 L100 120" stroke="#999" stroke-width="1" />
        </svg>`,
        options: [7, 8, 10]
    },
    // 9. HEARTS
    {
        count: 9,
        svg: `
         <svg viewBox="0 0 300 200" fill="#E91E63">
            <g transform="translate(30, 30)"><path d="M0 -10 Q-15 -30 -30 -10 Q-30 20 0 40 Q30 20 30 -10 Q15 -30 0 -10" transform="scale(0.5)" /></g>
            <g transform="translate(90, 30)"><path d="M0 -10 Q-15 -30 -30 -10 Q-30 20 0 40 Q30 20 30 -10 Q15 -30 0 -10" transform="scale(0.5)" /></g>
            <g transform="translate(150, 30)"><path d="M0 -10 Q-15 -30 -30 -10 Q-30 20 0 40 Q30 20 30 -10 Q15 -30 0 -10" transform="scale(0.5)" /></g>
            <g transform="translate(60, 80)"><path d="M0 -10 Q-15 -30 -30 -10 Q-30 20 0 40 Q30 20 30 -10 Q15 -30 0 -10" transform="scale(0.5)" /></g>
            <g transform="translate(120, 80)"><path d="M0 -10 Q-15 -30 -30 -10 Q-30 20 0 40 Q30 20 30 -10 Q15 -30 0 -10" transform="scale(0.5)" /></g>
            <g transform="translate(180, 80)"><path d="M0 -10 Q-15 -30 -30 -10 Q-30 20 0 40 Q30 20 30 -10 Q15 -30 0 -10" transform="scale(0.5)" /></g>
            <g transform="translate(30, 130)"><path d="M0 -10 Q-15 -30 -30 -10 Q-30 20 0 40 Q30 20 30 -10 Q15 -30 0 -10" transform="scale(0.5)" /></g>
            <g transform="translate(90, 130)"><path d="M0 -10 Q-15 -30 -30 -10 Q-30 20 0 40 Q30 20 30 -10 Q15 -30 0 -10" transform="scale(0.5)" /></g>
            <g transform="translate(150, 130)"><path d="M0 -10 Q-15 -30 -30 -10 Q-30 20 0 40 Q30 20 30 -10 Q15 -30 0 -10" transform="scale(0.5)" /></g>
        </svg>`,
        options: [8, 9, 7]
    },
    // 10. BLOCKS
    {
        count: 10,
        svg: `
        <svg viewBox="0 0 300 200">
            <!-- Row 1 -->
            <rect x="20" y="20" width="40" height="40" fill="#F44336" rx="5" />
            <rect x="70" y="20" width="40" height="40" fill="#2196F3" rx="5" />
            <rect x="120" y="20" width="40" height="40" fill="#4CAF50" rx="5" />
            <rect x="170" y="20" width="40" height="40" fill="#FFEB3B" rx="5" />
            <rect x="220" y="20" width="40" height="40" fill="#9C27B0" rx="5" />
            <!-- Row 2 -->
            <rect x="20" y="80" width="40" height="40" fill="#FF9800" rx="5" />
            <rect x="70" y="80" width="40" height="40" fill="#795548" rx="5" />
            <rect x="120" y="80" width="40" height="40" fill="#607D8B" rx="5" />
            <rect x="170" y="80" width="40" height="40" fill="#E91E63" rx="5" />
            <rect x="220" y="80" width="40" height="40" fill="#3F51B5" rx="5" />
        </svg>`,
        options: [8, 9, 10]
    }
];
