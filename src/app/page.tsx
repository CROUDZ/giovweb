import Header from '@/sections/Header';
import Hero from '@/sections/Hero';
import Showcase from '@/sections/Showcase';
import Contact from '@/sections/Contact';
import Footer from '@/sections/Footer';
import StickyCta from '@/components/StickyCta';
import Petals from '@/components/Petals';

// Un chemin court : l'accroche, les prix, le contact. Le détail (prix,
// services, déroulé, parcours, assistant) est dans les pages du menu.
export default function Home() {
  return (
    // Ce conteneur donne au calque des pétales la hauteur de la page entière :
    // la pluie défile avec le contenu. L'en-tête collant et le bandeau d'appel
    // fixe gardent leur comportement, le conteneur n'a ni transformation ni
    // débordement.
    <div className="relative">
      <Header />
      <main id="contenu">
        <Hero />
        <Showcase />
        <Contact />
      </main>
      <Footer />
      <StickyCta />
      <Petals />
    </div>
  );
}
