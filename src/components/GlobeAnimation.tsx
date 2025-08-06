import { useEffect, useRef } from 'react';
import { useCursorPosition } from '@/hooks/useCursorPosition';

export const GlobeAnimation = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { x: mouseX, y: mouseY } = useCursorPosition();
  const animationFrameRef = useRef<number>();
  const particlesRef = useRef<Array<{
    x: number;
    y: number;
    z: number;
    originalX: number;
    originalY: number;
    originalZ: number;
    alpha: number;
    size: number;
  }>>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize particles for globe
    const particles = particlesRef.current;
    particles.length = 0;
    
    const radius = Math.min(canvas.width, canvas.height) * 0.3;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    // Create globe particles
    for (let i = 0; i < 2000; i++) {
      const phi = Math.acos(-1 + (2 * i) / 2000);
      const theta = Math.sqrt(2000 * Math.PI) * phi;
      
      const x = radius * Math.cos(theta) * Math.sin(phi);
      const y = radius * Math.sin(theta) * Math.sin(phi);
      const z = radius * Math.cos(phi);

      particles.push({
        x: centerX + x,
        y: centerY + y,
        z: z,
        originalX: centerX + x,
        originalY: centerY + y,
        originalZ: z,
        alpha: Math.random() * 0.8 + 0.2,
        size: Math.random() * 2 + 1
      });
    }

    // Add connecting lines data
    const connections: Array<{
      start: number;
      end: number;
      alpha: number;
    }> = [];

    for (let i = 0; i < 100; i++) {
      const start = Math.floor(Math.random() * particles.length);
      let end = Math.floor(Math.random() * particles.length);
      while (end === start) {
        end = Math.floor(Math.random() * particles.length);
      }
      
      connections.push({
        start,
        end,
        alpha: Math.random() * 0.3
      });
    }

    let rotation = 0;
    let mouseInfluence = 0;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      rotation += 0.005;
      
      // Mouse influence
      const mouseInfluenceX = (mouseX - canvas.width / 2) * 0.0001;
      const mouseInfluenceY = (mouseY - canvas.height / 2) * 0.0001;
      mouseInfluence = Math.sqrt(mouseInfluenceX * mouseInfluenceX + mouseInfluenceY * mouseInfluenceY);

      // Update and draw particles
      particles.forEach((particle, index) => {
        // Rotation around Y axis
        const rotatedX = particle.originalX * Math.cos(rotation + mouseInfluenceX) - particle.originalZ * Math.sin(rotation + mouseInfluenceX);
        const rotatedZ = particle.originalX * Math.sin(rotation + mouseInfluenceX) + particle.originalZ * Math.cos(rotation + mouseInfluenceX);
        
        // Rotation around X axis
        const finalY = particle.originalY * Math.cos(mouseInfluenceY) - rotatedZ * Math.sin(mouseInfluenceY);
        const finalZ = particle.originalY * Math.sin(mouseInfluenceY) + rotatedZ * Math.cos(mouseInfluenceY);

        particle.x = centerX + rotatedX;
        particle.y = centerY + finalY;
        particle.z = finalZ;

        // Calculate depth-based alpha and size
        const depth = (finalZ + radius) / (2 * radius);
        const alpha = particle.alpha * depth * (0.3 + mouseInfluence * 2);
        const size = particle.size * (0.5 + depth * 0.5);

        if (depth > 0.3) {
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, size, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(263, 85%, 70%, ${alpha})`;
          ctx.fill();

          // Add glow effect for some particles
          if (Math.random() < 0.1) {
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, size * 3, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(263, 85%, 70%, ${alpha * 0.1})`;
            ctx.fill();
          }
        }
      });

      // Draw connections
      connections.forEach((connection) => {
        const startParticle = particles[connection.start];
        const endParticle = particles[connection.end];
        
        const startDepth = (startParticle.z + radius) / (2 * radius);
        const endDepth = (endParticle.z + radius) / (2 * radius);
        
        if (startDepth > 0.4 && endDepth > 0.4) {
          const distance = Math.sqrt(
            Math.pow(startParticle.x - endParticle.x, 2) + 
            Math.pow(startParticle.y - endParticle.y, 2)
          );
          
          if (distance < 100) {
            ctx.beginPath();
            ctx.moveTo(startParticle.x, startParticle.y);
            ctx.lineTo(endParticle.x, endParticle.y);
            
            const lineAlpha = connection.alpha * (1 - distance / 100) * Math.min(startDepth, endDepth);
            ctx.strokeStyle = `hsla(220, 70%, 60%, ${lineAlpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [mouseX, mouseY]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none opacity-40"
      style={{ zIndex: 1 }}
    />
  );
};