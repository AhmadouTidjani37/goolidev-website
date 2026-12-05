import { TopBar } from './components/TopBar';
import { Navbar } from './components/Navbar';
import { SideTOC } from './components/SideTOC';
import { Hero } from './components/Hero';
import { TechStack } from './components/TechStack';
import { Services } from './components/Services';
import { MotionDemo } from './components/MotionDemo';
import { Method } from './components/Method';
import { Realisations } from './components/Realisations';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gray-300/60">
      <TopBar />
      <Navbar />
      <SideTOC />
      <main className="space-y-8">
        <Hero />
        <TechStack />
        <Services />
        <MotionDemo />
        <Method />
        <Realisations />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;