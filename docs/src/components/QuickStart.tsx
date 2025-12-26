const QuickStart: React.FC = () => {
  const codeExample = `import { fastFilter, fastMap, fastReduce } from '@kitstack/boosted-utils';

const numbers = [1, 2, 3, 4, 5];

// Filter even numbers
const evens = fastFilter(numbers, n => n % 2 === 0);
// [2, 4]

// Map to doubled values
const doubled = fastMap(numbers, n => n * 2);
// [2, 4, 6, 8, 10]

// Reduce to sum
const sum = fastReduce(numbers, (acc, n) => acc + n, 0);
// 15`;

  return (
    <section id="quickstart" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Quick Start</h2>
        <p className="text-lg text-gray-600 mb-8">
          Get started with boosted-utils in just a few lines of code.
        </p>
        
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-600 text-sm font-medium">Example</span>
            <button
              onClick={() => {
                navigator.clipboard.writeText(codeExample);
              }}
              className="text-gray-400 hover:text-gray-600 text-sm"
            >
              Copy
            </button>
          </div>
          <pre className="code-block">
            <code>{codeExample}</code>
          </pre>
        </div>
        
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card">
            <h3 className="font-semibold text-gray-900 mb-2">✨ Simple API</h3>
            <p className="text-sm text-gray-600">
              Drop-in replacements for native array methods. Same API, better performance.
            </p>
          </div>
          <div className="card">
            <h3 className="font-semibold text-gray-900 mb-2">🚀 Optimized</h3>
            <p className="text-sm text-gray-600">
              Pre-allocated arrays and for loops provide significant performance improvements.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuickStart;

