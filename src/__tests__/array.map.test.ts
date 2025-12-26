import { describe, it, expect } from 'vitest';
import { fastMap } from '../array/map';
import { compare } from '../utils/benchmark';

describe('fastMap', () => {
  it('should map elements correctly', () => {
    const numbers = [1, 2, 3, 4, 5];
    const doubled = fastMap(numbers, n => n * 2);
    expect(doubled).toEqual([2, 4, 6, 8, 10]);
  });

  it('should handle empty arrays', () => {
    const result = fastMap([], n => n);
    expect(result).toEqual([]);
  });

  it('should transform to different types', () => {
    const numbers = [1, 2, 3];
    const strings = fastMap(numbers, n => n.toString());
    expect(strings).toEqual(['1', '2', '3']);
  });

  it('should pass correct index and array to mapper', () => {
    const numbers = [10, 20, 30];
    const indices: number[] = [];
    fastMap(numbers, (n, i, arr) => {
      indices.push(i);
      expect(arr).toBe(numbers);
      return n;
    });
    expect(indices).toEqual([0, 1, 2]);
  });

  it('should be faster than native map for large arrays', () => {
    const largeArray = Array.from({ length: 10000 }, (_, i) => i);
    
    const result = compare(
      () => largeArray.map(n => n * 2),
      () => fastMap(largeArray, n => n * 2),
      100
    );

    console.log('Map Performance Comparison:');
    console.log(`Native: ${result.native.averageTime.toFixed(4)}ms average`);
    console.log(`Optimized: ${result.optimized.averageTime.toFixed(4)}ms average`);
    console.log(`Improvement: ${result.improvement.toFixed(2)}%`);
    console.log(`Faster: ${result.faster}`);

    expect(result.faster).toBe('optimized');
  });
});

