import React, { useRef, useEffect } from 'react';

const ParticleBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    // Enhanced Cyberpunk palette
    const colors = ['#ff00ff', '#00fff7', '#ffffff', '#9d00ff', '#00ffff', '#ff1493'];
    
    interface Particle {
      x: number;
      y: number;
      size: number;
      density: number;
      speedX: number;
      speedY: number;
      color: string;
      alpha: number;
      pulseSpeed: number;
    }

    const particles: Particle[] = [];
    const particleCount = width < 768 ? 100 : 180; // Increased density

    const createParticle = (): Particle => {
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2.5 + 0.1,
        density: (Math.random() * 30) + 1,
        speedX: (Math.random() - 0.5) * 0.5, // Faster movement
        speedY: (Math.random() - 0.5) * 0.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.5 + 0.1,
        pulseSpeed: 0.02 + Math.random() * 0.03
      };
    };

    for (let i = 0; i < particleCount; i++) {
      particles.push(createParticle());
    }

    let animationFrameId: number;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Deep Space Gradient Background with subtle noise color tint
      const gradient = ctx.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, '#050214'); // Dark Violet
      gradient.addColorStop(0.4, '#020617'); // Slate 950
      gradient.addColorStop(1, '#0c0214'); // Dark Magenta hint
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      particles.forEach((p) => {
        // Movement
        p.x += p.speedX;
        p.y += p.speedY;
        
        // Pulse Effect
        p.alpha += Math.sin(Date.now() * p.pulseSpeed) * 0.01;

        // Wrap around screen
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Draw
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        
        // Dynamic Glow
        ctx.shadowBlur = p.size * 10;
        ctx.shadowColor = p.color;
        
        const currentAlpha = Math.max(0, Math.min(1, p.alpha));
        ctx.globalAlpha = currentAlpha;
        ctx.fill();
        
        ctx.globalAlpha = 1.0;
        ctx.shadowBlur = 0;
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none"
    />
  );
};

export default ParticleBackground;
