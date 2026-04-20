import { useUTMParams } from './hooks/useUTMParams';
import { Navbar } from './components/sections/Navbar';
import { Hero } from './components/sections/Hero';
import { SocialProof } from './components/sections/SocialProof';
import { Services } from './components/sections/Services';
import { HowItWorks } from './components/sections/HowItWorks';
import { Segments } from './components/sections/Segments';
import { Differentials } from './components/sections/Differentials';
import { Testimonials } from './components/sections/Testimonials';
import { Faq } from './components/sections/Faq';
import { CtaFinal } from './components/sections/CtaFinal';
import { Footer } from './components/sections/Footer';

export default function App() {
  useUTMParams();

  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <SocialProof />
        <Services />
        <HowItWorks />
        <Segments />
        <Differentials />
        <Testimonials />
        <Faq />
        <CtaFinal />
      </main>
      <Footer />
    </>
  );
}
