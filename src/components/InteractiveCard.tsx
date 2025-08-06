import { useRef, useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { useCursorPosition } from '@/hooks/useCursorPosition';

interface InteractiveCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: 'default' | 'glow' | 'magnetic' | 'scale';
}

export const InteractiveCard = ({ 
  children, 
  className, 
  delay = 0, 
  variant = 'default' 
}: InteractiveCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [transform, setTransform] = useState('');
  const [glowPosition, setGlowPosition] = useState({ x: 0, y: 0 });
  const { x: cursorX, y: cursorY } = useCursorPosition();

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      // Update glow position for spotlight effect
      setGlowPosition({ x, y });
      
      if (variant === 'magnetic') {
        // Magnetic pull effect
        const distance = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2));
        const maxDistance = Math.sqrt(Math.pow(centerX, 2) + Math.pow(centerY, 2));
        const pullStrength = Math.max(0, 1 - distance / maxDistance) * 10;
        
        const pullX = (x - centerX) / centerX * pullStrength;
        const pullY = (y - centerY) / centerY * pullStrength;
        
        setTransform(`perspective(1000px) translate3d(${pullX}px, ${pullY}px, 0) scale3d(1.02, 1.02, 1.02)`);
      } else if (variant === 'scale') {
        // Dynamic scale effect
        const distance = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2));
        const maxDistance = Math.sqrt(Math.pow(centerX, 2) + Math.pow(centerY, 2));
        const scale = 1 + (1 - distance / maxDistance) * 0.1;
        
        setTransform(`perspective(1000px) scale3d(${scale}, ${scale}, ${scale})`);
      } else {
        // Default 3D tilt effect
        const rotateX = (y - centerY) / 8;
        const rotateY = (centerX - x) / 8;
        
        setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`);
      }
    };

    const handleMouseLeave = () => {
      setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    };

    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [variant]);

  // Magnetic effect based on global cursor position
  useEffect(() => {
    if (variant !== 'magnetic') return;
    
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const cardCenterX = rect.left + rect.width / 2;
    const cardCenterY = rect.top + rect.height / 2;
    
    const distance = Math.sqrt(
      Math.pow(cursorX - cardCenterX, 2) + 
      Math.pow(cursorY - cardCenterY, 2)
    );
    
    if (distance < 200) {
      const pullStrength = (200 - distance) / 200 * 5;
      const pullX = (cursorX - cardCenterX) / 200 * pullStrength;
      const pullY = (cursorY - cardCenterY) / 200 * pullStrength;
      
      setTransform(`perspective(1000px) translate3d(${pullX}px, ${pullY}px, 10px) scale3d(1.02, 1.02, 1.02)`);
    }
  }, [cursorX, cursorY, variant]);

  const getVariantClasses = () => {
    switch (variant) {
      case 'glow':
        return 'overflow-hidden';
      case 'magnetic':
        return 'will-change-transform';
      case 'scale':
        return 'origin-center';
      default:
        return '';
    }
  };

  return (
    <div
      ref={cardRef}
      className={cn(
        'interactive-card card-glow rounded-xl p-6 backdrop-blur-sm relative',
        'transition-all duration-300 ease-out transform-gpu',
        'group cursor-pointer',
        'hover:scale-105 hover:shadow-[0_0_32px_8px_rgba(80,120,255,0.25)]',
        isVisible ? 'animate-fade-in' : 'opacity-0',
        getVariantClasses(),
        className
      )}
      style={{
        transform,
        transformStyle: 'preserve-3d',
      }}
    >
      {variant === 'glow' && (
        <div
          className="absolute pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `radial-gradient(300px circle at ${glowPosition.x}px ${glowPosition.y}px, hsl(var(--glow-primary) / 0.15), transparent 40%)`,
            inset: 0,
          }}
        />
      )}
      
      <div className="relative z-10">
        {children}
      </div>
      
      {/* Floating particles effect */}
      {variant === 'glow' && (
        <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-primary rounded-full animate-float"
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + (i % 3) * 20}%`,
                animationDelay: `${i * 0.2}s`,
                animationDuration: `${2 + i * 0.5}s`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};