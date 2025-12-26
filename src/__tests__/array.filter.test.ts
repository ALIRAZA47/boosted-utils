import { describe, it, expect } from 'vitest';
import { fastFilter } from '../array/filter';
import { compare } from '../utils/benchmark';

describe('fastFilter', () => {
  it('should filter elements correctly', () => {
    const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const evens = fastFilter(numbers, n => n % 2 === 0);
    expect(evens).toEqual([2, 4, 6, 8, 10]);
  });

  it('should handle empty arrays', () => {
    const result = fastFilter([], () => true);
    expect(result).toEqual([]);
  });

  it('should handle all elements filtered out', () => {
    const numbers = [1, 3, 5, 7, 9];
    const evens = fastFilter(numbers, n => n % 2 === 0);
    expect(evens).toEqual([]);
  });

  it('should pass correct index and array to predicate', () => {
    const numbers = [10, 20, 30];
    const indices: number[] = [];
    fastFilter(numbers, (n, i, arr) => {
      indices.push(i);
      expect(arr).toBe(numbers);
      return true;
    });
    expect(indices).toEqual([0, 1, 2]);
  });

  it('should be faster than native filter for large arrays', () => {
    const largeArray = Array.from({ length: 10000 }, (_, i) => i);
    
    const result = compare(
      () => largeArray.filter(n => n % 2 === 0),
      () => fastFilter(largeArray, n => n % 2 === 0),
      100
    );

    // Log the comparison for documentation
    console.log('Filter Performance Comparison:');
    console.log(`Native: ${result.native.averageTime.toFixed(4)}ms average`);
    console.log(`Optimized: ${result.optimized.averageTime.toFixed(4)}ms average`);
    console.log(`Improvement: ${result.improvement.toFixed(2)}%`);
    console.log(`Faster: ${result.faster}`);

    // The optimized version should be faster or at least comparable
    expect(result.faster).toBe('optimized');
  });
});

