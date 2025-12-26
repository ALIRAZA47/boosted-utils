const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-4">boosted-utils</h3>
            <p className="text-sm text-gray-400">
              High-performance alternatives to common array operations with TypeScript support.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#installation" className="hover:text-white transition-colors">
                  Installation
                </a>
              </li>
              <li>
                <a href="#quickstart" className="hover:text-white transition-colors">
                  Quick Start
                </a>
              </li>
              <li>
                <a href="#api" className="hover:text-white transition-colors">
                  API Reference
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://www.npmjs.com/package/@kitstack/boosted-utils"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  npm Package
                </a>
              </li>
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
          <p>MIT License © {new Date().getFullYear()} @kitstack/boosted-utils</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

