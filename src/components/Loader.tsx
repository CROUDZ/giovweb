// src/components/Loader.tsx
'use client';

import React from 'react';

const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-6">
      {/* Loader minimaliste avec anneau émeraude */}
      <div className="relative">
        {/* Anneau externe subtil */}
        <div className="w-10 h-10 rounded-full border border-border-subtle" />
        
        {/* Anneau animé accent */}
        <div 
          className="absolute inset-0 w-10 h-10 rounded-full border-2 border-transparent border-t-accent-primary animate-spin"
          style={{ 
            animationDuration: '0.8s',
            animationTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)'
          }}
        />
        
        {/* Point central lumineux */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div 
            className="w-1.5 h-1.5 rounded-full bg-accent-primary animate-pulse"
            style={{ 
              boxShadow: '0 0 8px var(--accent-glow)',
              animationDuration: '1.5s'
            }}
          />
        </div>
      </div>
      
      {/* Texte discret */}
      <span className="text-sm text-text-muted tracking-wider uppercase">
        Chargement
      </span>
    </div>
  );
};

export default Loader;
