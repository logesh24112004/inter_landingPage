import { useEffect, useState } from 'react';
import { useCursorPosition } from '@/hooks/useCursorPosition';

export const CursorGlow = () => {
  const { x, y } = useCursorPosition();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
      style={{
        background: `radial-gradient(600px at ${x}px ${y}px, hsl(var(--glow-primary) / 0.15), transparent 80%)`,
      }}
    />
  );
};