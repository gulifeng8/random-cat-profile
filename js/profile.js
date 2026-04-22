const { generateAvatar, getStyleFromSeed, AVATAR_STYLES } = require('./avatar');
const { generateName } = require('./names');
const { saveFavorite, getFavorites, removeFavorite } = require('./storage');

/**
 * Readable labels for avatar styles.
 */
const STYLE_LABELS = {
  'cartoon': '卡通猫',
  'illustration': '插画猫',
  'real': '真实猫',
  'cute': '可爱猫',
  'kitten': '小奶猫',
};

/**
 * Current displayed cat data.
 */
let currentCat = null;

/**
 * Generate a random hex seed.
 * @returns {string}
 */
function generateCatSeed() {
  return Math.random().toString(36).substring(2, 10);
}

/**
 * Get readable style label.
 * @param {string} style
 * @returns {string}
 */
function getStyleLabel(style) {
  return STYLE_LABELS[style] || style;
}

/**
 * Simple string hash for style selection.
 */
function hashCode(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash |= 0;
  }
  return hash;
}

/**
 * Render a cat profile in the DOM.
 * @param {string} seed
 */
function renderCat(seed) {
  const avatarData = generateAvatar(seed);
  const name = generateName(seed);
  const style = getStyleFromSeed(typeof seed === 'string' ? hashCode(seed) : seed);

  currentCat = { seed, name, avatar: avatarData.url, style };

  const avatarEl = document.getElementById('cat-avatar');
  const nameEl = document.getElementById('cat-name');
  const styleEl = document.getElementById('cat-style');
  const seedEl = document.getElementById('cat-seed');

  if (avatarEl) avatarEl.src = avatarData.url;
  if (nameEl) nameEl.textContent = name;
  if (styleEl) styleEl.textContent = getStyleLabel(style);
  if (seedEl) seedEl.textContent = seed;
}

/**
 * Bind DOM event handlers.
 */
function bindEvents() {
  const genBtn = document.getElementById('generate-btn');
  const favBtn = document.getElementById('favorite-btn');
  const favList = document.getElementById('favorites-list');

  if (genBtn) {
    genBtn.addEventListener('click', () => {
      renderCat(generateCatSeed());
    });
  }

  if (favBtn) {
    favBtn.addEventListener('click', () => {
      if (currentCat) {
        saveFavorite(currentCat);
        renderFavorites();
      }
    });
  }
}

/**
 * Render the favorites list.
 */
function renderFavorites() {
  const favs = getFavorites();
  const list = document.getElementById('favorites-list');
  if (!list) return;

  list.innerHTML = '';
  favs.forEach(cat => {
    const item = document.createElement('div');
    item.className = 'fav-item';
    item.innerHTML = `
      <img src="${cat.avatar}" alt="${cat.name}" />
      <span class="fav-name">${cat.name}</span>
      <button class="fav-remove" data-seed="${cat.seed}">&times;</button>
    `;
    list.appendChild(item);
  });

  // Bind remove buttons
  list.querySelectorAll('.fav-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      removeFavorite(btn.dataset.seed);
      renderFavorites();
    });
  });
}

/**
 * Initialize the profile page.
 */
function init() {
  renderCat(generateCatSeed());
  bindEvents();
  renderFavorites();
}

const CAT_PROFILE = {
  generateCatSeed,
  getStyleLabel,
  renderCat,
  bindEvents,
  renderFavorites,
  init,
};

module.exports = { renderCat, bindEvents, renderFavorites, init, CAT_PROFILE };
