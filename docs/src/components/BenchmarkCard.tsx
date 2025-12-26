import { useState, useCallback } from 'react';
import { compare } from '@kitstack/boosted-utils';
import type { ComparisonResult } from '@kitstack/boosted-utils';

interface BenchmarkCardProps {
  title: string;
  description: string;
  example: {
    input: any[];
    output: any;
    code: string;
  };
  nativeFn: () => void;
  optimizedFn: () => void;
}

const BenchmarkCard: React.FC<BenchmarkCardProps> = ({
  title,
  description,
  example,
  nativeFn,
  optimizedFn,
}) => {
  const [benchmarkState, setBenchmarkState] = useState<{
    running: boolean;
    result: ComparisonResult | null;
  }>({ running: false, result: null });

  const runBenchmark = useCallback(() => {
    setBenchmarkState({ running: true, result: null });
    
    setTimeout(() => {
      const result = compare(nativeFn, optimizedFn, 1000);
      setBenchmarkState({ running: false, result });
    }, 10);
  }, [nativeFn, optimizedFn]);

  const result = benchmarkState.result;

  return (
    <div className="card hover:shadow-lg transition-all">
      <div className="mb-4">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>

      <div className="mb-4">
        <h4 className="text-sm font-semibold text-gray-700 mb-2">Example</h4>
        <div className="bg-gray-50 rounded-lg p-3 mb-2">
          <code className="text-sm text-gray-800 font-mono">{example.code}</code>
        </div>
        <div className="flex gap-4 text-sm">
          <div>
            <span className="text-gray-500">Input: </span>
            <code className="text-gray-800 font-mono bg-gray-100 px-2 py-1 rounded">
              {JSON.stringify(example.input)}
            </code>
          </div>
          <div>
            <span className="text-gray-500">Output: </span>
            <code className="text-gray-800 font-mono bg-gray-100 px-2 py-1 rounded">
              {JSON.stringify(example.output)}
            </code>
          </div>
        </div>
      </div>

      <button
        onClick={runBenchmark}
        disabled={benchmarkState.running}
        className="btn-primary w-full mb-4 disabled:opacity-50"
      >
        {benchmarkState.running ? (
          <span className="flex items-center justify-center">
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Running Benchmark...
          </span>
        ) : (
          'Run Benchmark'
        )}
      </button>

      {result && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="text-sm font-semibold text-red-900 mb-1">Native</div>
              <div className="text-2xl font-bold text-red-700">
                {result.native.averageTime.toFixed(4)}ms
              </div>
              <div className="text-xs text-red-600 mt-1">
                Total: {result.native.time.toFixed(2)}ms
              </div>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="text-sm font-semibold text-green-900 mb-1">Optimized</div>
              <div className="text-2xl font-bold text-green-700">
                {result.optimized.averageTime.toFixed(4)}ms
              </div>
              <div className="text-xs text-green-600 mt-1">
                Total: {result.optimized.time.toFixed(2)}ms
              </div>
            </div>
          </div>

          <div className="relative bg-gray-200 rounded-full h-4 overflow-hidden">
            <div
              className={`absolute top-0 left-0 h-full ${
                result.faster === 'optimized' ? 'bg-green-500' : 'bg-red-500'
              }`}
              style={{
                width: `${Math.min(100, (result.optimized.averageTime / result.native.averageTime) * 100)}%`,
              }}
            />
          </div>

          <div
            className={`rounded-lg p-4 ${
              result.faster === 'optimized'
                ? 'bg-green-50 border border-green-200'
                : 'bg-yellow-50 border border-yellow-200'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="text-2xl">
                {result.faster === 'optimized' ? '⚡' : '⚠️'}
              </span>
              <div>
                <div className="font-semibold text-gray-900">
                  Optimized is {result.improvement.toFixed(2)}%{' '}
                  {result.faster === 'optimized' ? 'faster' : 'slower'}
                </div>
                <div className="text-sm text-gray-600">
                  Based on 1000 iterations with 10,000 elements
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BenchmarkCard;

