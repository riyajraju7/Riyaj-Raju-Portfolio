import React, { useState, useEffect } from 'react';
import { portfolioData } from './data/portfolioData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import SectionDivider from './components/SectionDivider';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import ProjectDetailPage from './components/ProjectDetailPage';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';

function getCategorySlugFromHash(categories = []) {
  const hash = window.location.hash || '';
  if (!hash.startsWith('#projects/')) return null;
  const slug = hash.replace('#projects/', '').trim();
  return categories.some((c) => c.slug === slug) ? slug : null;
}

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const categories = portfolioData.projectsSection?.categories || [];
  const [activeProjectSlug, setActiveProjectSlug] = useState(() =>
    getCategorySlugFromHash(categories)
  );

  useEffect(() => {
    const handleHashChange = () => {
      const nextSlug = getCategorySlugFromHash(categories);
      setActiveProjectSlug(nextSlug);
      if (nextSlug) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [categories]);

  const handleContactClick = () => {
    setModalOpen(true);
  };

  const handleSelectCategory = (slug) => {
    setActiveProjectSlug(slug);
    window.history.pushState(null, '', `#projects/${slug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToProjects = () => {
    setActiveProjectSlug(null);
    window.history.pushState(null, '', '#projects');
    setTimeout(() => {
      const el = document.getElementById('projects');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 40);
  };

  const handleNavigateSection = (href) => {
    if (!href || !href.startsWith('#')) return;
    if (activeProjectSlug) {
      setActiveProjectSlug(null);
      window.history.pushState(null, '', href);
      const targetId = href.slice(1);
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        else window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 40);
    }
  };

  const activeCategory = categories.find((c) => c.slug === activeProjectSlug) || null;

  return (
    <div className="portfolio-app-root min-h-screen flex flex-col relative bg-[#f2f2f2] text-[#121214] font-sans">
      {/* Floating Capsule Header */}
      <Navbar
        navigation={portfolioData.navigation}
        onContactClick={handleContactClick}
        onNavigate={handleNavigateSection}
      />

      {/* Main Pages Content */}
      <main className="flex-1">
        {activeCategory ? (
          <ProjectDetailPage
            category={activeCategory}
            allCategories={categories}
            onBack={handleBackToProjects}
            onSelectCategory={handleSelectCategory}
            onContactClick={handleContactClick}
          />
        ) : (
          <>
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

            {/* Animated Divider between Page 3 & Page 4 */}
            <SectionDivider />

            {/* Page 4: Projects Section */}
            <ProjectsSection
              data={portfolioData.projectsSection}
              onSelectCategory={handleSelectCategory}
            />
          </>
        )}
      </main>

      {/* Modern Minimal Footer */}
      <Footer
        data={portfolioData.footerSection}
        navigation={portfolioData.navigation}
        socials={portfolioData.personal.socials}
        portfolioLink={portfolioData.cta.portfolioLink}
        onContactClick={handleContactClick}
        onNavigate={handleNavigateSection}
      />

      {/* Contact & Hire Modal */}
      <ContactModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
