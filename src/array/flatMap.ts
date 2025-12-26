import type { Mapper } from '../types';

/**
 * Optimized flatMap implementation that combines map and flat
 * 
 * @param array - The array to flatMap over
 * @param mapper - Function that returns an array for each element
 * @returns A new flattened array
 * 
 * @example
 * ```ts
 * const numbers = [1, 2, 3];
 * const result = fastFlatMap(numbers, n => [n, n * 2]);
 * // [1, 2, 2, 4, 3, 6]
 * ```
 */
export function fastFlatMap<T, U>(
  array: readonly T[],
  mapper: Mapper<T, U[]>
): U[] {
  const length = array.length;
  const result: U[] = [];
  
  for (let i = 0; i < length; i++) {
    const mapped = mapper(array[i], i, array as T[]);
    const mappedLength = mapped.length;
    for (let j = 0; j < mappedLength; j++) {
      result.push(mapped[j]);
    }
  }
  
  return result;
}

