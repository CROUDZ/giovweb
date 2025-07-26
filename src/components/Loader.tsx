// src/components/Loader.tsx
import React from 'react';

const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center py-24">
      <div className="relative flex items-center justify-center">
        {/* Glow effect */}
        <span className="absolute h-20 w-20 rounded-full bg-gradient-to-tr from-primary to-blue-400 opacity-40 blur-xl" />
        {/* Main spinner */}
        <span className="inline-block h-14 w-14 border-4 border-t-primary border-b-blue-400 border-l-gray-300 border-r-gray-300 rounded-full animate-spin" />
        {/* Orbiting dots */}
        <span
          className="absolute h-2 w-2 bg-primary rounded-full animate-orbit"
          style={{ top: '-8px', left: '50%', transform: 'translateX(-50%)' }}
        />
        <span
          className="absolute h-2 w-2 bg-blue-400 rounded-full animate-orbit2"
          style={{ bottom: '-8px', left: '50%', transform: 'translateX(-50%)' }}
        />
        <span
          className="absolute h-2 w-2 bg-gray-300 rounded-full animate-orbit3"
          style={{ left: '-8px', top: '50%', transform: 'translateY(-50%)' }}
        />
        <span
          className="absolute h-2 w-2 bg-white rounded-full animate-orbit4"
          style={{ right: '-8px', top: '50%', transform: 'translateY(-50%)' }}
        />
      </div>
      <span className="mt-8 text-lg font-semibold text-primary animate-pulse drop-shadow-lg">
        Chargement...
      </span>
      {/* Custom keyframes for orbiting dots */}
      <style jsx>{`
        @keyframes orbit {
          0% {
            transform: translateX(-50%) rotate(0deg) translateY(-32px);
          }
          100% {
            transform: translateX(-50%) rotate(360deg) translateY(-32px);
          }
        }
        @keyframes orbit2 {
          0% {
            transform: translateX(-50%) rotate(180deg) translateY(-32px);
          }
          100% {
            transform: translateX(-50%) rotate(540deg) translateY(-32px);
          }
        }
        @keyframes orbit3 {
          0% {
            transform: translateY(-50%) rotate(90deg) translateX(-32px);
          }
          100% {
            transform: translateY(-50%) rotate(450deg) translateX(-32px);
          }
        }
        @keyframes orbit4 {
          0% {
            transform: translateY(-50%) rotate(270deg) translateX(-32px);
          }
          100% {
            transform: translateY(-50%) rotate(630deg) translateX(-32px);
          }
        }
        .animate-orbit {
          animation: orbit 1.2s linear infinite;
        }
        .animate-orbit2 {
          animation: orbit2 1.2s linear infinite;
        }
        .animate-orbit3 {
          animation: orbit3 1.2s linear infinite;
        }
        .animate-orbit4 {
          animation: orbit4 1.2s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Loader;
