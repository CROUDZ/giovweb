'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-screen bg-paper flex items-center">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 py-20">
        <h1 className="heading text-[clamp(2rem,5vw,3.5rem)] max-w-[20ch]">
          La page n’a pas pu se charger.
        </h1>
        <p className="mt-6 max-w-[50ch] text-muted">
          Rechargez la page. Si le problème continue, revenez à l’accueil.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <button type="button" onClick={reset} className="btn btn-ink">
            Recharger la page
          </button>
          <Link href="/" className="btn btn-outline">
            Retour à l’accueil
          </Link>
        </div>
      </div>
    </main>
  );
}
