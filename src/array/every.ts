import type { Predicate } from '../types';

/**
 * Optimized every implementation that short-circuits on first failure
 * 
 * @param array - The array to test
 * @param predicate - Function to test each element
 * @returns true if all elements pass the test
 * 
 * @example
 * ```ts
 * const numbers = [2, 4, 6, 8];
 * const allEven = fastEvery(numbers, n => n % 2 === 0);
 * // true
 * ```
 */
export function fastEvery<T>(
  array: readonly T[],
  predicate: Predicate<T>
): boolean {
  const length = array.length;
  
  for (let i = 0; i < length; i++) {
    if (!predicate(array[i], i, array as T[])) {
      return false;
    }
  }
  
  return true;
}

