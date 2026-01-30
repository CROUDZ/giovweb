'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface CursorContextType {
  isCustomCursorEnabled: boolean;
  toggleCustomCursor: () => void;
  isTouchDevice: boolean;
}

const CursorContext = createContext<CursorContextType | undefined>(undefined);

const STORAGE_KEY = 'customCursorEnabled';

export function CursorProvider({ children }: { children: React.ReactNode }) {
  const [isCustomCursorEnabled, setIsCustomCursorEnabled] = useState(true);
  const [isTouchDevice, setIsTouchDevice] = useState(true); // true par défaut pour éviter le flash

  // Détecter si c'est un appareil tactile
  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    setIsTouchDevice(isTouch);
  }, []);

  // Load preference from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored !== null) {
      setIsCustomCursorEnabled(stored === 'true');
    }
  }, []);

  // Save preference to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(isCustomCursorEnabled));
  }, [isCustomCursorEnabled]);

  // Gérer la classe CSS sur le body
  useEffect(() => {
    if (isTouchDevice) {
      document.body.classList.remove('custom-cursor-enabled');
      return;
    }

    if (isCustomCursorEnabled) {
      document.body.classList.add('custom-cursor-enabled');
    } else {
      document.body.classList.remove('custom-cursor-enabled');
    }
  }, [isCustomCursorEnabled, isTouchDevice]);

  const toggleCustomCursor = () => {
    setIsCustomCursorEnabled((prev) => !prev);
  };

  return (
    <CursorContext.Provider
      value={{ isCustomCursorEnabled, toggleCustomCursor, isTouchDevice }}
    >
      {children}
    </CursorContext.Provider>
  );
}

export function useCursor() {
  const context = useContext(CursorContext);
  if (context === undefined) {
    throw new Error('useCursor must be used within a CursorProvider');
  }
  return context;
}
