import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ArchitectureSection } from './components/ArchitectureSection';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { SkillsMatrix } from './components/SkillsMatrix';
import { FeaturedProjects } from './components/FeaturedProjects';
import { ProductShowcase } from './components/ProductShowcase';
import { ContactFooter } from './components/ContactFooter';
import { ResumeModal } from './components/ResumeModal';

export function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-ink antialiased selection:bg-accent-soft selection:text-accent">
      <Header onOpenResumeModal={() => setIsResumeOpen(true)} />
      <main className="flex-1">
        <Hero onOpenResumeModal={() => setIsResumeOpen(true)} />
        <ArchitectureSection />
        <ExperienceTimeline />
        <SkillsMatrix />
        <FeaturedProjects />
        <ProductShowcase />
      </main>
      <ContactFooter onOpenResumeModal={() => setIsResumeOpen(true)} />
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </div>
  );
}

export default App;
