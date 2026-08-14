import React, { useState } from 'react';
import { motion } from 'motion/react';

interface G8Logo3DProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'hero';
  showSubtitle?: boolean;
  animated?: boolean;
  className?: string;
  interactive?: boolean;
}

export const G8Logo3D: React.FC<G8Logo3DProps> = ({
  size = 'md',
  showSubtitle = true,
  animated = true,
  className = '',
  interactive = true,
}) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x: x * 20, y: -y * 20 });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setMousePos({ x: 0, y: 0 });
  };

  const sizeClasses = {
    sm: 'h-10',
    md: 'h-14',
    lg: 'h-20',
    xl: 'h-28',
    hero: 'h-40 md:h-52'
  };

  return (
    <div
      className={`inline-flex items-center gap-3 select-none perspective-1000 ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1000 }}
    >
      <motion.div
        className={`relative flex items-center justify-center ${sizeClasses[size]}`}
        animate={{
          rotateY: mousePos.x,
          rotateX: mousePos.y,
          scale: isHovered ? 1.05 : 1,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Glow ambient background behind the emblem */}
        <div 
          className="absolute inset-0 bg-[#E30613] opacity-25 blur-xl rounded-full transform -translate-z-10"
          style={{ transform: 'translateZ(-20px)' }}
        />

        {/* 3D Geometric Emblem SVG */}
        <svg
          viewBox="0 0 160 160"
          className="h-full w-auto filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Metallic Titanium Dark Gradient */}
            <linearGradient id="metalDark" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3A3D45" />
              <stop offset="50%" stopColor="#181A20" />
              <stop offset="100%" stopColor="#0B0C10" />
            </linearGradient>

            {/* Brushed Chrome Light Gradient */}
            <linearGradient id="metalChrome" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
              <stop offset="45%" stopColor="#94A3B8" />
              <stop offset="55%" stopColor="#334155" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>

            {/* Epoxy Red High Gloss Gradient */}
            <linearGradient id="epoxyRed" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF333F" />
              <stop offset="35%" stopColor="#E30613" />
              <stop offset="85%" stopColor="#99000A" />
              <stop offset="100%" stopColor="#4A0005" />
            </linearGradient>

            {/* Glossy Liquid Sheen Overlay */}
            <linearGradient id="sheen" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.6" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.4" />
            </linearGradient>

            {/* Bevel highlight */}
            <filter id="innerGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowDiff" />
              <feFlood floodColor="#FFFFFF" floodOpacity="0.5" />
              <feComposite in2="shadowDiff" operator="in" />
              <feComposite in2="SourceGraphic" operator="over" />
            </filter>

            {/* Drop Shadow filter */}
            <filter id="shadow3D" x="-10%" y="-10%" width="130%" height="130%">
              <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#000000" floodOpacity="0.8" />
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#E30613" floodOpacity="0.35" />
            </filter>
          </defs>

          {/* Outer 3D Hexagonal / Diamond Shield */}
          {/* Base Extrusion (Volume Shadow) */}
          <polygon
            points="80,12 144,48 144,118 80,154 16,118 16,48"
            fill="#050608"
            transform="translate(0, 5)"
          />

          {/* Main Shield Body */}
          <polygon
            points="80,12 144,48 144,118 80,154 16,118 16,48"
            fill="url(#metalDark)"
            stroke="url(#metalChrome)"
            strokeWidth="2.5"
            strokeLinejoin="round"
            filter="url(#shadow3D)"
          />

          {/* Inner Geometric Circuit / Floor Grid Lines */}
          <path
            d="M80,16 L80,72 M140,50 L80,85 M20,50 L80,85 M80,85 L80,150 M140,115 L80,85 M20,115 L80,85"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1.5"
            strokeDasharray="4 2"
          />

          {/* Inner Accent Ring - High Polish Epoxy Red */}
          <polygon
            points="80,26 132,56 132,110 80,140 28,110 28,56"
            fill="none"
            stroke="url(#epoxyRed)"
            strokeWidth="3.5"
            strokeLinejoin="round"
            className="filter drop-shadow-[0_0_8px_rgba(227,6,19,0.7)]"
          />

          {/* Specular Liquid Sheen Top Cap */}
          <polygon
            points="80,14 142,49 80,84 18,49"
            fill="url(#sheen)"
            opacity="0.35"
          />

          {/* Stylized 3D G8 Center Monogram */}
          {/* 3D Drop offset for letters */}
          <text
            x="80"
            y="98"
            textAnchor="middle"
            fontFamily="Montserrat, sans-serif"
            fontWeight="900"
            fontSize="48"
            fill="#4A0005"
            letterSpacing="-2"
            transform="translate(2, 4)"
          >
            G8
          </text>

          {/* Main G8 Letters in Epoxy Red with chrome edge */}
          <text
            x="80"
            y="98"
            textAnchor="middle"
            fontFamily="Montserrat, sans-serif"
            fontWeight="900"
            fontSize="48"
            fill="url(#epoxyRed)"
            stroke="#FFEAEA"
            strokeWidth="0.8"
            letterSpacing="-2"
            filter="url(#innerGlow)"
          >
            G8
          </text>

          {/* Dynamic Laser Sparkle on the G8 corner */}
          <circle cx="98" cy="68" r="2.5" fill="#FFFFFF" className="animate-pulse" />
          <line x1="98" y1="62" x2="98" y2="74" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.8" />
          <line x1="92" y1="68" x2="104" y2="68" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.8" />
        </svg>
      </motion.div>

      {/* Typography Label */}
      {showSubtitle && (
        <div className="flex flex-col justify-center">
          <div className="flex items-center gap-1.5 leading-none">
            <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400 font-display tracking-tight text-lg md:text-2xl">
              G8
            </span>
            <span className="text-[#E30613] font-black text-lg md:text-2xl tracking-tight">
              PISOS
            </span>
          </div>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="text-[9px] md:text-[11px] font-bold uppercase tracking-[0.26em] text-slate-400">
              INDUSTRIAIS
            </span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#E30613] animate-pulse"></span>
            <span className="text-[8px] md:text-[9px] font-semibold tracking-wider text-slate-500 uppercase">
              EPOXY
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
