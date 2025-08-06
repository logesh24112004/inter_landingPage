import { useEffect, useState } from 'react';
import { useCursorPosition } from '@/hooks/useCursorPosition';

export const CursorGlow = () => {
  const { x, y } = useCursorPosition();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 50);
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
      style={{
        background: `radial-gradient(400px at ${x}px ${y}px, hsl(var(--glow-primary) / 0.15), transparent 70%)`,
      }}
    />
  );
};