import Header from '@/sections/Header';
import Hero from '@/sections/Hero';
import Showcase from '@/sections/Showcase';
import Contact from '@/sections/Contact';
import Reviews from '@/sections/Reviews';
import Footer from '@/sections/Footer';
import StickyCta from '@/components/StickyCta';
import Petals from '@/components/Petals';

// Un chemin court : l'accroche, les prix, la confiance (avis ou offre du
// premier client), puis le contact. Le détail (prix, services, déroulé,
// parcours) est dans les pages du menu.

// La bande des avis lit le stockage du site : la page reste servie depuis le
// cache, reconstruite une fois par heure. Un avis déposé n'attend pas ce
// délai, /api/avis demande tout de suite sa reconstruction.
export const revalidate = 3600;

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
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <StickyCta />
      <Petals />
    </div>
  );
}
