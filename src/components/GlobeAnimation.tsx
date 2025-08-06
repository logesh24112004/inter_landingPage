import { useEffect, useRef } from 'react';

export const GlobeAnimation = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>();
  const particlesRef = useRef<Array<{
    x: number;
    y: number;
    z: number;
    alpha: number;
    size: number;
    isCountry: boolean;
    countryName?: string;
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

    // Initialize static globe
    const particles = particlesRef.current;
    particles.length = 0;
    
    const radius = Math.min(canvas.width, canvas.height) * 0.4;
    const centerX = canvas.width / 2 - 120;
    const centerY = canvas.height / 2;

    // Create base globe particles (land masses)
    for (let i = 0; i < 1500; i++) {
      const phi = Math.acos(-1 + (2 * i) / 1500);
      const theta = Math.sqrt(1500 * Math.PI) * phi;
      
      // Static positioning (no rotation)
      const x = radius * Math.cos(theta) * Math.sin(phi);
      const y = radius * Math.sin(theta) * Math.sin(phi);
      const z = radius * Math.cos(phi);

      // Only show front-facing particles
      if (z > -radius * 0.3) {
        particles.push({
          x: centerX + x,
          y: centerY + y,
          z: z,
          alpha: Math.random() * 0.4 + 0.2,
          size: Math.random() * 1.5 + 0.5,
          isCountry: false
        });
      }
    }

    // Define major country/city coordinates (lat, lng converted to 3D)
    const countries = [
      { name: '', lat: 40.7128, lng: -74.0060 },
      { name: '', lat: 51.5074, lng: -0.1278 },
      { name: '', lat: 35.6762, lng: 139.6503 },
      { name: '', lat: -33.8688, lng: 151.2093 },
      { name: '', lat: 25.2048, lng: 55.2708 },
      { name: '', lat: 1.3521, lng: 103.8198 },
      { name: '', lat: 19.0760, lng: 72.8777 },
      { name: '', lat: -23.5505, lng: -46.6333 },
      { name: '', lat: -33.9249, lng: 18.4241 },
      { name: '', lat: 55.7558, lng: 37.6176 },
      { name: '', lat: 52.5200, lng: 13.4050 },
      { name: '', lat: 48.8566, lng: 2.3522 },
    ];

    // Convert country coordinates to 3D positions
    const countryPoints: Array<{
      x: number;
      y: number;
      z: number;
      name: string;
      visible: boolean;
    }> = [];

    countries.forEach(country => {
      const phi = (90 - country.lat) * (Math.PI / 180);
      const theta = (country.lng + 180) * (Math.PI / 180);
      
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);
      
      // Only add if it's on the visible side
      if (z > -radius * 0.2) {
        countryPoints.push({
          x: centerX + x,
          y: centerY - y, // Flip Y for correct orientation
          z: z,
          name: country.name,
          visible: true
        });

        // Add country particles
        particles.push({
          x: centerX + x,
          y: centerY - y,
          z: z,
          alpha: 1,
          size: 4,
          isCountry: true,
          countryName: country.name
        });
      }
    });

    // Connection animations
    const connections: Array<{
      from: number;
      to: number;
      progress: number;
      speed: number;
      active: boolean;
      lastActivation: number;
    }> = [];

    // Create fewer connections between countries (each to 2 random others)
    for (let i = 0; i < countryPoints.length; i++) {
      // Get 2 unique random indices (not self)
      const indices = [];
      while (indices.length < 2 && countryPoints.length > 1) {
        const rand = Math.floor(Math.random() * countryPoints.length);
        if (rand !== i && !indices.includes(rand)) {
          indices.push(rand);
        }
      }
      indices.forEach(j => {
        connections.push({
          from: i,
          to: j,
          progress: 0,
          speed: 0.005 + Math.random() * 0.01,
          active: false,
          lastActivation: 0
        });
      });
    }

    let animationTime = 0;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      animationTime += 16; // ~60fps

      // Draw base globe particles
      particles.forEach((particle) => {
        if (!particle.isCountry) {
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(220, 30%, 40%, ${particle.alpha * 0.3})`;
          ctx.fill();
        }
      });

      // Draw animated connections
      connections.forEach((connection, index) => {
        const fromPoint = countryPoints[connection.from];
        const toPoint = countryPoints[connection.to];
        
        if (!fromPoint || !toPoint) return;

        // Randomly activate connections
        if (!connection.active && animationTime - connection.lastActivation > 2000 + Math.random() * 3000) {
          connection.active = true;
          connection.progress = 0;
          connection.lastActivation = animationTime;
        }

        if (connection.active) {
          connection.progress += connection.speed;
          
          if (connection.progress >= 1) {
            connection.active = false;
            connection.progress = 0;
          } else {
            // Draw animated connection line
            const segments = 20;
            for (let i = 0; i < segments; i++) {
              const segmentProgress = i / segments;
              const nextSegmentProgress = (i + 1) / segments;
              
              if (segmentProgress <= connection.progress) {
                // Bezier curve for natural arc
                const t1 = segmentProgress;
                const t2 = Math.min(nextSegmentProgress, connection.progress);
                
                const midX = (fromPoint.x + toPoint.x) / 2;
                const midY = (fromPoint.y + toPoint.y) / 2 - 50; // Arc height
                
                const x1 = (1 - t1) * (1 - t1) * fromPoint.x + 2 * (1 - t1) * t1 * midX + t1 * t1 * toPoint.x;
                const y1 = (1 - t1) * (1 - t1) * fromPoint.y + 2 * (1 - t1) * t1 * midY + t1 * t1 * toPoint.y;
                
                const x2 = (1 - t2) * (1 - t2) * fromPoint.x + 2 * (1 - t2) * t2 * midX + t2 * t2 * toPoint.x;
                const y2 = (1 - t2) * (1 - t2) * fromPoint.y + 2 * (1 - t2) * t2 * midY + t2 * t2 * toPoint.y;
                
                ctx.beginPath();
                ctx.moveTo(x1, y1);
                ctx.lineTo(x2, y2);
                
                const alpha = Math.max(0, 1 - Math.abs(connection.progress - segmentProgress) * 2);
                ctx.strokeStyle = `hsla(263, 85%, 70%, ${alpha * 0.5})`;
                ctx.lineWidth = 2;
                ctx.stroke();
                
                // Animated pulse dot
                if (Math.abs(connection.progress - segmentProgress) < 0.1) {
                  ctx.beginPath();
                  ctx.arc(x2, y2, 3, 0, Math.PI * 2);
                  ctx.fillStyle = `hsla(263, 85%, 70%, ${alpha})`;
                  ctx.fill();
                  
                  // Glow effect
                  ctx.beginPath();
                  ctx.arc(x2, y2, 8, 0, Math.PI * 2);
                  ctx.fillStyle = `hsla(263, 85%, 70%, ${alpha * 0.3})`;
                  ctx.fill();
                }
              }
            }
          }
        }
      });

      // Draw country nodes
      countryPoints.forEach((point, index) => {
        // Pulsing country dots
        const pulse = Math.sin(animationTime * 0.003 + index) * 0.3 + 0.7;
        
        ctx.beginPath();
        ctx.arc(point.x, point.y, 5 * pulse, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(220, 70%, 60%, 0.9)`;
        ctx.fill();
        
        // Outer glow
        ctx.beginPath();
        ctx.arc(point.x, point.y, 12 * pulse, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(220, 70%, 60%, 0.1)`;
        ctx.fill();
        
        // Country labels
        ctx.fillStyle = 'hsla(210, 40%, 98%, 0.5)';
        ctx.font = '12px system-ui';
        ctx.textAlign = 'center';
        ctx.fillText(point.name, point.x, point.y - 15);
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
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none opacity-30"
      style={{ zIndex: 1 }}
    />
  );
};