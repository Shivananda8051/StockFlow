import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeatureBar from './components/FeatureBar';
import Features from './components/Features';
import Showcase from './components/Showcase';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

function App() {
  const [mode, setMode] = useState('stockflow');

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800">
      <Navbar mode={mode} />
      <Hero mode={mode} onModeChange={setMode} />
      <FeatureBar mode={mode} />
      <Features mode={mode} />
      <Showcase mode={mode} />
      <Stats mode={mode} />
      <Testimonials />
      <Pricing mode={mode} />
      <Footer mode={mode} />
    </div>
  );
}

export default App;
