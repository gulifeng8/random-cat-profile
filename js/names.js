/**
 * Simple seeded PRNG (mulberry32) - deterministic given a seed.
 */
function seeded(seed) {
  let s = seed | 0;
  return function () {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Cat name pools organized by style category.
 */
const STYLE_CATEGORIES = {
  japanese: ['小樱', 'Mochi', 'Yuki', 'Sakura', '大福', 'Hana', 'Neko', 'Kiriko', 'Kiki', 'Mei'],
  western: ['Whiskers', 'Luna', 'Mittens', 'Shadow', 'Ginger', 'Oreo', 'Cleo', 'Felix', 'Jasper', 'Willow'],
  chinese: ['咪咪', '花花', '团团', '汤圆', '年糕', '小鱼干', '煤球', '豆豆', '团团', '布丁'],
  food: ['Cookie', 'Pudding', 'Tofu', 'Mango', '奶茶', 'Brownie', 'Cinnamon', 'Nutmeg', 'Honey', 'Marshmallow'],
  epic: ['Zeus', 'Thor', 'Odin', '霸王', '金刚', 'Apollo', 'Athena', 'Loki', 'Hercules', 'Freya'],
};

/**
 * Generate a random cat name.
 * @param {number} [seed] - Optional seed for deterministic output.
 * @returns {string} A cat name.
 */
function generateName(seed) {
  const rng = seed !== undefined ? seeded(seed) : null;

  function random() {
    return rng !== null ? rng() : Math.random();
  }

  // Pick a category
  const categories = Object.keys(STYLE_CATEGORIES);
  const catIndex = Math.floor(random() * categories.length);
  const category = STYLE_CATEGORIES[categories[catIndex]];

  // Pick a name from that category
  const nameIndex = Math.floor(random() * category.length);
  return category[nameIndex];
}

/**
 * Get total number of names across all categories.
 * @returns {number}
 */
function getNamePool() {
  return Object.values(STYLE_CATEGORIES).reduce((sum, arr) => sum + arr.length, 0);
}

module.exports = { generateName, getNamePool, STYLE_CATEGORIES, seeded };
