const { generateAvatar, getStyleFromSeed, AVATAR_STYLES } = require('../js/avatar');

describe('Avatar Module', () => {
  describe('generateAvatar()', () => {
    test('returns an object with url, style, and source', () => {
      const result = generateAvatar('test-seed');
      expect(result).toHaveProperty('url');
      expect(result).toHaveProperty('style');
      expect(result).toHaveProperty('source');
      expect(typeof result.url).toBe('string');
      expect(result.url.length).toBeGreaterThan(0);
    });

    test('same seed returns identical avatar', () => {
      const a1 = generateAvatar('cat-123');
      const a2 = generateAvatar('cat-123');
      expect(a1).toEqual(a2);
    });

    test('different seeds return different avatars', () => {
      const avatars = new Set();
      for (let i = 0; i < 20; i++) {
        avatars.add(generateAvatar(`seed-${i}`).url);
      }
      expect(avatars.size).toBeGreaterThan(10);
    });

    test('url contains cat image source', () => {
      for (let i = 0; i < 20; i++) {
        const url = generateAvatar(`check-${i}`).url;
        expect(url).toMatch(/robohash\.org|cataas\.com|placecats\.com|cat-avatars\.vercel\.app/);
      }
    });

    test('style is a valid cat style', () => {
      for (let i = 0; i < 20; i++) {
        const style = generateAvatar(`style-${i}`).style;
        expect(['cartoon', 'illustration', 'real', 'cute', 'kitten']).toContain(style);
      }
    });
  });

  describe('getStyleFromSeed()', () => {
    test('returns a valid cat style from any integer seed', () => {
      for (let i = 0; i < 100; i++) {
        const style = getStyleFromSeed(i);
        expect(['cartoon', 'illustration', 'real', 'cute', 'kitten']).toContain(style);
      }
    });

    test('covers all 5 styles across 0-99', () => {
      const styles = new Set();
      for (let i = 0; i < 100; i++) {
        styles.add(getStyleFromSeed(i));
      }
      expect(styles.size).toBe(5);
    });
  });
});
