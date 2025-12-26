import type { Mapper } from '../types';

/**
 * Optimized map implementation that pre-allocates the result array
 * and uses a for loop for better performance than native Array.map
 * 
 * @param array - The array to map over
 * @param mapper - Function to transform each element
 * @returns A new array with transformed elements
 * 
 * @example
 * ```ts
 * const numbers = [1, 2, 3];
 * const doubled = fastMap(numbers, n => n * 2);
 * // [2, 4, 6]
 * ```
 */
export function fastMap<T, U>(
  array: readonly T[],
  mapper: Mapper<T, U>
): U[] {
  const length = array.length;
  const result: U[] = new Array(length);
  
  for (let i = 0; i < length; i++) {
    result[i] = mapper(array[i], i, array as T[]);
  }
  
  return result;
}

