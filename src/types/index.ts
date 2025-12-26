/**
 * Type definitions for @kitstack/boosted-utils
 */

/**
 * A predicate function that takes an element and returns a boolean
 */
export type Predicate<T> = (value: T, index: number, array: T[]) => boolean;

/**
 * A mapping function that transforms an element
 */
export type Mapper<T, U> = (value: T, index: number, array: T[]) => U;

/**
 * A reducer function for accumulation
 */
export type Reducer<T, U> = (accumulator: U, currentValue: T, index: number, array: T[]) => U;

/**
 * A function that performs a side effect
 */
export type ForEachCallback<T> = (value: T, index: number, array: T[]) => void;

/**
 * Performance metrics for benchmarking
 */
export interface PerformanceMetrics {
  readonly time: number;
  readonly iterations: number;
  readonly averageTime: number;
  readonly memoryUsed?: number;
}

/**
 * Comparison result between two implementations
 */
export interface ComparisonResult {
  readonly native: PerformanceMetrics;
  readonly optimized: PerformanceMetrics;
  readonly improvement: number; // percentage improvement
  readonly faster: 'native' | 'optimized';
}

