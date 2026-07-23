
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { StickyCTA } from './components/layout/StickyCTA';
import { Hero } from './components/sections/Hero';
import { ClientLogos } from './components/sections/ClientLogos';
import { Services } from './components/sections/Services';
import { Portfolio } from './components/sections/Portfolio';
import { Process } from './components/sections/Process';
import { Team } from './components/sections/Team';
import { Testimonials } from './components/sections/Testimonials';
import { FAQ } from './components/sections/FAQ';
import { Contact } from './components/sections/Contact';

function App() {
  return (
    <>
      {/* Grain Overlay */}
      <div className="grain" />

      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main>
        <Hero />
        <ClientLogos />
        <Services />
        <Portfolio />
        <Process />
        <Team />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Sticky mobile CTA */}
      <StickyCTA />
    </>
  );
}

export default App;
