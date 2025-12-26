import { describe, it, expect } from 'vitest';
import { fastForEach } from '../array/forEach';
import { compare } from '../utils/benchmark';

describe('fastForEach', () => {
  it('should iterate over all elements', () => {
    const numbers = [1, 2, 3, 4, 5];
    const result: number[] = [];
    fastForEach(numbers, n => result.push(n));
    expect(result).toEqual([1, 2, 3, 4, 5]);
  });

  it('should handle empty arrays', () => {
    let called = false;
    fastForEach([], () => {
      called = true;
    });
    expect(called).toBe(false);
  });

  it('should pass correct index and array to callback', () => {
    const numbers = [10, 20, 30];
    const indices: number[] = [];
    fastForEach(numbers, (n, i, arr) => {
      indices.push(i);
      expect(arr).toBe(numbers);
    });
    expect(indices).toEqual([0, 1, 2]);
  });

  it('should be faster than native forEach for large arrays', () => {
    const largeArray = Array.from({ length: 10000 }, (_, i) => i);
    let sum1 = 0;
    let sum2 = 0;
    
    const result = compare(
      () => largeArray.forEach(n => { sum1 += n; }),
      () => fastForEach(largeArray, n => { sum2 += n; }),
      100
    );

    console.log('ForEach Performance Comparison:');
    console.log(`Native: ${result.native.averageTime.toFixed(4)}ms average`);
    console.log(`Optimized: ${result.optimized.averageTime.toFixed(4)}ms average`);
    console.log(`Improvement: ${result.improvement.toFixed(2)}%`);
    console.log(`Faster: ${result.faster}`);

    expect(result.faster).toBe('optimized');
  });
});

