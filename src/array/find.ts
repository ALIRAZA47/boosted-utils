import type { Predicate } from '../types';

/**
 * Optimized find implementation using a for loop
 * for better performance than native Array.find
 * 
 * @param array - The array to search
 * @param predicate - Function to test each element
 * @returns The first element that passes the test, or undefined
 * 
 * @example
 * ```ts
 * const numbers = [1, 2, 3, 4, 5];
 * const found = fastFind(numbers, n => n > 3);
 * // 4
 * ```
 */
export function fastFind<T>(
  array: readonly T[],
  predicate: Predicate<T>
): T | undefined {
  const length = array.length;
  
  for (let i = 0; i < length; i++) {
    if (predicate(array[i], i, array as T[])) {
      return array[i];
    }
  }
  
  return undefined;
}

/**
 * Optimized findIndex implementation using a for loop
 * 
 * @param array - The array to search
 * @param predicate - Function to test each element
 * @returns The index of the first element that passes the test, or -1
 * 
 * @example
 * ```ts
 * const numbers = [1, 2, 3, 4, 5];
 * const index = fastFindIndex(numbers, n => n > 3);
 * // 3
 * ```
 */
export function fastFindIndex<T>(
  array: readonly T[],
  predicate: Predicate<T>
): number {
  const length = array.length;
  
  for (let i = 0; i < length; i++) {
    if (predicate(array[i], i, array as T[])) {
      return i;
    }
  }
  
  return -1;
}

