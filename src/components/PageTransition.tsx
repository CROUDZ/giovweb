'use client';

import { usePathname } from 'next/navigation';
import { ViewTransition } from 'react';

// Fondu très court d'une page à l'autre. La clé change à chaque chemin :
// React apparie l'ancienne vue (qui sort) et la nouvelle (qui entre), et
// confie le fondu au navigateur (API View Transitions, voir
// src/styles/globals.css). Les animations sont décrites en CSS, rien ne
// tourne en JavaScript image par image ; et sans prise en charge du
// navigateur la page change d'un coup, comme avant.
export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <ViewTransition
      key={pathname}
      enter="page-in"
      exit="page-out"
      default="none"
    >
      {children}
    </ViewTransition>
  );
}
