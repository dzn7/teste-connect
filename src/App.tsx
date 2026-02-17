import { useEffect } from 'react';
import { useLenis } from './hooks/useLenis';
import { Hero } from './sections/Hero';
import { IntroGrid } from './sections/IntroGrid';
import { Services } from './sections/Services';
import { WhyChooseMe } from './sections/WhyChooseMe';
import { FeaturedProjects } from './sections/FeaturedProjects';
import { Testimonials } from './sections/Testimonials';
import { FAQ } from './sections/FAQ';
import { Footer } from './sections/Footer';
import { siteConfig } from './config';
import './App.css';

function App() {
  // Initialize Lenis smooth scroll
  useLenis();

  useEffect(() => {
    if (siteConfig.siteTitle) {
      document.title = siteConfig.siteTitle;
    }
    if (siteConfig.siteDescription) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute('content', siteConfig.siteDescription);
    }
    if (siteConfig.language) {
      document.documentElement.lang = siteConfig.language;
    }
  }, []);

  return (
    <main className="relative w-full overflow-x-hidden">
      {/* Hero azul com mascote */}
      <Hero />

      {/* Introdução branca */}
      <IntroGrid />

      {/* Serviços azul-claro */}
      <Services />

      {/* Cobertura turquesa */}
      <WhyChooseMe />

      {/* Planos branco */}
      <FeaturedProjects />

      {/* Depoimentos azul-claro */}
      <Testimonials />

      {/* FAQ turquesa */}
      <FAQ />

      {/* Footer branco */}
      <Footer />
    </main>
  );
}

export default App;
