import { describe, it, expect } from 'vitest';
import { fastFind, fastFindIndex } from '../array/find';
import { compare } from '../utils/benchmark';

describe('fastFind', () => {
  it('should find first matching element', () => {
    const numbers = [1, 2, 3, 4, 5];
    const found = fastFind(numbers, n => n > 3);
    expect(found).toBe(4);
  });

  it('should return undefined when no match', () => {
    const numbers = [1, 2, 3];
    const found = fastFind(numbers, n => n > 10);
    expect(found).toBeUndefined();
  });

  it('should return first match only', () => {
    const numbers = [1, 2, 3, 4, 5];
    const found = fastFind(numbers, n => n % 2 === 0);
    expect(found).toBe(2);
  });

  it('should be faster than native find for large arrays', () => {
    const largeArray = Array.from({ length: 10000 }, (_, i) => i);
    
    const result = compare(
      () => largeArray.find(n => n > 5000),
      () => fastFind(largeArray, n => n > 5000),
      100
    );

    console.log('Find Performance Comparison:');
    console.log(`Native: ${result.native.averageTime.toFixed(4)}ms average`);
    console.log(`Optimized: ${result.optimized.averageTime.toFixed(4)}ms average`);
    console.log(`Improvement: ${result.improvement.toFixed(2)}%`);
    console.log(`Faster: ${result.faster}`);

    expect(result.faster).toBe('optimized');
  });
});

describe('fastFindIndex', () => {
  it('should find index of first matching element', () => {
    const numbers = [1, 2, 3, 4, 5];
    const index = fastFindIndex(numbers, n => n > 3);
    expect(index).toBe(3);
  });

  it('should return -1 when no match', () => {
    const numbers = [1, 2, 3];
    const index = fastFindIndex(numbers, n => n > 10);
    expect(index).toBe(-1);
  });
});

