import React, { useState } from 'react';
import { portfolioData } from './data/portfolioData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import SectionDivider from './components/SectionDivider';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);

  const handleContactClick = () => {
    setModalOpen(true);
  };

  return (
    <div className="portfolio-app-root min-h-screen flex flex-col relative bg-[#f2f2f2] text-[#121214] font-sans">
      {/* Floating Capsule Header */}
      <Navbar 
        navigation={portfolioData.navigation} 
        onContactClick={handleContactClick} 
      />

      {/* Main Pages Content */}
      <main>
        {/* Page 1: Hero Section */}
        <Hero 
          data={portfolioData} 
          onHireClick={handleContactClick}
        />

        {/* Page 2: Services / Specialization Section */}
        <ServicesSection 
          data={portfolioData.servicesSection}
          onServiceAction={handleContactClick}
        />

        {/* Animated Divider between Page 2 & Page 3 */}
        <SectionDivider />

        {/* Page 3: About Me Section */}
        <AboutSection 
          data={portfolioData.aboutSection}
        />
      </main>

      {/* Modern Minimal Footer */}
      <Footer
        data={portfolioData.footerSection}
        navigation={portfolioData.navigation}
        socials={portfolioData.personal.socials}
        portfolioLink={portfolioData.cta.portfolioLink}
        onContactClick={handleContactClick}
      />

      {/* Contact & Hire Modal */}
      <ContactModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
      />
    </div>
  );
}
