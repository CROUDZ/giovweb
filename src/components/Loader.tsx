// src/components/Loader.tsx
import React from 'react';

const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center py-24">
      {/* Spinner simplifié */}
      <span className="inline-block h-12 w-12 border-4 border-t-primary border-b-blue-400 border-l-gray-300 border-r-gray-300 rounded-full animate-spin" />
      <span className="mt-8 text-lg font-semibold text-primary animate-pulse drop-shadow-lg">
        Chargement...
      </span>
    </div>
  );
};

export default Loader;
