import React from 'react';
import ReactDOM from 'react-dom/client';
import Docs from './Docs';

/**
 * Standalone React app for documentation
 * This can be used to create a documentation site
 */
export function renderDocsApp(element: HTMLElement) {
  const root = ReactDOM.createRoot(element);
  root.render(
    <React.StrictMode>
      <Docs />
    </React.StrictMode>
  );
}

// If running in a browser environment, auto-render
if (typeof window !== 'undefined') {
  const rootElement = document.getElementById('docs-root');
  if (rootElement) {
    renderDocsApp(rootElement);
  }
}

