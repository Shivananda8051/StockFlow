import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustedBy from './components/TrustedBy';
import WhyUs from './components/WhyUs';
import Solutions from './components/Solutions';
import Stats from './components/Stats';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
  const [mode, setMode] = useState('stockflow');

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800">
      <Navbar mode={mode} />
      {/* Dark hero */}
      <Hero mode={mode} onModeChange={setMode} />
      {/* Light: trust bar */}
      <TrustedBy mode={mode} />
      {/* Light: "Why Us" cards */}
      <WhyUs mode={mode} />
      {/* White: interactive product tabs */}
      <Solutions mode={mode} />
      {/* Dark: horizontal stats bar */}
      <Stats mode={mode} />
      {/* Light: all features grid */}
      <Features mode={mode} />
      {/* White: testimonials row */}
      <Testimonials mode={mode} />
      {/* Light: contact form */}
      <ContactForm mode={mode} />
      {/* Dark: pricing */}
      <Pricing mode={mode} />
      {/* Dark: footer */}
      <Footer mode={mode} />
    </div>
  );
}

export default App;
