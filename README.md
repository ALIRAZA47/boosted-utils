# @kitstack/boosted-utils

High-performance alternatives to common array operations and utilities, fully typed with TypeScript.

## Installation

```bash
npm install @kitstack/boosted-utils
```

## Quick Start

```typescript
import { fastFilter, fastMap, fastReduce } from '@kitstack/boosted-utils';

const numbers = [1, 2, 3, 4, 5];

// Filter even numbers
const evens = fastFilter(numbers, n => n % 2 === 0);
// [2, 4]

// Map to doubled values
const doubled = fastMap(numbers, n => n * 2);
// [2, 4, 6, 8, 10]

// Reduce to sum
const sum = fastReduce(numbers, (acc, n) => acc + n, 0);
// 15
```

## Features

- ⚡ **Faster** - Optimized implementations using for loops and pre-allocated arrays
- 🔒 **Type Safe** - Full TypeScript support with exported types
- 📦 **Tree Shakeable** - Import only what you need
- 🧪 **Well Tested** - Comprehensive test suite with performance benchmarks
- 📚 **Documented** - React-based interactive documentation

## API Reference

### Array Operations

#### `fastFilter<T>(array: readonly T[], predicate: Predicate<T>): T[]`

Optimized filter implementation that pre-allocates array capacity and uses a for loop.

```typescript
const numbers = [1, 2, 3, 4, 5];
const evens = fastFilter(numbers, n => n % 2 === 0);
```

#### `fastMap<T, U>(array: readonly T[], mapper: Mapper<T, U>): U[]`

Optimized map implementation that pre-allocates the result array.

```typescript
const numbers = [1, 2, 3];
const doubled = fastMap(numbers, n => n * 2);
```

#### `fastReduce<T, U>(array: readonly T[], reducer: Reducer<T, U>, initialValue: U): U`

Optimized reduce implementation using a for loop.

```typescript
const numbers = [1, 2, 3, 4];
const sum = fastReduce(numbers, (acc, n) => acc + n, 0);
```

#### `fastForEach<T>(array: readonly T[], callback: ForEachCallback<T>): void`

Optimized forEach implementation using a for loop.

```typescript
const numbers = [1, 2, 3];
fastForEach(numbers, (n, i) => console.log(n, i));
```

#### `fastFind<T>(array: readonly T[], predicate: Predicate<T>): T | undefined`

Optimized find implementation that returns the first matching element.

```typescript
const numbers = [1, 2, 3, 4, 5];
const found = fastFind(numbers, n => n > 3);
```

#### `fastFindIndex<T>(array: readonly T[], predicate: Predicate<T>): number`

Optimized findIndex implementation.

```typescript
const numbers = [1, 2, 3, 4, 5];
const index = fastFindIndex(numbers, n => n > 3);
```

#### `fastSome<T>(array: readonly T[], predicate: Predicate<T>): boolean`

Optimized some implementation that short-circuits on first match.

```typescript
const numbers = [1, 2, 3, 4, 5];
const hasEven = fastSome(numbers, n => n % 2 === 0);
```

#### `fastEvery<T>(array: readonly T[], predicate: Predicate<T>): boolean`

Optimized every implementation that short-circuits on first failure.

```typescript
const numbers = [2, 4, 6, 8];
const allEven = fastEvery(numbers, n => n % 2 === 0);
```

#### `fastFlatMap<T, U>(array: readonly T[], mapper: Mapper<T, U[]>): U[]`

Optimized flatMap implementation that combines map and flat.

```typescript
const numbers = [1, 2, 3];
const result = fastFlatMap(numbers, n => [n, n * 2]);
// [1, 2, 2, 4, 3, 6]
```

## TypeScript Types

All types are exported and can be imported:

```typescript
import type { Predicate, Mapper, Reducer, ForEachCallback } from '@kitstack/boosted-utils';

// Use types for your own functions
const myFilter: Predicate<number> = (n) => n > 5;
const myMap: Mapper<number, string> = (n) => n.toString();
```

## Performance

These implementations are optimized for performance:

- **Pre-allocated arrays** - Arrays are sized upfront when possible
- **For loops** - Native for loops are faster than array methods
- **Short-circuiting** - Operations like `some` and `every` stop early
- **No function call overhead** - Direct iteration instead of method calls

Run the test suite to see performance comparisons:

```bash
npm test
```

## Testing

```bash
# Run tests
npm test

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage
```

## Documentation

The package includes a React-based documentation component. To use it:

```typescript
import { Docs } from '@kitstack/boosted-utils/docs';

// Render in your React app
<Docs />
```

## License

MIT

