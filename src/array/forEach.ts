import type { ForEachCallback } from '../types';

/**
 * Optimized forEach implementation using a for loop
 * for better performance than native Array.forEach
 * 
 * @param array - The array to iterate over
 * @param callback - Function to execute for each element
 * 
 * @example
 * ```ts
 * const numbers = [1, 2, 3];
 * fastForEach(numbers, (n, i) => console.log(n, i));
 * ```
 */
export function fastForEach<T>(
  array: readonly T[],
  callback: ForEachCallback<T>
): void {
  const length = array.length;
  
  for (let i = 0; i < length; i++) {
    callback(array[i], i, array as T[]);
  }
}

