import type { Predicate } from '../types';

/**
 * Optimized filter implementation that pre-allocates array capacity
 * and uses a for loop for better performance than native Array.filter
 * 
 * @param array - The array to filter
 * @param predicate - Function to test each element
 * @returns A new array with elements that pass the test
 * 
 * @example
 * ```ts
 * const numbers = [1, 2, 3, 4, 5];
 * const evens = fastFilter(numbers, n => n % 2 === 0);
 * // [2, 4]
 * ```
 */
export function fastFilter<T>(
  array: readonly T[],
  predicate: Predicate<T>
): T[] {
  const length = array.length;
  const result: T[] = [];
  result.length = length; // Pre-allocate capacity
  
  let resultIndex = 0;
  
  for (let i = 0; i < length; i++) {
    if (predicate(array[i], i, array as T[])) {
      result[resultIndex++] = array[i];
    }
  }
  
  result.length = resultIndex; // Trim to actual size
  return result;
}

