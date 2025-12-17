import React, { useEffect, useRef } from 'react';

const DigitalFace: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const requestRef = useRef<number>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Canvas sizing
    const width = 450;
    const height = 450;
    const dpr = window.devicePixelRatio || 1;
    
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    interface Point3D {
      x: number;
      y: number;
      z: number;
      baseX: number;
      baseY: number;
      baseZ: number;
      brightness: number;
      isEye?: boolean;
    }

    const points: Point3D[] = [];
    const numPoints = 2800; // High density for better definition

    // --- GEOMETRY GENERATION ---
    // We use a "Height Map" approach to sculpt the face on a curved surface

    const addPoint = (x: number, y: number, z: number, brightness = Math.random(), isEye = false) => {
      points.push({ x, y, z, baseX: x, baseY: y, baseZ: z, brightness, isEye });
    };

    for (let i = 0; i < numPoints; i++) {
      // 1. Random distribution within a 2D bounding box
      const boundW = 160;
      const boundH = 210;
      let x = (Math.random() - 0.5) * 2 * boundW;
      let y = (Math.random() - 0.5) * 2 * boundH;

      // 2. Sculpting the Face Mask Shape (Oval)
      // Equation of ellipse: (x/w)^2 + (y/h)^2 <= 1
      const normalizedX = x / 110; // Width radius
      const normalizedY = y / 140; // Height radius
      
      // Reject points outside the face oval
      if (normalizedX * normalizedX + normalizedY * normalizedY > 1) {
        i--; continue; 
      }

      // 3. Base Depth (Cylindrical/Ellipsoidal Curve)
      // Creates the main volume of the head
      let z = Math.sqrt(Math.max(0, 1 - normalizedX * normalizedX)) * 80;
      // Taper Z at top and bottom (Chin and Forehead curve back)
      z *= Math.cos(normalizedY * 1.2); 

      // --- FEATURES SCULPTING ---
      
      // Eye Sockets (Subtraction)
      // Left: x ~ -40, y ~ -30
      // Right: x ~ 40, y ~ -30
      const eyeY = -25;
      const eyeX = 40;
      const distL = Math.hypot(x + eyeX, y - eyeY);
      const distR = Math.hypot(x - eyeX, y - eyeY);
      
      if (distL < 28) z -= (28 - distL) * 0.8; // Dig socket
      if (distR < 28) z -= (28 - distR) * 0.8;

      // Nose (Addition)
      // Central ridge
      if (Math.abs(x) < 20 && y > -40 && y < 35) {
         // Smooth cosine bump
         const noseW = 20;
         const protrusion = Math.cos((x / noseW) * (Math.PI / 2)) * 25;
         // Taper up and down
         const noseProfile = Math.cos(((y - 5) / 45) * (Math.PI / 2)); 
         if (noseProfile > 0) z += protrusion * noseProfile;
      }

      // Lips (Addition)
      const mouthY = 55;
      const mouthW = 30;
      if (Math.abs(x) < mouthW && Math.abs(y - mouthY) < 10) {
         const lipShape = Math.cos((x / mouthW) * (Math.PI / 2));
         const lipVert = Math.cos(((y - mouthY) / 10) * Math.PI); // Create separation
         z += lipShape * 8 * (lipVert * 0.5 + 0.5);
      }

      // Brows (Ridge)
      if (y > -60 && y < -45 && Math.abs(x) < 50) {
         z += 4;
      }

      addPoint(x, y, z);
    }

    // 4. Add Eyes (Explicit bright points)
    const createEye = (ox: number, oy: number) => {
       for(let j=0; j<60; j++) {
         const r = Math.random() * 10;
         const theta = Math.random() * Math.PI * 2;
         const ex = ox + r * Math.cos(theta);
         const ey = oy + r * Math.sin(theta) * 0.6; // Flatten slightly
         // Sit them slightly back but visible
         addPoint(ex, ey, 50, 2.0, true);
         
         // Pupil
         if (j<10) addPoint(ox, oy, 52, 3.0, true);
       }
    };
    createEye(-40, -25);
    createEye(40, -25);


    // --- ANIMATION ---
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let lastMouseMoveTime = Date.now();
    let time = 0;
    
    // Blinking State
    let blinkStartTime = 0;
    let isBlinking = false;
    let nextBlinkTime = Date.now() + 2000;

    // Idle Movement State (Saccades)
    let idleTargetRotY = 0;
    let idleTargetRotX = 0;
    let nextIdleMoveTime = 0;
    
    // Smoothing variables
    let currentRotY = 0;
    let currentRotX = 0;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.015;
      const now = Date.now();
      
      const cx = width / 2;
      const cy = height / 2;

      // IDLE DETECTION
      const isIdle = now - lastMouseMoveTime > 10000; // 10 seconds

      // Blink Logic
      let blinkScale = 1;
      
      if (isIdle) {
         if (!isBlinking && now > nextBlinkTime) {
             isBlinking = true;
             blinkStartTime = now;
         }

         if (isBlinking) {
             const duration = 200; // blink duration in ms
             const elapsed = now - blinkStartTime;
             if (elapsed > duration) {
                 isBlinking = false;
                 nextBlinkTime = now + 2000 + Math.random() * 4000;
                 blinkScale = 1;
             } else {
                 // Sine wave 0 -> 1 -> 0 to represent closed-ness
                 // We want scale 1 -> 0 -> 1
                 const t = (elapsed / duration) * Math.PI;
                 blinkScale = 1 - Math.sin(t); 
             }
         }
      } else {
         // Optional: Reset blink when active to look attentive immediately
         isBlinking = false;
         blinkScale = 1;
         nextBlinkTime = now + 2000;
      }

      let targetRotY = 0;
      let targetRotX = 0;

      if (isIdle) {
         // IDLE ANIMATION: "Exploring surroundings" - Natural Saccadic Movement
         if (now > nextIdleMoveTime) {
            // Pick a random target to look at (Attention shift)
            // Yaw: -0.7 to 0.7
            idleTargetRotY = (Math.random() - 0.5) * 1.4; 
            // Pitch: -0.4 to 0.4
            idleTargetRotX = (Math.random() - 0.5) * 0.8;

            // Stay there for a random amount of time (1s to 3.5s)
            nextIdleMoveTime = now + 1000 + Math.random() * 2500;
         }

         // Add very subtle "alive" drift on top of the target (breathing/micro-movements)
         const driftY = Math.sin(time * 0.3) * 0.05;
         const driftX = Math.cos(time * 0.5) * 0.03;

         targetRotY = idleTargetRotY + driftY;
         targetRotX = idleTargetRotX + driftX;

      } else {
         // MOUSE TRACKING
         // Mouse Ratio: 0 (Left) -> 0.5 (Center) -> 1 (Right)
         targetRotY = (mouseX / window.innerWidth - 0.5) * 1.2; 
         targetRotX = -(mouseY / window.innerHeight - 0.5) * 1.0; 
      }

      // Interpolation for smooth movement (Lerp)
      // Uses a constant speed factor for "organic" feel
      currentRotY += (targetRotY - currentRotY) * 0.05;
      currentRotX += (targetRotX - currentRotX) * 0.05;

      points.forEach(p => {
        // Handle Blinking for Eye points
        // Squashes eye points towards the vertical center of the eye (approx y=-25)
        let effectiveY = p.baseY;
        if (p.isEye) {
            const eyeCenterY = -25;
            effectiveY = eyeCenterY + (p.baseY - eyeCenterY) * blinkScale;
        }

        // Y-Axis Rotation (Yaw)
        const cosY = Math.cos(currentRotY);
        const sinY = Math.sin(currentRotY);
        
        let x1 = p.baseX * cosY + p.baseZ * sinY; // + sinY for correct direction
        let z1 = -p.baseX * sinY + p.baseZ * cosY;

        // X-Axis Rotation (Pitch)
        const cosX = Math.cos(currentRotX);
        const sinX = Math.sin(currentRotX);
        
        // Use effectiveY here
        let y2 = effectiveY * cosX - z1 * sinX;
        let z2 = effectiveY * sinX + z1 * cosX;

        // Subtle idle breathing (always active)
        z2 += Math.sin(time + p.baseY * 0.02) * 2;

        // Perspective Projection
        const fov = 400;
        const scale = fov / (fov - z2);

        const screenX = cx + x1 * scale;
        const screenY = cy + y2 * scale;

        if (scale > 0) {
          ctx.beginPath();
          const alpha = (z2 + 100) / 200; // Depth fade
          
          if (p.isEye) {
             const size = scale * 1.8;
             // Blink opacity effect - dim eyes slightly when closed
             const blinkDim = 0.5 + 0.5 * blinkScale;
             ctx.fillStyle = `rgba(200, 240, 255, ${(alpha + 0.2) * blinkDim})`;
             ctx.arc(screenX, screenY, size, 0, Math.PI * 2);
             ctx.shadowBlur = 8 * blinkScale; // Reduce glow when closed
             ctx.shadowColor = "rgba(100, 200, 255, 0.8)";
          } else {
             const size = scale * 1.1;
             // Color Logic: Darker blue at edges, brighter cyan at front
             const brightness = Math.max(0.1, alpha * p.brightness);
             
             // Scanline effect (subtle bands)
             const band = Math.sin(screenY * 0.1 + time * 2) > 0 ? 1.2 : 0.8;
             
             if (brightness > 0.6) {
                ctx.fillStyle = `rgba(147, 197, 253, ${brightness * band})`;
             } else {
                ctx.fillStyle = `rgba(30, 64, 175, ${brightness * band})`;
             }
             ctx.shadowBlur = 0;
             ctx.arc(screenX, screenY, size, 0, Math.PI * 2);
          }
          ctx.fill();
        }
      });

      requestRef.current = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      lastMouseMoveTime = Date.now();
    };

    window.addEventListener('mousemove', handleMouseMove);
    requestRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  return (
    <div className="relative w-[350px] h-[350px] md:w-[450px] md:h-[450px] flex items-center justify-center fade-in duration-700">
       <div className="absolute inset-0 bg-blue-500/10 blur-[80px] rounded-full"></div>
       <canvas ref={canvasRef} className="relative z-10" />
    </div>
  );
};

export default DigitalFace;