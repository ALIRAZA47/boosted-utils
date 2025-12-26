/**
 * Example usage of @kitstack/boosted-utils
 * 
 * Run with: npx tsx example.ts
 */

import {
  fastFilter,
  fastMap,
  fastReduce,
  fastFind,
  fastSome,
  fastEvery,
  fastFlatMap,
} from './src/index';

// Example 1: Filter even numbers
console.log('=== Filter Example ===');
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const evens = fastFilter(numbers, n => n % 2 === 0);
console.log('Original:', numbers);
console.log('Evens:', evens);
console.log();

// Example 2: Map to doubled values
console.log('=== Map Example ===');
const doubled = fastMap(numbers, n => n * 2);
console.log('Original:', numbers);
console.log('Doubled:', doubled);
console.log();

// Example 3: Reduce to sum
console.log('=== Reduce Example ===');
const sum = fastReduce(numbers, (acc, n) => acc + n, 0);
console.log('Numbers:', numbers);
console.log('Sum:', sum);
console.log();

// Example 4: Find first number greater than 5
console.log('=== Find Example ===');
const found = fastFind(numbers, n => n > 5);
console.log('Numbers:', numbers);
console.log('First number > 5:', found);
console.log();

// Example 5: Check if any number is even
console.log('=== Some Example ===');
const hasEven = fastSome([1, 3, 5, 7, 9], n => n % 2 === 0);
const hasEven2 = fastSome([1, 2, 3, 5, 7], n => n % 2 === 0);
console.log('[1, 3, 5, 7, 9] has even:', hasEven);
console.log('[1, 2, 3, 5, 7] has even:', hasEven2);
console.log();

// Example 6: Check if all numbers are even
console.log('=== Every Example ===');
const allEven1 = fastEvery([2, 4, 6, 8], n => n % 2 === 0);
const allEven2 = fastEvery([2, 4, 5, 8], n => n % 2 === 0);
console.log('[2, 4, 6, 8] all even:', allEven1);
console.log('[2, 4, 5, 8] all even:', allEven2);
console.log();

// Example 7: FlatMap
console.log('=== FlatMap Example ===');
const flatMapped = fastFlatMap([1, 2, 3], n => [n, n * 2]);
console.log('Original:', [1, 2, 3]);
console.log('FlatMapped:', flatMapped);
console.log();

console.log('All examples completed successfully!');

