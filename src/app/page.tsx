import Header from '@/sections/Header';
import Hero from '@/sections/Hero';
import Showcase from '@/sections/Showcase';
import MoreInfo from '@/sections/MoreInfo';
import Services from '@/sections/Services';
import Method from '@/sections/Method';
import About from '@/sections/About';
import Assistant from '@/sections/Assistant';
import Contact from '@/sections/Contact';
import Footer from '@/sections/Footer';
import StickyCta from '@/components/StickyCta';

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenu">
        <Hero />
        <Showcase />
        <Contact />
        {/* Le détail, après la prise de contact */}
        <MoreInfo />
        <Services />
        <Method />
        <About />
        <Assistant />
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
