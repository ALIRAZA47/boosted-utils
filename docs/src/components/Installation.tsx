const Installation: React.FC = () => {
  return (
    <section id="installation" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Installation</h2>
        <p className="text-lg text-gray-600 mb-8">
          Install the package using your preferred package manager.
        </p>
        
        <div className="card bg-gray-900">
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-400 text-sm font-medium">Terminal</span>
            <button
              onClick={() => {
                navigator.clipboard.writeText('npm install @kitstack/boosted-utils');
              }}
              className="text-gray-400 hover:text-white text-sm"
            >
              Copy
            </button>
          </div>
          <code className="text-primary-400 font-mono text-sm">
            npm install @kitstack/boosted-utils
          </code>
        </div>
        
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="card bg-gray-900">
            <div className="text-gray-400 text-xs mb-2">npm</div>
            <code className="text-primary-400 font-mono text-sm">npm install @kitstack/boosted-utils</code>
          </div>
          <div className="card bg-gray-900">
            <div className="text-gray-400 text-xs mb-2">yarn</div>
            <code className="text-primary-400 font-mono text-sm">yarn add @kitstack/boosted-utils</code>
          </div>
          <div className="card bg-gray-900">
            <div className="text-gray-400 text-xs mb-2">pnpm</div>
            <code className="text-primary-400 font-mono text-sm">pnpm add @kitstack/boosted-utils</code>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Installation;

