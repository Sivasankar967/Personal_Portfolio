import React, { useRef, useEffect } from 'react';

interface MagneticCursorProps {
  color?: string;
}

const MagneticCursor: React.FC<MagneticCursorProps> = ({ color = '#4ecdc4' }) => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      if (cursorRef.current && cursorDotRef.current) {
        // Main glowing dot
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        cursorDotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  return (
    <>
      <div 
        ref={cursorRef}
        className="fixed top-0 left-0 w-12 h-12 -ml-6 -mt-6 rounded-full pointer-events-none z-[9999] transition-transform duration-500 ease-out mix-blend-screen opacity-50"
        style={{ 
          background: `radial-gradient(circle, ${color}33 0%, transparent 70%)`,
          filter: 'blur(4px)'
        }}
      />
      <div 
        ref={cursorDotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 -ml-[3px] -mt-[3px] rounded-full pointer-events-none z-[9999] bg-aurora-accent shadow-[0_0_10px_#4ecdc4]"
      />
    </>
  );
};

export default MagneticCursor;
