const { saveFavorite, getFavorites, removeFavorite } = require('../js/storage');

let mockStore;

beforeEach(() => {
  mockStore = {};
  global.localStorage = {
    getItem: (key) => mockStore[key] || null,
    setItem: (key, value) => { mockStore[key] = value; },
    removeItem: (key) => { delete mockStore[key]; },
    clear: () => { mockStore = {}; },
  };
});

afterEach(() => {
  delete global.localStorage;
  mockStore = null;
});

describe('Storage Module', () => {
  describe('saveFavorite()', () => {
    test('saved cat appears in favorites', () => {
      const cat = { seed: 'cat-1', name: 'Mochi', avatar: 'url1', style: 'pixel-art' };
      saveFavorite(cat);
      const favs = getFavorites();
      expect(favs).toContainEqual(cat);
    });

    test('duplicate save does not create entry', () => {
      const cat = { seed: 'cat-dup', name: 'Luna', avatar: 'url2', style: 'adventurer' };
      saveFavorite(cat);
      saveFavorite(cat);
      const favs = getFavorites();
      expect(favs.length).toBe(1);
    });

    test('capacity limit of 50', () => {
      for (let i = 0; i < 50; i++) {
        saveFavorite({ seed: `cap-${i}`, name: `Cat${i}`, avatar: `url-${i}`, style: 'fun-emoji' });
      }
      expect(getFavorites().length).toBe(50);

      // 51st should be rejected
      const result = saveFavorite({ seed: 'cap-50', name: 'Overflow', avatar: 'url-50', style: 'fun-emoji' });
      expect(result).toBe(false);
      expect(getFavorites().length).toBe(50);
    });

    test('returns true on successful save', () => {
      const cat = { seed: 'ok-1', name: 'Tofu', avatar: 'url-ok', style: 'food' };
      const result = saveFavorite(cat);
      expect(result).toBe(true);
    });
  });

  describe('getFavorites()', () => {
    test('returns empty array when nothing saved', () => {
      const favs = getFavorites();
      expect(favs).toEqual([]);
    });

    test('returns multiple saved cats in order', () => {
      saveFavorite({ seed: 'a', name: 'A', avatar: 'ua', style: 's' });
      saveFavorite({ seed: 'b', name: 'B', avatar: 'ub', style: 's' });
      const favs = getFavorites();
      expect(favs[0].seed).toBe('a');
      expect(favs[1].seed).toBe('b');
    });
  });

  describe('removeFavorite()', () => {
    test('removing existing cat reduces favorites', () => {
      saveFavorite({ seed: 'del-1', name: 'X', avatar: 'ux', style: 's' });
      saveFavorite({ seed: 'del-2', name: 'Y', avatar: 'uy', style: 's' });
      removeFavorite('del-1');
      const favs = getFavorites();
      expect(favs.length).toBe(1);
      expect(favs[0].seed).toBe('del-2');
    });

    test('removing non-existent cat does nothing', () => {
      saveFavorite({ seed: 'keep-1', name: 'Z', avatar: 'uz', style: 's' });
      removeFavorite('nonexistent');
      expect(getFavorites().length).toBe(1);
    });
  });
});
