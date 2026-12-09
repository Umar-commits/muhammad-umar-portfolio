import { useCallback, useState, type ReactNode } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { type Project, type SectionId } from './data/portfolio';
import { SmoothScrollProvider } from './hooks/smoothScroll';
import CustomCursor from './components/CustomCursor';
import OpeningSequence from './components/OpeningSequence';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ContinueWatching from './components/ContinueWatching';
import Scene from './components/Scene';
import About from './components/About';
import Originals from './components/Originals';
import Services from './components/Services';
import Testimonial from './components/Testimonial';
import FinalCTA from './components/FinalCTA';
import ProjectModal from './components/ProjectModal';
import { EASE } from './components/fx';

type Stage = 'opening' | 'home';
const sectionOrder: SectionId[] = ['about', 'originals', 'services', 'testimonial'];

export default function App() {
  return <SmoothScrollProvider><PortfolioSeries /></SmoothScrollProvider>;
}

function PortfolioSeries() {
  const [stage, setStage] = useState<Stage>('opening');
  const [project, setProject] = useState<Project | null>(null);
  const closeProject = useCallback(() => setProject(null), []);

  const sections: Record<SectionId, ReactNode> = {
    about: <About />,
    originals: <Originals onOpen={setProject} />,
    services: <Services />,
    testimonial: <Testimonial />,
  };

  return (
    <LayoutGroup>
      <div className="grain" aria-hidden />
      <CustomCursor />
      <AnimatePresence>
        {stage === 'opening' && <OpeningSequence key="opening" onDone={() => setStage('home')} />}
      </AnimatePresence>
      {stage === 'home' && (
        <motion.div initial={{ opacity: 0, scale: 1.02, filter: 'blur(8px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} transition={{ duration: 0.9, ease: EASE }}>
          <Navbar order={sectionOrder} />
          <main>
            <Hero onPlay={() => setStage('opening')} onResume={() => undefined} profileId="main" />
            <ContinueWatching order={sectionOrder} />
            {sectionOrder.map((id) => (
              <Scene key={id} id={id} className={id === 'originals' ? '!py-0 sm:!py-0' : ''}>
                {sections[id]}
              </Scene>
            ))}
            <FinalCTA onReplay={() => setStage('opening')} />
          </main>
        </motion.div>
      )}
      <AnimatePresence>
        {project && <ProjectModal key="project" project={project} onClose={closeProject} onSwitch={setProject} />}
      </AnimatePresence>
    </LayoutGroup>
  );
}
