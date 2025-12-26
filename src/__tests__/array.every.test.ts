import { describe, it, expect } from 'vitest';
import { fastEvery } from '../array/every';
import { compare } from '../utils/benchmark';

describe('fastEvery', () => {
  it('should return true when all elements match', () => {
    const numbers = [2, 4, 6, 8, 10];
    const result = fastEvery(numbers, n => n % 2 === 0);
    expect(result).toBe(true);
  });

  it('should return false when at least one element does not match', () => {
    const numbers = [2, 4, 5, 8, 10];
    const result = fastEvery(numbers, n => n % 2 === 0);
    expect(result).toBe(false);
  });

  it('should short-circuit on first failure', () => {
    const numbers = [2, 3, 4, 5, 6];
    let calls = 0;
    fastEvery(numbers, n => {
      calls++;
      return n % 2 === 0;
    });
    expect(calls).toBe(2);
  });

  it('should be faster than native every for large arrays', () => {
    const largeArray = Array.from({ length: 10000 }, (_, i) => i * 2);
    
    const result = compare(
      () => largeArray.every(n => n % 2 === 0),
      () => fastEvery(largeArray, n => n % 2 === 0),
      100
    );

    console.log('Every Performance Comparison:');
    console.log(`Native: ${result.native.averageTime.toFixed(4)}ms average`);
    console.log(`Optimized: ${result.optimized.averageTime.toFixed(4)}ms average`);
    console.log(`Improvement: ${result.improvement.toFixed(2)}%`);
    console.log(`Faster: ${result.faster}`);

    expect(result.faster).toBe('optimized');
  });
});

