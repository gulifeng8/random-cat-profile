const STORAGE_KEY = 'cat_profile_favorites';
const MAX_FAVORITES = 50;

/**
 * Load favorites from localStorage.
 * @returns {Array}
 */
function _load() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

/**
 * Save favorites to localStorage.
 * @param {Array} favs
 */
function _save(favs) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favs));
}

/**
 * Get all favorite cats.
 * @returns {Array}
 */
function getFavorites() {
  return _load();
}

/**
 * Save a cat to favorites.
 * @param {Object} cat - { seed, name, avatar, style }
 * @returns {boolean} true if saved, false if duplicate or at capacity
 */
function saveFavorite(cat) {
  const favs = _load();

  // Dedup by seed
  if (favs.some(f => f.seed === cat.seed)) {
    return false;
  }

  // Capacity check
  if (favs.length >= MAX_FAVORITES) {
    return false;
  }

  favs.push(cat);
  _save(favs);
  return true;
}

/**
 * Remove a cat from favorites by seed.
 * @param {string} seed
 */
function removeFavorite(seed) {
  const favs = _load().filter(f => f.seed !== seed);
  _save(favs);
}

module.exports = { saveFavorite, getFavorites, removeFavorite, STORAGE_KEY, MAX_FAVORITES };
