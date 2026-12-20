import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { SideTOC } from './components/SideTOC';
import { Hero } from './components/Hero';
import { TechStack } from './components/TechStack';
import { Services } from './components/Services';
import { Offres } from './components/MotionDemo';
import { Method } from './components/Method';
import { Realisations } from './components/Realisations';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Ambient } from './components/fx/Ambient';
import { GooliAssistant } from './components/gooli/GooliAssistant';
import { APropos } from './pages/APropos';
import { ServicesPage } from './pages/Services';

function HomePage() {
  useEffect(() => {
    document.title = 'GooliDev - Sites web, applications mobiles, design et bureautique';
  }, []);
  return (
    <main>
      <Hero />
      <TechStack />
      <Services />
      <Realisations />
      <Offres />
      <Method />
      <Contact />
    </main>
  );
}

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => { if (!window.location.hash) window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollTop />
      <div className="noise relative min-h-screen bg-ink text-slate-200">
        <Ambient />
        <Navbar />
        <SideTOC />
        <div className="relative z-[2]">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/propos" element={<APropos />} />
          </Routes>
          <Footer />
        </div>
        <GooliAssistant />
      </div>
    </BrowserRouter>
  );
}

export default App;
