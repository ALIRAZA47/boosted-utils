import React, { useState, useCallback, useMemo } from 'react';
import {
  fastFilter,
  fastMap,
  fastReduce,
  fastFind,
  fastSome,
  fastEvery,
  fastFlatMap,
} from '../array';
import { compare } from '../utils/benchmark';
import type { ComparisonResult } from '../types';

interface BenchmarkState {
  running: boolean;
  result: ComparisonResult | null;
}

const Docs: React.FC = () => {
  const [benchmarkState, setBenchmarkState] = useState<Record<string, BenchmarkState>>({});

  const runBenchmark = useCallback(
    (name: string, nativeFn: () => void, optimizedFn: () => void) => {
      setBenchmarkState(prev => ({ ...prev, [name]: { running: true, result: null } }));
      
      // Use setTimeout to allow UI to update
      setTimeout(() => {
        const result = compare(nativeFn, optimizedFn, 1000);
        setBenchmarkState(prev => ({ ...prev, [name]: { running: false, result } }));
      }, 10);
    },
    []
  );

  const exampleData = useMemo(() => Array.from({ length: 10000 }, (_, i) => i), []);

  const benchmarks = [
    {
      name: 'filter',
      title: 'Filter',
      description: 'Filter even numbers from an array',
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
      title: 'Map',
      description: 'Double each number in an array',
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
      title: 'Reduce',
      description: 'Sum all numbers in an array',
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
      title: 'Find',
      description: 'Find first number greater than 5000',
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
      title: 'Some',
      description: 'Check if any number is greater than 5000',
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
      title: 'Every',
      description: 'Check if all numbers are even',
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
      title: 'FlatMap',
      description: 'Map and flatten an array',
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
    <div style={{ fontFamily: 'system-ui, -apple-system, sans-serif', padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: '#1a1a1a' }}>
          @kitstack/boosted-utils
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#666', marginBottom: '1rem' }}>
          High-performance alternatives to common array operations
        </p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <a
            href="https://www.npmjs.com/package/@kitstack/boosted-utils"
            style={{
              padding: '0.5rem 1rem',
              backgroundColor: '#007acc',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '4px',
            }}
          >
            npm
          </a>
          <a
            href="https://github.com"
            style={{
              padding: '0.5rem 1rem',
              backgroundColor: '#24292e',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '4px',
            }}
          >
            GitHub
          </a>
        </div>
      </header>

      <section style={{ marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: '#1a1a1a' }}>Installation</h2>
        <pre
          style={{
            backgroundColor: '#f5f5f5',
            padding: '1rem',
            borderRadius: '4px',
            overflow: 'auto',
            fontSize: '0.9rem',
          }}
        >
          <code>npm install @kitstack/boosted-utils</code>
        </pre>
      </section>

      <section style={{ marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: '#1a1a1a' }}>Quick Start</h2>
        <pre
          style={{
            backgroundColor: '#f5f5f5',
            padding: '1rem',
            borderRadius: '4px',
            overflow: 'auto',
            fontSize: '0.9rem',
          }}
        >
          <code>{`import { fastFilter, fastMap, fastReduce } from '@kitstack/boosted-utils';

const numbers = [1, 2, 3, 4, 5];

// Filter even numbers
const evens = fastFilter(numbers, n => n % 2 === 0);

// Map to doubled values
const doubled = fastMap(numbers, n => n * 2);

// Reduce to sum
const sum = fastReduce(numbers, (acc, n) => acc + n, 0);`}</code>
        </pre>
      </section>

      <section style={{ marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: '#1a1a1a' }}>
          API Reference & Performance
        </h2>
        <p style={{ color: '#666', marginBottom: '2rem' }}>
          Click "Run Benchmark" on any function to compare performance with native implementations.
          All benchmarks run 1000 iterations on arrays of 10,000 elements.
        </p>

        {benchmarks.map(bench => {
          const state = benchmarkState[bench.name] || { running: false, result: null };

          return (
            <div
              key={bench.name}
              style={{
                border: '1px solid #e0e0e0',
                borderRadius: '8px',
                padding: '1.5rem',
                marginBottom: '2rem',
                backgroundColor: '#fafafa',
              }}
            >
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: '#1a1a1a' }}>
                {bench.title}
              </h3>
              <p style={{ color: '#666', marginBottom: '1rem' }}>{bench.description}</p>

              <div style={{ marginBottom: '1rem' }}>
                <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem', color: '#333' }}>
                  Example
                </h4>
                <pre
                  style={{
                    backgroundColor: '#f5f5f5',
                    padding: '0.75rem',
                    borderRadius: '4px',
                    overflow: 'auto',
                    fontSize: '0.85rem',
                    marginBottom: '0.5rem',
                  }}
                >
                  <code>{bench.example.code}</code>
                </pre>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div>
                    <strong>Input:</strong>{' '}
                    <code style={{ backgroundColor: '#e8e8e8', padding: '0.2rem 0.4rem', borderRadius: '3px' }}>
                      {JSON.stringify(bench.example.input)}
                    </code>
                  </div>
                  <div>
                    <strong>Output:</strong>{' '}
                    <code style={{ backgroundColor: '#e8e8e8', padding: '0.2rem 0.4rem', borderRadius: '3px' }}>
                      {JSON.stringify(bench.example.output)}
                    </code>
                  </div>
                </div>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <button
                  onClick={() => runBenchmark(bench.name, bench.nativeFn, bench.optimizedFn)}
                  disabled={state.running}
                  style={{
                    padding: '0.5rem 1rem',
                    backgroundColor: state.running ? '#ccc' : '#007acc',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: state.running ? 'not-allowed' : 'pointer',
                    fontSize: '0.9rem',
                  }}
                >
                  {state.running ? 'Running...' : 'Run Benchmark'}
                </button>
              </div>

              {state.result && (
                <div
                  style={{
                    backgroundColor: '#fff',
                    border: '1px solid #e0e0e0',
                    borderRadius: '4px',
                    padding: '1rem',
                  }}
                >
                  <h4 style={{ fontSize: '1rem', marginBottom: '0.75rem', color: '#333' }}>
                    Performance Results
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                    <div>
                      <div style={{ fontWeight: 'bold', marginBottom: '0.25rem' }}>Native</div>
                      <div style={{ fontSize: '0.9rem', color: '#666' }}>
                        Avg: {state.result.native.averageTime.toFixed(4)}ms
                      </div>
                      <div style={{ fontSize: '0.9rem', color: '#666' }}>
                        Total: {state.result.native.time.toFixed(2)}ms
                      </div>
                    </div>
                    <div>
                      <div style={{ fontWeight: 'bold', marginBottom: '0.25rem' }}>Optimized</div>
                      <div style={{ fontSize: '0.9rem', color: '#666' }}>
                        Avg: {state.result.optimized.averageTime.toFixed(4)}ms
                      </div>
                      <div style={{ fontSize: '0.9rem', color: '#666' }}>
                        Total: {state.result.optimized.time.toFixed(2)}ms
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      padding: '0.75rem',
                      backgroundColor:
                        state.result.faster === 'optimized' ? '#e8f5e9' : '#fff3e0',
                      borderRadius: '4px',
                      border: `1px solid ${
                        state.result.faster === 'optimized' ? '#4caf50' : '#ff9800'
                      }`,
                    }}
                  >
                    <strong>
                      {state.result.faster === 'optimized' ? '✓' : '⚠'} Optimized is{' '}
                      {state.result.improvement.toFixed(2)}%{' '}
                      {state.result.faster === 'optimized' ? 'faster' : 'slower'}
                    </strong>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </section>

      <section style={{ marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: '#1a1a1a' }}>TypeScript Support</h2>
        <p style={{ color: '#666', marginBottom: '1rem' }}>
          All functions are fully typed with TypeScript. Types are exported and can be imported:
        </p>
        <pre
          style={{
            backgroundColor: '#f5f5f5',
            padding: '1rem',
            borderRadius: '4px',
            overflow: 'auto',
            fontSize: '0.9rem',
          }}
        >
          <code>{`import type { Predicate, Mapper, Reducer } from '@kitstack/boosted-utils';

// Use types for your own functions
const myFilter: Predicate<number> = (n) => n > 5;
const myMap: Mapper<number, string> = (n) => n.toString();`}</code>
        </pre>
      </section>

      <section style={{ marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: '#1a1a1a' }}>Available Functions</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li style={{ padding: '0.5rem 0', borderBottom: '1px solid #e0e0e0' }}>
            <code style={{ backgroundColor: '#e8e8e8', padding: '0.2rem 0.4rem', borderRadius: '3px' }}>
              fastFilter
            </code>{' '}
            - Optimized filter operation
          </li>
          <li style={{ padding: '0.5rem 0', borderBottom: '1px solid #e0e0e0' }}>
            <code style={{ backgroundColor: '#e8e8e8', padding: '0.2rem 0.4rem', borderRadius: '3px' }}>
              fastMap
            </code>{' '}
            - Optimized map operation
          </li>
          <li style={{ padding: '0.5rem 0', borderBottom: '1px solid #e0e0e0' }}>
            <code style={{ backgroundColor: '#e8e8e8', padding: '0.2rem 0.4rem', borderRadius: '3px' }}>
              fastReduce
            </code>{' '}
            - Optimized reduce operation
          </li>
          <li style={{ padding: '0.5rem 0', borderBottom: '1px solid #e0e0e0' }}>
            <code style={{ backgroundColor: '#e8e8e8', padding: '0.2rem 0.4rem', borderRadius: '3px' }}>
              fastForEach
            </code>{' '}
            - Optimized forEach operation
          </li>
          <li style={{ padding: '0.5rem 0', borderBottom: '1px solid #e0e0e0' }}>
            <code style={{ backgroundColor: '#e8e8e8', padding: '0.2rem 0.4rem', borderRadius: '3px' }}>
              fastFind
            </code>{' '}
            - Optimized find operation
          </li>
          <li style={{ padding: '0.5rem 0', borderBottom: '1px solid #e0e0e0' }}>
            <code style={{ backgroundColor: '#e8e8e8', padding: '0.2rem 0.4rem', borderRadius: '3px' }}>
              fastFindIndex
            </code>{' '}
            - Optimized findIndex operation
          </li>
          <li style={{ padding: '0.5rem 0', borderBottom: '1px solid #e0e0e0' }}>
            <code style={{ backgroundColor: '#e8e8e8', padding: '0.2rem 0.4rem', borderRadius: '3px' }}>
              fastSome
            </code>{' '}
            - Optimized some operation
          </li>
          <li style={{ padding: '0.5rem 0', borderBottom: '1px solid #e0e0e0' }}>
            <code style={{ backgroundColor: '#e8e8e8', padding: '0.2rem 0.4rem', borderRadius: '3px' }}>
              fastEvery
            </code>{' '}
            - Optimized every operation
          </li>
          <li style={{ padding: '0.5rem 0', borderBottom: '1px solid #e0e0e0' }}>
            <code style={{ backgroundColor: '#e8e8e8', padding: '0.2rem 0.4rem', borderRadius: '3px' }}>
              fastFlatMap
            </code>{' '}
            - Optimized flatMap operation
          </li>
        </ul>
      </section>

      <footer style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid #e0e0e0', color: '#666' }}>
        <p>MIT License - Built with TypeScript and React</p>
      </footer>
    </div>
  );
};

export default Docs;

