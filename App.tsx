
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SocialProof from './components/SocialProof';
import ValueProps from './components/ValueProps';
import LiveDemo from './components/LiveDemo';
import HowItWorks from './components/HowItWorks';
import Analytics from './components/Analytics';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Faq from './components/Faq';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-slate-50 text-slate-800">
      <Header />
      <main>
        <Hero />
        <SocialProof />
        <ValueProps />
        <LiveDemo />
        <HowItWorks />
        <Analytics />
        <Testimonials />
        <Pricing />
        <Faq />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
};

export default App;
