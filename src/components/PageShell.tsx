import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import CtaBand from '@/components/CtaBand';
import StickyCta from '@/components/StickyCta';

// Gabarit des pages intérieures : en-tête, contenu, appel à l'action, pied
export default function PageShell({
  children,
  cta = true,
  ctaTitle,
}: {
  children: React.ReactNode;
  cta?: boolean;
  ctaTitle?: string;
}) {
  return (
    <>
      <Header />
      <main id="contenu">
        {children}
        {cta && <CtaBand title={ctaTitle} />}
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}

// Haut de page commun : surtitre, titre et chapeau
export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="relative overflow-hidden bg-brique">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-10 pb-12 md:pt-24 md:pb-24">
        <p className="text-base font-semibold text-violette">{eyebrow}</p>
        <h1 className="display mt-3 md:mt-4 text-[clamp(2.5rem,11vw,5.5rem)] max-w-[16ch]">
          {title}
        </h1>
        {children && (
          <div className="mt-6 md:mt-8 max-w-[62ch] space-y-4 text-lg md:text-xl leading-relaxed">
            {children}
          </div>
        )}
      </div>
    </header>
  );
}
