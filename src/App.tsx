import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

// JSON imports (100% JSON-driven contents)
import profileData from './data/profile.json';
import skillsData from './data/skills.json';
import projectsData from './data/projects.json';
import experienceData from './data/experience.json';
import educationData from './data/education.json';
import achievementsData from './data/achievements.json';
import siteConfigData from './data/siteConfig.json';

// Type definitions
import { ProfileData, SkillCategory, ProjectItem, ExperienceItem, EducationItem, AchievementItem, SiteConfig } from './types';

// Cast data elements safely
const profile = profileData as ProfileData;
const skills = skillsData as SkillCategory[];
const projects = projectsData as ProjectItem[];
const experience = experienceData as ExperienceItem[];
const education = educationData as EducationItem[];
const achievements = achievementsData as AchievementItem[];
const config = siteConfigData as SiteConfig;

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isDesktop, setIsDesktop] = useState(false);

  // Monitor scrolling metrics to guide progress indicators
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress(window.scrollY / totalScroll);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Monitor mouse movements for subtle interactive backdrop glows
  useEffect(() => {
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth > 768);
    };
    
    checkDesktop();
    window.addEventListener('resize', checkDesktop);

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('resize', checkDesktop);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Update dynamic page head title to match siteConfig JSON automatically
  useEffect(() => {
    if (config && config.siteTitle) {
      document.title = config.siteTitle;
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-white text-slate-800 font-sans selection:bg-indigo-500/10 transition-colors duration-500 selection:text-indigo-650">
      
      {/* 1. Scroll Progress Bar */}
      <div 
        className="scroll-progress" 
        style={{ transform: `scaleX(${scrollProgress})` }} 
      />

      {/* 2. Interactive Ambient Spotlight Flashlight (follows cursor on large screens) */}
      {isDesktop && (
        <div
          className="pointer-events-none fixed z-30 w-[450px] h-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-indigo-500/4 via-purple-500/4 to-cyan-500/4 blur-[90px]"
          style={{
            left: `${mousePos.x}px`,
            top: `${mousePos.y}px`
          }}
        />
      )}

      {/* 3. Floating Sticky Header Navigation */}
      <Navbar config={config} profile={profile} />

      {/* Main Structural Portfolio Modules */}
      <main className="relative z-10">
        
        {/* 4. Main Cover Introduction Banner */}
        <Hero profile={profile} />

        {/* 5. Biography & Scholarship bento card flow */}
        <About profile={profile} education={education} />

        {/* 6. Dynamic skill category grids */}
        <Skills skills={skills} />

        {/* 7. Timeline chronicle path */}
        <Experience experience={experience} education={education} achievements={achievements} />

        {/* 8. Portfolio grid filters & details panel */}
        <Projects projects={projects} />

        {/* 9. Specialized verified credentials */}
        <Achievements achievements={achievements} />

        {/* 10. Contact form validation blocks */}
        <Contact profile={profile} config={config} />

      </main>

      {/* 11. Footer details, social links copyright logs */}
      <Footer profile={profile} config={config} />

    </div>
  );
}
