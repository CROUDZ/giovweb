'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { LazyMotion, domAnimation } from 'framer-motion';
import { useState } from 'react';
import { CursorProvider } from '@/contexts/CursorContext';

export function ClientProviders({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <LazyMotion features={domAnimation}>
      <QueryClientProvider client={queryClient}>
        <CursorProvider>{children}</CursorProvider>
      </QueryClientProvider>
    </LazyMotion>
  );
}
