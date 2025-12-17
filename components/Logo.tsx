import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <svg
      viewBox="0 0 50 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="logo_gradient" x1="0" y1="0" x2="50" y2="50">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g filter="url(#glow)">
        {/* Vertical Stem Connections */}
        <path
          d="M15 10 V40"
          stroke="url(#logo_gradient)"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* The 'P' Loop Connections (Neural Circuit) */}
        <path
          d="M15 10 H30 L38 18 V24 L30 32 H15"
          stroke="url(#logo_gradient)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Nodes (Data Points) */}
        {/* Stem Nodes */}
        <circle cx="15" cy="10" r="3.5" fill="#3b82f6" />
        <circle cx="15" cy="25" r="3" fill="#6366f1" />
        <circle cx="15" cy="40" r="3.5" fill="#3b82f6" />

        {/* Loop Nodes */}
        <circle cx="30" cy="10" r="3" fill="#8b5cf6" />
        <circle cx="38" cy="21" r="3.5" fill="#a855f7" />
        <circle cx="30" cy="32" r="3" fill="#8b5cf6" />

        {/* Floating/Orbiting Spark (Generative AI Element) */}
        <circle cx="42" cy="8" r="2" fill="white" className="animate-pulse">
          <animate
            attributeName="opacity"
            values="0.5;1;0.5"
            dur="2s"
            repeatCount="indefinite"
          />
        </circle>
      </g>
    </svg>
  );
};

export default Logo;
