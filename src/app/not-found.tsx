import Link from 'next/link';
import BrickWall from '@/sections/BrickWall';

export default function NotFound() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-brique flex items-center">
      <BrickWall className="absolute inset-0 h-full w-full opacity-50" />
      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 py-20">
        <p className="display text-[clamp(5rem,20vw,12rem)] text-violette">
          404
        </p>
        <h1 className="heading text-[clamp(2rem,5vw,3.5rem)] mt-4 max-w-[20ch]">
          Cette page n’existe pas ou a été déplacée.
        </h1>
        <Link href="/" className="btn btn-ink mt-10">
          Retour à l’accueil
        </Link>
      </div>
    </main>
  );
}
