import { useMemo } from 'react';
import BenchmarkCard from './BenchmarkCard';
import {
  fastFilter,
  fastMap,
  fastReduce,
  fastFind,
  fastSome,
  fastEvery,
  fastFlatMap,
} from '@kitstack/boosted-utils';

const APIReference: React.FC = () => {
  const exampleData = useMemo(() => Array.from({ length: 10000 }, (_, i) => i), []);

  const benchmarks = [
    {
      name: 'filter',
      title: 'fastFilter',
      description: 'Filter elements from an array using a predicate function',
      nativeFn: () => exampleData.filter(n => n % 2 === 0),
      optimizedFn: () => fastFilter(exampleData, n => n % 2 === 0),
      example: {
        input: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        output: fastFilter([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], n => n % 2 === 0),
        code: `fastFilter([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], n => n % 2 === 0)`,
      },
    },
    {
      name: 'map',
      title: 'fastMap',
      description: 'Transform each element of an array',
      nativeFn: () => exampleData.map(n => n * 2),
      optimizedFn: () => fastMap(exampleData, n => n * 2),
      example: {
        input: [1, 2, 3, 4, 5],
        output: fastMap([1, 2, 3, 4, 5], n => n * 2),
        code: `fastMap([1, 2, 3, 4, 5], n => n * 2)`,
      },
    },
    {
      name: 'reduce',
      title: 'fastReduce',
      description: 'Reduce an array to a single value',
      nativeFn: () => exampleData.reduce((acc, n) => acc + n, 0),
      optimizedFn: () => fastReduce(exampleData, (acc, n) => acc + n, 0),
      example: {
        input: [1, 2, 3, 4, 5],
        output: fastReduce([1, 2, 3, 4, 5], (acc, n) => acc + n, 0),
        code: `fastReduce([1, 2, 3, 4, 5], (acc, n) => acc + n, 0)`,
      },
    },
    {
      name: 'find',
      title: 'fastFind',
      description: 'Find the first element that matches a predicate',
      nativeFn: () => exampleData.find(n => n > 5000),
      optimizedFn: () => fastFind(exampleData, n => n > 5000),
      example: {
        input: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        output: fastFind([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], n => n > 5),
        code: `fastFind([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], n => n > 5)`,
      },
    },
    {
      name: 'some',
      title: 'fastSome',
      description: 'Check if at least one element matches a predicate',
      nativeFn: () => exampleData.some(n => n > 5000),
      optimizedFn: () => fastSome(exampleData, n => n > 5000),
      example: {
        input: [1, 2, 3, 4, 5],
        output: fastSome([1, 2, 3, 4, 5], n => n % 2 === 0),
        code: `fastSome([1, 2, 3, 4, 5], n => n % 2 === 0)`,
      },
    },
    {
      name: 'every',
      title: 'fastEvery',
      description: 'Check if all elements match a predicate',
      nativeFn: () => {
        const evens = Array.from({ length: 10000 }, (_, i) => i * 2);
        return evens.every(n => n % 2 === 0);
      },
      optimizedFn: () => {
        const evens = Array.from({ length: 10000 }, (_, i) => i * 2);
        return fastEvery(evens, n => n % 2 === 0);
      },
      example: {
        input: [2, 4, 6, 8, 10],
        output: fastEvery([2, 4, 6, 8, 10], n => n % 2 === 0),
        code: `fastEvery([2, 4, 6, 8, 10], n => n % 2 === 0)`,
      },
    },
    {
      name: 'flatMap',
      title: 'fastFlatMap',
      description: 'Map and flatten an array in one operation',
      nativeFn: () => {
        const small = Array.from({ length: 1000 }, (_, i) => i);
        return small.flatMap(n => [n, n * 2]);
      },
      optimizedFn: () => {
        const small = Array.from({ length: 1000 }, (_, i) => i);
        return fastFlatMap(small, n => [n, n * 2]);
      },
      example: {
        input: [1, 2, 3],
        output: fastFlatMap([1, 2, 3], n => [n, n * 2]),
        code: `fastFlatMap([1, 2, 3], n => [n, n * 2])`,
      },
    },
  ];

  return (
    <section id="api" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">API Reference</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore all available functions with interactive examples and performance benchmarks.
            Click "Run Benchmark" to compare with native implementations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {benchmarks.map((bench) => (
            <BenchmarkCard key={bench.name} {...bench} />
          ))}
        </div>

        <div className="mt-12 card bg-gradient-to-br from-primary-50 to-primary-100 border-primary-200">
          <h3 className="text-xl font-bold text-gray-900 mb-3">TypeScript Support</h3>
          <p className="text-gray-700 mb-4">
            All functions are fully typed with TypeScript. Import types for your own functions:
          </p>
          <div className="bg-gray-900 rounded-lg p-4">
            <code className="text-primary-400 font-mono text-sm">
              {`import type { Predicate, Mapper, Reducer } from '@kitstack/boosted-utils';`}
            </code>
          </div>
        </div>
      </div>
    </section>
  );
};

export default APIReference;

