import { describe, it, expect } from 'vitest';
import { fastFlatMap } from '../array/flatMap';
import { compare } from '../utils/benchmark';

describe('fastFlatMap', () => {
  it('should flatMap correctly', () => {
    const numbers = [1, 2, 3];
    const result = fastFlatMap(numbers, n => [n, n * 2]);
    expect(result).toEqual([1, 2, 2, 4, 3, 6]);
  });

  it('should handle empty arrays', () => {
    const result = fastFlatMap([], n => [n]);
    expect(result).toEqual([]);
  });

  it('should handle empty mapped arrays', () => {
    const numbers = [1, 2, 3];
    const result = fastFlatMap(numbers, () => []);
    expect(result).toEqual([]);
  });

  it('should be faster than native flatMap for large arrays', () => {
    const largeArray = Array.from({ length: 1000 }, (_, i) => i);
    
    const result = compare(
      () => largeArray.flatMap(n => [n, n * 2]),
      () => fastFlatMap(largeArray, n => [n, n * 2]),
      100
    );

    console.log('FlatMap Performance Comparison:');
    console.log(`Native: ${result.native.averageTime.toFixed(4)}ms average`);
    console.log(`Optimized: ${result.optimized.averageTime.toFixed(4)}ms average`);
    console.log(`Improvement: ${result.improvement.toFixed(2)}%`);
    console.log(`Faster: ${result.faster}`);

    expect(result.faster).toBe('optimized');
  });
});

