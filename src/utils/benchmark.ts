import type { PerformanceMetrics, ComparisonResult } from '../types';

// Polyfill for performance.now() in Node.js environments
const getPerformanceNow = (): number => {
  if (typeof performance !== 'undefined' && performance.now) {
    return performance.now();
  }
  // Fallback for Node.js < 15
  if (typeof process !== 'undefined' && process.hrtime) {
    const [seconds, nanoseconds] = process.hrtime();
    return seconds * 1000 + nanoseconds / 1000000;
  }
  // Last resort fallback
  return Date.now();
};

/**
 * Benchmark a function and return performance metrics
 * 
 * @param fn - Function to benchmark
 * @param iterations - Number of iterations to run
 * @returns Performance metrics
 */
export function benchmark(
  fn: () => void,
  iterations: number = 1000
): PerformanceMetrics {
  const start = getPerformanceNow();
  const startMemory = (globalThis as any).performance?.memory?.usedJSHeapSize;
  
  for (let i = 0; i < iterations; i++) {
    fn();
  }
  
  const end = getPerformanceNow();
  const endMemory = (globalThis as any).performance?.memory?.usedJSHeapSize;
  const time = end - start;
  
  return {
    time,
    iterations,
    averageTime: time / iterations,
    memoryUsed: endMemory && startMemory ? endMemory - startMemory : undefined,
  };
}

/**
 * Compare two implementations and return comparison results
 * 
 * @param nativeFn - Native implementation
 * @param optimizedFn - Optimized implementation
 * @param iterations - Number of iterations
 * @returns Comparison result
 */
export function compare(
  nativeFn: () => void,
  optimizedFn: () => void,
  iterations: number = 1000
): ComparisonResult {
  const nativeMetrics = benchmark(nativeFn, iterations);
  const optimizedMetrics = benchmark(optimizedFn, iterations);
  
  const improvement = ((nativeMetrics.averageTime - optimizedMetrics.averageTime) / nativeMetrics.averageTime) * 100;
  const faster = improvement > 0 ? 'optimized' : 'native';
  
  return {
    native: nativeMetrics,
    optimized: optimizedMetrics,
    improvement: Math.abs(improvement),
    faster,
  };
}
