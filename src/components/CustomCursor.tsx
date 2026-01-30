'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { m, useSpring, useMotionValue } from 'framer-motion';
import { useCursor } from '@/contexts/CursorContext';

const CustomCursor: React.FC = () => {
  const { isCustomCursorEnabled, isTouchDevice } = useCursor();
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 400 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setIsVisible(true);
    },
    [cursorX, cursorY]
  );

  const handleMouseDown = useCallback(() => setIsClicking(true), []);
  const handleMouseUp = useCallback(() => setIsClicking(false), []);
  const handleMouseLeave = useCallback(() => setIsVisible(false), []);

  const handleMouseOver = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;

    if (target.closest('a, button, [data-cursor="pointer"]')) {
      setIsHovering(true);
      const text = target
        .closest('[data-cursor-text]')
        ?.getAttribute('data-cursor-text');
      if (text) setCursorText(text);
    }

    if (target.closest('[data-cursor="view"]')) {
      setIsHovering(true);
      setCursorText('Voir');
    }
  }, []);

  const handleMouseOut = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;
    if (
      target.closest('a, button, [data-cursor="pointer"], [data-cursor="view"]')
    ) {
      setIsHovering(false);
      setCursorText('');
    }
  }, []);

  useEffect(() => {
    if (isTouchDevice) return;

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseover', handleMouseOver, { passive: true });
    window.addEventListener('mouseout', handleMouseOut, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mouseout', handleMouseOut);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [
    isTouchDevice,
    handleMouseMove,
    handleMouseDown,
    handleMouseUp,
    handleMouseOver,
    handleMouseOut,
    handleMouseLeave,
  ]);

  // Don't render on touch devices or if custom cursor is disabled
  if (isTouchDevice || !isCustomCursorEnabled) return null;

  return (
    <>
      {/* Main cursor dot */}
      <m.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
      >
        <m.div
          className="relative -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
          animate={{
            width: isHovering ? 80 : isClicking ? 8 : 12,
            height: isHovering ? 80 : isClicking ? 8 : 12,
            opacity: isVisible ? 1 : 0,
          }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
        >
          {cursorText && isHovering && (
            <m.span
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0 flex items-center justify-center text-xs font-medium text-black"
            >
              {cursorText}
            </m.span>
          )}
        </m.div>
      </m.div>

      {/* Cursor ring */}
      <m.div
        className="fixed top-0 left-0 pointer-events-none z-[9998]"
        style={{
          x: cursorX,
          y: cursorY,
        }}
      >
        <m.div
          className="relative -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/30"
          animate={{
            width: isHovering ? 0 : 40,
            height: isHovering ? 0 : 40,
            opacity: isVisible && !isHovering ? 0.5 : 0,
          }}
          transition={{ type: 'spring', damping: 30, stiffness: 200 }}
        />
      </m.div>
    </>
  );
};

export default CustomCursor;
