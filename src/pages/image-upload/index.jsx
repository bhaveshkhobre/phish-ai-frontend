import React, { useEffect } from 'react';
import Header from '../../components/ui/Header';
import HeroSection from "../landing-page/components/HeroSection.jsx";
import FeaturesSection from "../landing-page/components/FeaturesSection.jsx";
import TrustSignalsSection from "../landing-page/components/TrustSignalsSection.jsx";
import CTASection from "../landing-page/components/CTASection.jsx";
import Footer from "../landing-page/components/Footer.jsx";


const LandingPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        <HeroSection />
        <FeaturesSection />
        <TrustSignalsSection />
        <CTASection />
      </main>

      <Footer />
    </div>
  );
};

export default LandingPage;