import { Routes, Route } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { StickyCTA } from './components/layout/StickyCTA';
import { Preloader } from './components/layout/Preloader';
import { Hero } from './components/sections/Hero';
import { ClientLogos } from './components/sections/ClientLogos';
import { Services } from './components/sections/Services';
import { Portfolio } from './components/sections/Portfolio';
import { Process } from './components/sections/Process';
import { Team } from './components/sections/Team';
import { Testimonials } from './components/sections/Testimonials';
import { TechStack } from './components/sections/TechStack';
import { FAQ } from './components/sections/FAQ';
import { Contact } from './components/sections/Contact';
import { NotFound } from './components/sections/NotFound';

function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ClientLogos />
        <Services />
        <Portfolio />
        <Process />
        <Team />
        <Testimonials />
        <TechStack />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <StickyCTA />
    </>
  );
}

function App() {
  return (
    <>
      <Preloader />
      <div className="grain" />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
