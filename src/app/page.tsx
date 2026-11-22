import Header from '@/sections/Header';
import Hero from '@/sections/Hero';
import Showcase from '@/sections/Showcase';
import Contact from '@/sections/Contact';
import Footer from '@/sections/Footer';
import StickyCta from '@/components/StickyCta';

// Un chemin court : l'accroche, les prix, le contact. Le détail (prix,
// services, déroulé, parcours, assistant) est dans les pages du menu.
export default function Home() {
  return (
    <>
      <Header />
      <main id="contenu">
        <Hero />
        <Showcase />
        <Contact />
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
