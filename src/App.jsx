import { useEffect, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import CommandPalette from './components/CommandPalette';
import BackToTop from './components/BackToTop';
import AiChatWidget from './components/AiChatWidget';
import ToastContainer from './components/Toast';
import Hero from './components/Hero';
import About from './components/About';
import BanjarScript from './components/BanjarScript';
import NiskalaMasa from './components/NiskalaMasa';
import Portfolio from './components/Portfolio';
import Prestasi from './components/Prestasi';
import CV from './components/CV';
import GithubActivity from './components/GithubActivity';
import MapSection from './components/MapSection';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [commandOpen, setCommandOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'light');
    localStorage.removeItem('jokobim-theme');
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="scroll-progress-bar" style={{ scaleX }} aria-hidden="true" />
      <Navbar onOpenCommand={() => setCommandOpen(true)} />
      <CommandPalette open={commandOpen} setOpen={setCommandOpen} />
      <main>
        <Hero />
        <About />
        <BanjarScript />
        <NiskalaMasa />
        <Portfolio />
        <Prestasi />
        <CV />
        <GithubActivity />
        <MapSection />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <AiChatWidget />
      <ToastContainer />
    </MotionConfig>
  );
}

export default App;
