import React from 'react'
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Markets from './components/Markets';
import HowItWorks from './components/HowItWorks';
import WhyNBTC from './components/WhyNBTC';
import TrustSpectrum from './components/TrustSpectrum';
import Roadmap from './components/Roadmap';
import EcosystemPartners from './components/EcosystemPartners';
import FAQ from './components/FAQ';
import CTACard from './components/CTACard';
import Footer from './components/Footer';

const App = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <Hero />
      <Features />
      <Markets />
      <HowItWorks />
      <WhyNBTC />
      <TrustSpectrum />
      <Roadmap />
      <EcosystemPartners />
      <FAQ />
      <CTACard />
      <Footer />
    </div>
  )
}

export default App
