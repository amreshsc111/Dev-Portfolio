import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { EducationSection } from '@/components/sections/EducationSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { AnimatedBackground } from '@/components/ui/AnimatedBackground';
import { useScrollSpy } from '@/hooks/UseScrollSpy';
import { portfolioConfig } from '@/config/portfolio.config';
import type { Section } from '@/types/portfolio.types';
import '@/styles/animations.css';

const sections: Section[] = ['about', 'experience', 'skills', 'projects', 'education', 'contact'];

const App: React.FC = () => {
  const activeSection = useScrollSpy(sections);
  const [darkMode, setDarkMode] = useState(true); // Default to dark mode

  useEffect(() => {
    // Check for saved dark mode preference, default to true (dark mode)
    const savedDarkMode = localStorage.getItem('darkMode');
    setDarkMode(savedDarkMode === null ? true : savedDarkMode === 'true');
  }, []);

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem('darkMode', newDarkMode.toString());
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' : 'bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50'} relative transition-colors duration-300`}>
      <AnimatedBackground />

      <div className="relative z-10">
        <Navbar
          name={portfolioConfig.name}
          activeSection={activeSection}
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
        />

        <main>
          <HeroSection
            name={portfolioConfig.name}
            title={portfolioConfig.title}
            description={portfolioConfig.description}
            social={portfolioConfig.social}
            darkMode={darkMode}
          />

          <AboutSection
            about={portfolioConfig.about}
            darkMode={darkMode}
          />

          <ExperienceSection
            experience={portfolioConfig.experience}
            darkMode={darkMode}
          />

          <SkillsSection
            skills={portfolioConfig.skills}
            darkMode={darkMode}
          />

          <ProjectsSection
            projects={portfolioConfig.projects}
            darkMode={darkMode}
          />

          <EducationSection
            education={portfolioConfig.education}
            darkMode={darkMode}
          />

          <ContactSection
            email={portfolioConfig.email}
            darkMode={darkMode}
          />
        </main>

        <Footer
          name={portfolioConfig.name}
          darkMode={darkMode}
        />
      </div>
    </div>
  );
};

export default App;