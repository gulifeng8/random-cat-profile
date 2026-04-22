const { generateName, getNamePool, STYLE_CATEGORIES } = require('../js/names');
const { seeded } = require('../js/names');

describe('Names Module', () => {
  describe('generateName()', () => {
    test('returns a non-empty string', () => {
      const name = generateName();
      expect(typeof name).toBe('string');
      expect(name.length).toBeGreaterThan(0);
    });

    test('multiple calls produce different names (probabilistic)', () => {
      const names = new Set();
      for (let i = 0; i < 50; i++) {
        names.add(generateName());
      }
      // With 20+ names per category and 5 categories, 50 calls should yield >10 unique
      expect(names.size).toBeGreaterThan(10);
    });

    test('same seed returns the same name', () => {
      const name1 = generateName(42);
      const name2 = generateName(42);
      expect(name1).toBe(name2);
    });

    test('different seeds generally return different names', () => {
      const names = new Set();
      for (let i = 0; i < 50; i++) {
        names.add(generateName(i * 1000));
      }
      expect(names.size).toBeGreaterThan(10);
    });

    test('returns name from a valid style category', () => {
      const allNames = Object.values(STYLE_CATEGORIES).flat();
      for (let i = 0; i < 20; i++) {
        const name = generateName();
        expect(allNames).toContain(name);
      }
    });
  });

  describe('getNamePool()', () => {
    test('returns total count of all names', () => {
      const total = getNamePool();
      expect(total).toBeGreaterThan(20);
    });
  });

  describe('seeded()', () => {
    test('same seed produces same random sequence', () => {
      const rng1 = seeded(123);
      const rng2 = seeded(123);
      expect(rng1()).toBe(rng2());
      expect(rng1()).toBe(rng2());
    });

    test('different seeds produce different numbers', () => {
      expect(seeded(1)()).not.toBe(seeded(2)());
    });

    test('returns number between 0 and 1', () => {
      for (let i = 0; i < 100; i++) {
        const val = seeded(i)();
        expect(val).toBeGreaterThanOrEqual(0);
        expect(val).toBeLessThan(1);
      }
    });
  });
});
