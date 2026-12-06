import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [cursorState, setCursorState] = useState({
    isHovered: false,
    cursorLabel: '',
    cursorVariant: 'default' // 'default' | 'pointer' | 'text' | 'button'
  });
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(true);

  useEffect(() => {
    // Check if device supports fine pointer (mouse)
    const mediaQuery = window.matchMedia('(pointer: fine)');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!mediaQuery.matches || prefersReducedMotion.matches) {
      setIsTouchDevice(true);
      return;
    }

    setIsTouchDevice(false);

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    // Global listener for interactive elements
    const handleElementHover = (e) => {
      const target = e.target;
      const interactiveEl = target.closest('a, button, [role="button"], input, textarea, select, [data-cursor]');

      if (interactiveEl) {
        const customLabel = interactiveEl.getAttribute('data-cursor') || '';
        setCursorState({
          isHovered: true,
          cursorLabel: customLabel,
          cursorVariant: customLabel ? 'custom' : 'pointer'
        });
      } else {
        setCursorState({
          isHovered: false,
          cursorLabel: '',
          cursorVariant: 'default'
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseover', handleElementHover);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseover', handleElementHover);
    };
  }, [isVisible]);

  if (isTouchDevice || !isVisible) {
    return null;
  }

  const { isHovered, cursorLabel, cursorVariant } = cursorState;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden transition-opacity duration-300">
      {/* Outer Spring Follower Ring */}
      <motion.div
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border border-blue-500/40 bg-blue-500/5 backdrop-blur-[1px] pointer-events-none"
        animate={{
          x: mousePosition.x - (cursorLabel ? 36 : isHovered ? 26 : 18),
          y: mousePosition.y - (cursorLabel ? 36 : isHovered ? 26 : 18),
          width: cursorLabel ? 72 : isHovered ? 52 : 36,
          height: cursorLabel ? 72 : isHovered ? 52 : 36,
          borderColor: isHovered ? 'rgba(37, 99, 235, 0.7)' : 'rgba(59, 130, 246, 0.35)',
          backgroundColor: cursorLabel
            ? 'rgba(37, 99, 235, 0.9)'
            : isHovered
            ? 'rgba(37, 99, 235, 0.08)'
            : 'rgba(37, 99, 235, 0.03)',
        }}
        transition={{
          type: 'spring',
          damping: 28,
          stiffness: 350,
          mass: 0.5,
        }}
      >
        {cursorLabel && (
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[10px] font-bold tracking-wider text-white select-none uppercase"
          >
            {cursorLabel}
          </motion.span>
        )}
      </motion.div>

      {/* Inner Precision Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-blue-600 shadow-sm pointer-events-none"
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
          opacity: cursorLabel ? 0 : 1,
          scale: isHovered ? 0.6 : 1,
        }}
        transition={{
          type: 'spring',
          damping: 45,
          stiffness: 800,
          mass: 0.1,
        }}
      />
    </div>
  );
}
