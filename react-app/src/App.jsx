import { useCallback, useMemo, useState } from 'react';
import { NAV_ITEMS } from './data/portfolioData';
import { useRevealAnimations, useScrollBehavior, useTheme } from './hooks/usePortfolioHooks';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Blogs from './components/Blogs';
import Volunteering from './components/Volunteering';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { ImageModal, ThanksModal } from './components/Modals';

export default function App() {
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const { isDark, toggleTheme } = useTheme();
  const { isScrolled, scrollProgress, activeSection } = useScrollBehavior(sectionIds);

  const [imageModal, setImageModal] = useState({ image: '', title: '' });
  const [thanksMessage, setThanksMessage] = useState('');

  useRevealAnimations();

  const openImageModal = useCallback((image, title) => {
    setImageModal({ image, title });
  }, []);

  const closeImageModal = useCallback(() => {
    setImageModal({ image: '', title: '' });
  }, []);

  const handleContactSuccess = useCallback((senderName) => {
    setThanksMessage(
      `Thank you for contacting me, ${senderName}! Your inquiry has been delivered to salazar.clarisse.jem.t@gmail.com.`
    );
  }, []);

  const closeThanksModal = useCallback(() => {
    setThanksMessage('');
  }, []);

  return (
    <>
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <a href="#home" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        isScrolled={isScrolled}
        activeSection={activeSection}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects onPreviewImage={openImageModal} />
        <Experience />
        <Certifications onOpenCert={openImageModal} />
        <Blogs />
        <Volunteering />
        <Contact onSubmitSuccess={handleContactSuccess} />
      </main>

      <Footer />

      <ImageModal
        image={imageModal.image}
        title={imageModal.title}
        onClose={closeImageModal}
      />

      <ThanksModal message={thanksMessage} onClose={closeThanksModal} />
    </>
  );
}
