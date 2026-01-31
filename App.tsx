import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Promise from './components/Promise';
import Demo from './components/Demo';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Promise />
        <Demo />
        <Features />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
};

export default App;