// Shapes Game - Level Data
// Shape generators, color definitions, and level configurations

const shapes = {
    circle: (color) => `<circle cx="50" cy="50" r="40" fill="${color}" />`,
    square: (color) => `<rect x="15" y="15" width="70" height="70" fill="${color}" rx="10" />`,
    triangle: (color) => `<polygon points="50,15 90,85 10,85" fill="${color}" rx="5" stroke-linejoin="round" stroke-width="5" stroke="${color}"/>`,
    star: (color) => `<polygon points="50,10 61,40 95,40 67,60 78,90 50,70 22,90 33,60 5,40 39,40" fill="${color}" stroke-linejoin="round" stroke-width="5" stroke="${color}"/>`
};

const colors = {
    red: '#FF5252',
    blue: '#448AFF',
    green: '#69F0AE',
    yellow: '#FFD740',
    purple: '#E040FB',
    orange: '#FFAB40'
};

const levels = [
    { target: { shape: 'circle', color: 'red' }, distractors: [{ shape: 'square', color: 'blue' }, { shape: 'triangle', color: 'green' }, { shape: 'star', color: 'yellow' }] },
    { target: { shape: 'square', color: 'blue' }, distractors: [{ shape: 'circle', color: 'red' }, { shape: 'triangle', color: 'orange' }, { shape: 'star', color: 'purple' }] },
    { target: { shape: 'triangle', color: 'green' }, distractors: [{ shape: 'square', color: 'yellow' }, { shape: 'circle', color: 'purple' }, { shape: 'star', color: 'red' }] },
    { target: { shape: 'star', color: 'yellow' }, distractors: [{ shape: 'circle', color: 'blue' }, { shape: 'square', color: 'green' }, { shape: 'triangle', color: 'orange' }] },
    { target: { shape: 'circle', color: 'purple' }, distractors: [{ shape: 'star', color: 'red' }, { shape: 'triangle', color: 'blue' }, { shape: 'square', color: 'green' }] },
    { target: { shape: 'square', color: 'orange' }, distractors: [{ shape: 'circle', color: 'yellow' }, { shape: 'star', color: 'purple' }, { shape: 'triangle', color: 'red' }] },
    { target: { shape: 'triangle', color: 'red' }, distractors: [{ shape: 'square', color: 'blue' }, { shape: 'circle', color: 'green' }, { shape: 'star', color: 'orange' }] },
    { target: { shape: 'star', color: 'blue' }, distractors: [{ shape: 'circle', color: 'yellow' }, { shape: 'triangle', color: 'purple' }, { shape: 'square', color: 'red' }] },
    { target: { shape: 'circle', color: 'green' }, distractors: [{ shape: 'triangle', color: 'orange' }, { shape: 'square', color: 'yellow' }, { shape: 'star', color: 'blue' }] },
    { target: { shape: 'square', color: 'purple' }, distractors: [{ shape: 'star', color: 'green' }, { shape: 'triangle', color: 'red' }, { shape: 'circle', color: 'orange' }] }
];
