
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Cursor } from './components/ui/Cursor';
import { Hero } from './components/sections/Hero';
import { Services } from './components/sections/Services';
import { Portfolio } from './components/sections/Portfolio';
import { Process } from './components/sections/Process';
import { Team } from './components/sections/Team';
import { Testimonials } from './components/sections/Testimonials';
import { Contact } from './components/sections/Contact';

function App() {
  return (
    <>
      {/* Grain Overlay */}
      <div className="grain" />
      
      {/* Custom Cursor */}
      <Cursor />
      
      {/* Navigation */}
      <Navbar />
      
      {/* Main Content */}
      <main>
        <Hero />
        <Services />
        <Portfolio />
        <Process />
        <Team />
        <Testimonials />
        <Contact />
      </main>
      
      {/* Footer */}
      <Footer />
    </>
  );
}

export default App;
