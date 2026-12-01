import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import Navbar from '../components/Navbar';
import ScrollProgress from '../components/ScrollProgress';
import CustomCursor from '../components/CustomCursor';
import BackToTop from '../components/BackToTop';
import ProjectModal from '../components/ProjectModal';
import Footer from '../components/Footer';
import HeroSection from '../sections/HeroSection';
import AboutSection from '../sections/AboutSection';
import SkillsSection from '../sections/SkillsSection';
import ProjectsSection from '../sections/ProjectsSection';
import GitHubSection from '../sections/GitHubSection';
import EducationSection from '../sections/EducationSection';
import JourneySection from '../sections/JourneySection';
import ContactSection from '../sections/ContactSection';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { useTheme } from '../hooks/useTheme';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function HomePage() {
  const { theme, toggleTheme } = useTheme();
  const { profile, githubData, projects, loading } = usePortfolioData();
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <MotionConfig reducedMotion="user">
      <Helmet>
        <title>{PERSONAL_INFO.displayName} | Full Stack Developer &amp; AI/ML Engineer</title>
        <meta
          name="description"
          content={`${PERSONAL_INFO.fullName} — Full Stack Developer, Software Developer, Machine Learning Intern, and MCA Student at NIE Mysuru.`}
        />
        <meta property="og:title" content={`${PERSONAL_INFO.displayName} — Developer Portfolio`} />
        <meta property="og:description" content={PERSONAL_INFO.tagline} />
        <meta property="og:type" content="website" />
      </Helmet>

      <ScrollProgress />
      <CustomCursor />
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main>
        <HeroSection profile={profile} />
        <AboutSection profile={profile} projectsCount={projects.length} />
        <SkillsSection />
        <ProjectsSection
          projects={projects}
          loading={loading}
          onSelectProject={setSelectedProject}
        />
        <GitHubSection
          profile={profile}
          githubData={githubData}
          loading={loading}
        />
        <EducationSection />
        <JourneySection />
        <ContactSection />
      </main>

      <Footer />
      <BackToTop />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </MotionConfig>
  );
}
