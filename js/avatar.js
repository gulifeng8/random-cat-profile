/**
 * All cat avatar sources - every source returns actual cat images.
 */
const AVATAR_SOURCES = [
  {
    key: 'cartoon',
    label: '卡通猫',
    url: (seed) => `https://robohash.org/${encodeURIComponent(seed)}?set=set4&size=300x300`,
  },
  {
    key: 'illustration',
    label: '插画猫',
    url: (seed) => `https://cat-avatars.vercel.app/api/cat?name=${encodeURIComponent(seed)}`,
  },
  {
    key: 'real',
    label: '真实猫',
    url: (seed) => `https://cataas.com/cat?width=300&height=300&t=${encodeURIComponent(seed)}`,
  },
  {
    key: 'cute',
    label: '可爱猫',
    url: (seed) => `https://placecats.com/${Math.abs(simpleHash(seed)) % 200 + 200}/${Math.abs(simpleHash(seed)) % 200 + 200}`,
  },
  {
    key: 'kitten',
    label: '小奶猫',
    url: (seed) => `https://placecats.com/millie/${Math.abs(simpleHash(seed)) % 200 + 200}/${Math.abs(simpleHash(seed)) % 200 + 200}`,
  },
];

function simpleHash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash |= 0;
  }
  return hash;
}

const { seeded } = require('./names');

/**
 * Generate a cat avatar URL based on seed.
 * Every source returns an actual cat image.
 * @param {string|number} seed
 * @returns {{ url: string, style: string, source: string }}
 */
function generateAvatar(seed) {
  const numSeed = typeof seed === 'string' ? simpleHash(seed) : seed;
  const source = AVATAR_SOURCES[Math.abs(numSeed) % AVATAR_SOURCES.length];
  return {
    url: source.url(seed),
    style: source.key,
    source: source.key
  };
}

/**
 * Get style from seed.
 * @param {string|number} seed
 * @returns {string}
 */
function getStyleFromSeed(seed) {
  const numSeed = typeof seed === 'string' ? simpleHash(seed) : seed;
  return AVATAR_SOURCES[Math.abs(numSeed) % AVATAR_SOURCES.length].key;
}

module.exports = { generateAvatar, getStyleFromSeed, AVATAR_STYLES: ['cartoon', 'illustration', 'real', 'cute', 'kitten'], simpleHash };
