import type { Reducer } from '../types';

/**
 * Optimized reduce implementation using a for loop
 * for better performance than native Array.reduce
 * 
 * @param array - The array to reduce
 * @param reducer - Function to accumulate values
 * @param initialValue - Initial accumulator value
 * @returns The accumulated value
 * 
 * @example
 * ```ts
 * const numbers = [1, 2, 3, 4];
 * const sum = fastReduce(numbers, (acc, n) => acc + n, 0);
 * // 10
 * ```
 */
export function fastReduce<T, U>(
  array: readonly T[],
  reducer: Reducer<T, U>,
  initialValue: U
): U {
  const length = array.length;
  let accumulator = initialValue;
  
  for (let i = 0; i < length; i++) {
    accumulator = reducer(accumulator, array[i], i, array as T[]);
  }
  
  return accumulator;
}

/**
 * Optimized reduce without initial value (uses first element as initial)
 * 
 * @param array - The array to reduce (must be non-empty)
 * @param reducer - Function to accumulate values
 * @returns The accumulated value
 * 
 * @example
 * ```ts
 * const numbers = [1, 2, 3, 4];
 * const sum = fastReduceNoInit(numbers, (acc, n) => acc + n);
 * // 10
 * ```
 */
export function fastReduceNoInit<T>(
  array: readonly T[],
  reducer: Reducer<T, T>
): T {
  const length = array.length;
  if (length === 0) {
    throw new Error('Reduce of empty array with no initial value');
  }
  
  let accumulator = array[0];
  
  for (let i = 1; i < length; i++) {
    accumulator = reducer(accumulator, array[i], i, array as T[]);
  }
  
  return accumulator;
}

