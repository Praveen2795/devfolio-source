import React, { useEffect, useRef, useState } from 'react';

const InteractiveAvatar: React.FC = () => {
  const [eyePosition, setEyePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;

      const { left, top, width, height } = containerRef.current.getBoundingClientRect();
      const centerX = left + width / 2;
      const centerY = top + height / 2;

      const deltaX = e.clientX - centerX;
      const deltaY = e.clientY - centerY;
      const angle = Math.atan2(deltaY, deltaX);
      
      // Limit the movement distance
      const distance = Math.min(10, Math.hypot(deltaX, deltaY) / 10);
      
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;

      setEyePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div ref={containerRef} className="relative w-64 h-64 md:w-80 md:h-80 mx-auto">
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full drop-shadow-2xl"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="faceGradient" x1="100" y1="0" x2="100" y2="200">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Neck */}
        <path d="M70 160 L70 200 L130 200 L130 160 Z" fill="#1e293b" />

        {/* Face Shape */}
        <rect x="40" y="40" width="120" height="140" rx="30" fill="url(#faceGradient)" />
        
        {/* Hair / Headphones Band */}
        <path d="M30 80 C 30 20, 170 20, 170 80" stroke="#1e293b" strokeWidth="12" fill="none" strokeLinecap="round"/>
        <rect x="20" y="70" width="20" height="50" rx="5" fill="#1e293b" />
        <rect x="160" y="70" width="20" height="50" rx="5" fill="#1e293b" />

        {/* Eyes Container (Glasses) */}
        <g transform="translate(0, 10)">
           {/* Frames */}
           <rect x="55" y="75" width="40" height="30" rx="10" fill="#0f172a" opacity="0.8" />
           <rect x="105" y="75" width="40" height="30" rx="10" fill="#0f172a" opacity="0.8" />
           <line x1="95" y1="90" x2="105" y2="90" stroke="#0f172a" strokeWidth="4" />
           
           {/* Whites of Eyes */}
           <circle cx="75" cy="90" r="12" fill="white" />
           <circle cx="125" cy="90" r="12" fill="white" />

           {/* Pupils (Moving) */}
           <g transform={`translate(${eyePosition.x}, ${eyePosition.y})`}>
             <circle cx="75" cy="90" r="5" fill="#0f172a" />
             <circle cx="125" cy="90" r="5" fill="#0f172a" />
           </g>
           
           {/* Reflection */}
           <circle cx="79" cy="86" r="3" fill="white" opacity="0.5" />
           <circle cx="129" cy="86" r="3" fill="white" opacity="0.5" />
        </g>

        {/* Mouth */}
        <path d="M 85 145 Q 100 155 115 145" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" fill="none" />

        {/* Decor */}
        <circle cx="180" cy="180" r="10" fill="#3b82f6" opacity="0.2">
          <animate attributeName="r" values="10;15;10" dur="3s" repeatCount="indefinite" />
        </circle>
        <circle cx="20" cy="40" r="5" fill="#8b5cf6" opacity="0.2">
          <animate attributeName="cy" values="40;30;40" dur="2s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  );
};

export default InteractiveAvatar;