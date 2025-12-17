import React, { useEffect, useRef } from 'react';

const CelestialDust: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    
    // Mouse state
    let mouseX = width / 2;
    let mouseY = height / 2;
    
    // Galaxy Parameters
    const STAR_COUNT = 2500; // Reduced count slightly for cleaner look
    const DUST_COUNT = 150;
    
    interface Star {
      x: number;
      y: number;
      z: number;
      size: number;
      color: string;
      speed: number;
    }

    interface Dust {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      size: number;
      color: string;
    }

    const stars: Star[] = [];
    const dustParticles: Dust[] = [];

    // Slightly dimmed colors for background subtlety
    const colors = [
      'rgba(167, 139, 250, 0.6)', 
      'rgba(59, 130, 246, 0.6)',
      'rgba(236, 72, 153, 0.6)',
      'rgba(255, 255, 255, 0.7)',
      'rgba(6, 182, 212, 0.6)',
    ];

    const initGalaxy = () => {
      stars.length = 0;
      for (let i = 0; i < STAR_COUNT; i++) {
        // Create a spiral galaxy distribution
        const branchCount = 3;
        // Distribute stars mostly within the center, but spread out
        const radius = Math.random() * Math.random() * (Math.max(width, height) * 0.8); 
        
        const branchAngle = (i % branchCount) * ((Math.PI * 2) / branchCount);
        const curveAngle = Math.log(radius + 1) * 2.5; 
        
        const randomOffset = (Math.random() - 0.5) * 1.5; 
        const finalAngle = branchAngle + curveAngle + randomOffset;

        let color = colors[Math.floor(Math.random() * colors.length)];
        // Core is brighter
        if (radius < 100) color = 'rgba(255, 250, 240, 0.8)'; 

        stars.push({
          x: Math.cos(finalAngle) * radius,
          y: Math.sin(finalAngle) * radius,
          z: (Math.random() - 0.5) * 150, // 3D depth
          size: Math.random() * 1.2,
          color: color,
          speed: 0.0001 + Math.random() * 0.0003
        });
      }
    };

    const createDust = (x: number, y: number) => {
      for(let i=0; i<2; i++) {
         dustParticles.push({
           x: x,
           y: y,
           vx: (Math.random() - 0.5) * 2,
           vy: (Math.random() - 0.5) * 2,
           life: 1.0,
           size: Math.random() * 2 + 0.5,
           color: colors[Math.floor(Math.random() * colors.length)]
         });
      }
    };

    let rotationZ = 0;

    const animate = () => {
      if (!ctx) return;
      
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;

      // Mouse Tilt
      const maxTilt = 0.3; // Subtler tilt
      const tiltX = ((mouseY - cy) / cy) * maxTilt; 
      const tiltY = ((mouseX - cx) / cx) * maxTilt;

      rotationZ += 0.0003; 

      stars.forEach(star => {
        // Rotation & Tilt Logic
        const cosZ = Math.cos(rotationZ + star.speed);
        const sinZ = Math.sin(rotationZ + star.speed);
        let x1 = star.x * cosZ - star.y * sinZ;
        let y1 = star.x * sinZ + star.y * cosZ;
        let z1 = star.z;

        const cosX = Math.cos(tiltX);
        const sinX = Math.sin(tiltX);
        let y2 = y1 * cosX - z1 * sinX;
        let z2 = y1 * sinX + z1 * cosX;

        const cosY = Math.cos(tiltY);
        const sinY = Math.sin(tiltY);
        let x3 = x1 * cosY - z2 * sinY;
        let z3 = x1 * sinY + z2 * cosY;

        const fov = 600;
        const scale = fov / (fov + z3);
        
        const screenX = cx + x3 * scale;
        const screenY = cy + y2 * scale;

        if (scale > 0 && z3 > -fov) {
           ctx.beginPath();
           const size = star.size * scale;
           ctx.arc(screenX, screenY, size, 0, Math.PI * 2);
           ctx.fillStyle = star.color;
           ctx.fill();
        }
      });

      // Dust
      for (let i = dustParticles.length - 1; i >= 0; i--) {
        const p = dustParticles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.02;

        if (p.life <= 0) {
          dustParticles.splice(i, 1);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
          ctx.globalAlpha = p.life * 0.8; // Lower alpha
          ctx.fillStyle = p.color;
          ctx.fill();
          ctx.globalAlpha = 1.0;
        }
      }
      
      if (dustParticles.length > DUST_COUNT) {
        dustParticles.splice(0, dustParticles.length - DUST_COUNT);
      }

      requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      createDust(mouseX, mouseY);
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      initGalaxy();
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);
    
    // Initial setup
    canvas.width = width;
    canvas.height = height;
    initGalaxy();
    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
    />
  );
};

export default CelestialDust;