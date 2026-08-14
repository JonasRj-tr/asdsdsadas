import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { G8Logo3D } from './G8Logo3D';
import { ShieldCheck, Sparkles, Droplets } from 'lucide-react';

interface CinematicLoadingProps {
  onComplete: () => void;
}

export const CinematicLoading: React.FC<CinematicLoadingProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'liquid' | 'curing' | 'solid' | 'done'>('liquid');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Epoxy Liquid / Particles Canvas Effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle nodes for resin curing effect
    interface Particle {
      x: number;
      y: number;
      radius: number;
      speedY: number;
      speedX: number;
      opacity: number;
      color: string;
    }

    const particles: Particle[] = [];
    for (let i = 0; i < 70; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 3 + 1,
        speedY: (Math.random() - 0.5) * 1.5,
        speedX: (Math.random() - 0.5) * 1.5,
        opacity: Math.random() * 0.7 + 0.2,
        color: Math.random() > 0.6 ? '#E30613' : '#FFFFFF',
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Floor grid perspective grid lines
      ctx.strokeStyle = 'rgba(227, 6, 19, 0.08)';
      ctx.lineWidth = 1;
      const horizon = height * 0.65;

      for (let x = 0; x <= width; x += 80) {
        ctx.beginPath();
        ctx.moveTo(x, height);
        ctx.lineTo(width / 2 + (x - width / 2) * 0.15, horizon);
        ctx.stroke();
      }

      for (let y = horizon; y <= height; y += (y - horizon) * 0.35 + 8) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw resin particles
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Progress and phases calibrated to exactly 4 seconds total
  useEffect(() => {
    const startTime = performance.now();
    const duration = 3600; // 3.6s smooth progress + 400ms finalization = exactly 4.0s

    let frameId: number;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const rawProgress = Math.min(100, (elapsed / duration) * 100);
      setProgress(rawProgress);

      if (rawProgress >= 100) {
        setPhase('done');
        setTimeout(() => {
          onComplete();
        }, 400);
        return;
      }

      if (rawProgress > 68) setPhase('solid');
      else if (rawProgress > 32) setPhase('curing');
      else setPhase('liquid');

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frameId);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#07080B] text-white overflow-hidden select-none"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.05 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Background Canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none opacity-80" />

        {/* Ambient Red Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#E30613]/15 rounded-full blur-3xl pointer-events-none" />

        {/* Central 3D Emblem with slow cinematic rotation */}
        <div className="relative z-10 flex flex-col items-center max-w-md px-6 text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0, rotateY: -60 }}
            animate={{ scale: 1, opacity: 1, rotateY: 0 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="mb-8"
          >
            <G8Logo3D size="hero" showSubtitle={false} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="space-y-2"
          >
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight font-display">
              G8 <span className="text-[#E30613]">PISOS INDUSTRIAIS</span>
            </h1>
            <p className="text-xs md:text-sm text-slate-400 font-medium tracking-wide">
              {phase === 'liquid' && 'Injetando formulação epóxi 100% sólidos...'}
              {phase === 'curing' && 'Processo de cura molecular & nivelamento...'}
              {phase === 'solid' && 'Vitrificação de alto brilho & resistência extrema...'}
              {phase === 'done' && 'Pronto para alta performance.'}
            </p>
          </motion.div>

          {/* High-Tech Progress Bar */}
          <div className="w-64 md:w-80 mt-8">
            <div className="flex justify-between items-center text-[10px] uppercase font-bold text-slate-400 mb-2 tracking-widest">
              <span className="flex items-center gap-1">
                {phase === 'solid' ? (
                  <ShieldCheck className="w-3.5 h-3.5 text-[#E30613]" />
                ) : (
                  <Droplets className="w-3.5 h-3.5 text-slate-400 animate-bounce" />
                )}
                {phase === 'liquid' ? 'Resina Líquida' : phase === 'curing' ? 'Cura Química' : 'Acabamento Espelhado'}
              </span>
              <span className="font-mono text-white font-black">{Math.round(progress)}%</span>
            </div>

            <div className="h-1.5 w-full bg-slate-800/80 rounded-full overflow-hidden p-0.5 border border-slate-700/50 relative">
              <motion.div
                className="h-full bg-gradient-to-r from-[#99000A] via-[#E30613] to-[#FF4D58] rounded-full shadow-[0_0_12px_#E30613]"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'linear' }}
              />
            </div>
          </div>

          {/* Skip button */}
          <button
            onClick={onComplete}
            className="mt-8 text-xs text-slate-500 hover:text-white transition-colors duration-200 underline underline-offset-4 tracking-wider uppercase font-semibold"
          >
            Pular Introdução
          </button>
        </div>

        {/* Bottom subtle watermarks */}
        <div className="absolute bottom-6 text-[11px] text-slate-600 font-mono tracking-widest">
          G8 PISOS & REVESTIMENTOS EM EPOXY © 2026
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
