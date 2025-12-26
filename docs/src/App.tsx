import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Installation from './components/Installation';
import QuickStart from './components/QuickStart';
import APIReference from './components/APIReference';
import Footer from './components/Footer';

function App() {
  const [activeSection, setActiveSection] = useState<string>('');

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />
      <main>
        <Hero />
        <Installation />
        <QuickStart />
        <APIReference />
      </main>
      <Footer />
    </div>
  );
}

export default App;





