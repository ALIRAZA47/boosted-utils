const Hero: React.FC = () => {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center px-4 py-2 bg-primary-50 text-primary-700 rounded-full text-sm font-medium mb-8">
          <span className="w-2 h-2 bg-primary-500 rounded-full mr-2 animate-pulse"></span>
          High-Performance Array Utilities
        </div>
        
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
          <span className="bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
            better-utils
          </span>
          <br />
          Faster Array Operations
        </h1>
        
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
          Optimized alternatives to native array methods with TypeScript support. 
          Get better performance with the same familiar API.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#installation"
            className="btn-primary text-lg px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all"
          >
            Get Started
          </a>
          <a
            href="#api"
            className="btn-secondary text-lg px-8 py-3 rounded-xl"
          >
            View API
          </a>
        </div>
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div className="card text-center">
            <div className="text-3xl mb-2">⚡</div>
            <h3 className="font-semibold text-gray-900 mb-1">Faster</h3>
            <p className="text-sm text-gray-600">Optimized implementations with for loops</p>
          </div>
          <div className="card text-center">
            <div className="text-3xl mb-2">🔒</div>
            <h3 className="font-semibold text-gray-900 mb-1">Type Safe</h3>
            <p className="text-sm text-gray-600">Full TypeScript support</p>
          </div>
          <div className="card text-center">
            <div className="text-3xl mb-2">📦</div>
            <h3 className="font-semibold text-gray-900 mb-1">Tree Shakeable</h3>
            <p className="text-sm text-gray-600">Import only what you need</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;





