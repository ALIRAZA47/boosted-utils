import type { Predicate } from '../types';

/**
 * Optimized some implementation that short-circuits on first match
 * 
 * @param array - The array to test
 * @param predicate - Function to test each element
 * @returns true if at least one element passes the test
 * 
 * @example
 * ```ts
 * const numbers = [1, 2, 3, 4, 5];
 * const hasEven = fastSome(numbers, n => n % 2 === 0);
 * // true
 * ```
 */
export function fastSome<T>(
  array: readonly T[],
  predicate: Predicate<T>
): boolean {
  const length = array.length;
  
  for (let i = 0; i < length; i++) {
    if (predicate(array[i], i, array as T[])) {
      return true;
    }
  }
  
  return false;
}

