// src/components/Loader.tsx
import React from 'react';

const Loader = () => {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="h-6 w-6 animate-spin rounded-full border-4 border-gray-300 border-t-primary" />
    </div>
  );
};

export default Loader;
