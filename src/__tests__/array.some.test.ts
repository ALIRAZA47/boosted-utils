import { describe, it, expect } from 'vitest';
import { fastSome } from '../array/some';
import { compare } from '../utils/benchmark';

describe('fastSome', () => {
  it('should return true when at least one element matches', () => {
    const numbers = [1, 2, 3, 4, 5];
    const result = fastSome(numbers, n => n % 2 === 0);
    expect(result).toBe(true);
  });

  it('should return false when no elements match', () => {
    const numbers = [1, 3, 5, 7, 9];
    const result = fastSome(numbers, n => n % 2 === 0);
    expect(result).toBe(false);
  });

  it('should short-circuit on first match', () => {
    const numbers = [1, 2, 3, 4, 5];
    let calls = 0;
    fastSome(numbers, n => {
      calls++;
      return n > 0;
    });
    expect(calls).toBe(1);
  });

  it('should be faster than native some for large arrays', () => {
    const largeArray = Array.from({ length: 10000 }, (_, i) => i);
    
    const result = compare(
      () => largeArray.some(n => n > 5000),
      () => fastSome(largeArray, n => n > 5000),
      100
    );

    console.log('Some Performance Comparison:');
    console.log(`Native: ${result.native.averageTime.toFixed(4)}ms average`);
    console.log(`Optimized: ${result.optimized.averageTime.toFixed(4)}ms average`);
    console.log(`Improvement: ${result.improvement.toFixed(2)}%`);
    console.log(`Faster: ${result.faster}`);

    expect(result.faster).toBe('optimized');
  });
});

