import { describe, it, expect } from 'vitest';
import { fastReduce, fastReduceNoInit } from '../array/reduce';
import { compare } from '../utils/benchmark';

describe('fastReduce', () => {
  it('should reduce with initial value', () => {
    const numbers = [1, 2, 3, 4, 5];
    const sum = fastReduce(numbers, (acc, n) => acc + n, 0);
    expect(sum).toBe(15);
  });

  it('should handle empty arrays with initial value', () => {
    const result = fastReduce([], (acc, n) => acc + n, 10);
    expect(result).toBe(10);
  });

  it('should work with different accumulator types', () => {
    const numbers = [1, 2, 3];
    const result = fastReduce(numbers, (acc, n) => acc + n.toString(), '');
    expect(result).toBe('123');
  });

  it('should pass correct index and array to reducer', () => {
    const numbers = [10, 20, 30];
    const indices: number[] = [];
    fastReduce(numbers, (acc, n, i, arr) => {
      indices.push(i);
      expect(arr).toBe(numbers);
      return acc + n;
    }, 0);
    expect(indices).toEqual([0, 1, 2]);
  });

  it('should be faster than native reduce for large arrays', () => {
    const largeArray = Array.from({ length: 10000 }, (_, i) => i);
    
    const result = compare(
      () => largeArray.reduce((acc, n) => acc + n, 0),
      () => fastReduce(largeArray, (acc, n) => acc + n, 0),
      100
    );

    console.log('Reduce Performance Comparison:');
    console.log(`Native: ${result.native.averageTime.toFixed(4)}ms average`);
    console.log(`Optimized: ${result.optimized.averageTime.toFixed(4)}ms average`);
    console.log(`Improvement: ${result.improvement.toFixed(2)}%`);
    console.log(`Faster: ${result.faster}`);

    expect(result.faster).toBe('optimized');
  });
});

describe('fastReduceNoInit', () => {
  it('should reduce without initial value', () => {
    const numbers = [1, 2, 3, 4, 5];
    const sum = fastReduceNoInit(numbers, (acc, n) => acc + n);
    expect(sum).toBe(15);
  });

  it('should throw on empty array', () => {
    expect(() => fastReduceNoInit([], (acc, n) => acc + n)).toThrow();
  });

  it('should work with single element', () => {
    const result = fastReduceNoInit([42], (acc, n) => acc + n);
    expect(result).toBe(42);
  });
});

