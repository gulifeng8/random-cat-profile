const { renderCat, bindEvents, CAT_PROFILE } = require('../js/profile');

// Mock the avatar module
jest.mock('../js/avatar', () => ({
  generateAvatar: jest.fn((seed) => ({
    url: `cat-avatar-${seed}`,
    style: 'cartoon',
    source: 'cartoon',
  })),
  getStyleFromSeed: jest.fn((seed) => {
    const styles = ['cartoon', 'real', 'cute', 'kitten'];
    return styles[Math.abs(seed) % styles.length];
  }),
  AVATAR_STYLES: ['cartoon', 'illustration', 'real', 'cute', 'kitten'],
}));

// Mock the names module
jest.mock('../js/names', () => ({
  generateName: jest.fn((seed) => {
    const names = ['Mochi', 'Luna', 'Tofu', 'Zeus', '小樱'];
    const num = typeof seed === 'string' ? seed.length : seed;
    return names[num % names.length];
  }),
}));

// Mock the storage module
jest.mock('../js/storage', () => ({
  saveFavorite: jest.fn(() => true),
  getFavorites: jest.fn(() => []),
  removeFavorite: jest.fn(),
}));

const { generateAvatar, getStyleFromSeed } = require('../js/avatar');
const { generateName } = require('../js/names');
const { saveFavorite, getFavorites } = require('../js/storage');

function setupDOM() {
  document.body.innerHTML = `
    <div id="cat-profile">
      <img id="cat-avatar" />
      <h2 id="cat-name"></h2>
      <span id="cat-style"></span>
      <span id="cat-seed"></span>
    </div>
    <button id="generate-btn">再来一只</button>
    <button id="favorite-btn">收藏</button>
    <div id="favorites-list"></div>
  `;
}

describe('Profile Module', () => {
  beforeEach(() => {
    setupDOM();
    jest.clearAllMocks();
  });

  describe('renderCat()', () => {
    test('updates avatar src, name, style, and seed in DOM', () => {
      renderCat('test-seed');

      const avatar = document.getElementById('cat-avatar');
      const name = document.getElementById('cat-name');
      const style = document.getElementById('cat-style');
      const seed = document.getElementById('cat-seed');

      expect(generateAvatar).toHaveBeenCalledWith('test-seed');
      expect(generateName).toHaveBeenCalledWith('test-seed');
      expect(avatar.src).toContain('cat-avatar-test-seed');
      expect(name.textContent).toBe('小樱');
      expect(style.textContent).toBeTruthy();
      expect(seed.textContent).toBe('test-seed');
    });
  });

  describe('bindEvents()', () => {
    test('generate button triggers new cat', () => {
      bindEvents();
      const btn = document.getElementById('generate-btn');
      btn.click();

      expect(generateAvatar).toHaveBeenCalled();
      expect(generateName).toHaveBeenCalled();
    });

    test('favorite button saves current cat', () => {
      renderCat('fav-test');
      bindEvents();

      const favBtn = document.getElementById('favorite-btn');
      favBtn.click();

      expect(saveFavorite).toHaveBeenCalled();
    });
  });

  describe('CAT_PROFILE', () => {
    test('generateCatSeed() returns a string', () => {
      const seed = CAT_PROFILE.generateCatSeed();
      expect(typeof seed).toBe('string');
      expect(seed.length).toBeGreaterThan(0);
    });

    test('generateCatSeed() returns unique values', () => {
      const seeds = new Set();
      for (let i = 0; i < 20; i++) {
        seeds.add(CAT_PROFILE.generateCatSeed());
      }
      expect(seeds.size).toBe(20);
    });

    test('getStyleLabel() returns readable style name', () => {
      expect(CAT_PROFILE.getStyleLabel('cartoon')).toBeTruthy();
      expect(CAT_PROFILE.getStyleLabel('illustration')).toBeTruthy();
      expect(CAT_PROFILE.getStyleLabel('kitten')).toBeTruthy();
    });
  });
});
