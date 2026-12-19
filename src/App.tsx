import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { TopBar } from './components/TopBar';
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
import { APropos } from './pages/APropos';
import { ServicesPage } from './pages/Services';

function HomePage() {
  return (
    <main className="space-y-8">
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

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-300/60">
        <TopBar />
        <Navbar />
        <SideTOC />
        
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/propos" element={<APropos />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;