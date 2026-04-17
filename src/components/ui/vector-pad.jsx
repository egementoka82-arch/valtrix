'use client'

import React, { useState, useRef } from "react";
import { 
  motion, 
  useMotionValue, 
  useSpring, 
  useTransform, 
  useMotionValueEvent,
  AnimatePresence
} from "framer-motion";

const operationalTargets = [
  { label: 'SAVUNMA', x: 20, y: 30 },
  { label: 'MEDİKAL', x: 75, y: 20 },
  { label: 'FİNANS', x: 80, y: 75 },
  { label: 'İNŞAAT', x: 25, y: 80 },
  { label: 'ENERJİ', x: 55, y: 50 },
  { label: 'LOJİSTİK', x: 15, y: 55 }
];

export function VectorPad() {
  const containerRef = useRef(null);
  const [isActive, setIsActive] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [coords, setCoords] = useState({ x: 50, y: 50 });

  const x = useMotionValue(50);
  const y = useMotionValue(50);

  const smoothX = useSpring(x, { stiffness: 300, damping: 28 });
  const smoothY = useSpring(y, { stiffness: 300, damping: 28 });

  const crosshairX = useTransform(smoothX, (val) => `${val}%`);
  const crosshairY = useTransform(smoothY, (val) => `${val}%`);
  
  const velocityX = useTransform(smoothX, (latest) => (latest - x.get()) * 0.5);
  const velocityY = useTransform(smoothY, (latest) => (latest - y.get()) * 0.5);

  useMotionValueEvent(smoothX, "change", (latest) => {
      setCoords(prev => ({ ...prev, x: Math.round(latest) }));
  });
  useMotionValueEvent(smoothY, "change", (latest) => {
      setCoords(prev => ({ ...prev, y: Math.round(latest) }));
  });

  const handlePointerMove = (e) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const newX = ((e.clientX - rect.left) / rect.width) * 100;
      const newY = ((e.clientY - rect.top) / rect.height) * 100;

      const clampedX = Math.min(Math.max(newX, 0), 100);
      const clampedY = Math.min(Math.max(newY, 0), 100);

      x.set(clampedX);
      y.set(clampedY);
    }
  };

  const handlePointerEnter = () => setIsActive(true);
  
  const handlePointerLeave = () => {
    setIsActive(false);
    setIsLocked(false);
    x.set(50);
    y.set(50);
  };

  return (
    <div className="relative w-full h-[600px] flex flex-col items-center justify-center font-mono overflow-hidden select-none">
      
      {/* ATMOSPHERIC BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.3)_0%,transparent_80%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,0,0,0.8)_50%)] bg-[length:100%_4px] opacity-30" />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-8 scale-[0.85] sm:scale-100 md:scale-110 mt-[-30px] sm:mt-0">
        
        {/* HEADER */}
        <div className="flex justify-between w-[320px] text-violet-500/80 text-[10px] tracking-[0.2em] uppercase font-bold">
          <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full transition-colors duration-300 ${isActive ? (isLocked ? "bg-red-500 shadow-[0_0_10px_red]" : "bg-violet-400 shadow-[0_0_10px_rgba(139,92,246,1)]") : "bg-violet-900"}`} />
              <span>SİSTEM_KONTROLCÜSÜ</span>
          </div>
          <span className={`${isActive ? (isLocked ? "text-red-500 animate-pulse" : "text-violet-400") : "text-neutral-600"}`}>
              {isActive ? (isLocked ? "KİLİTLENDİ" : "TAKİPTE") : "HAZIRDA"}
          </span>
        </div>

        {/* --- MAIN PAD AREA --- */}
        <div className="relative group">
            <div className={`absolute -top-2 -left-2 w-4 h-4 border-t border-l transition-colors duration-300 ${isLocked ? "border-red-500/50" : "border-violet-500/50"}`} />
            <div className={`absolute -top-2 -right-2 w-4 h-4 border-t border-r transition-colors duration-300 ${isLocked ? "border-red-500/50" : "border-violet-500/50"}`} />
            <div className={`absolute -bottom-2 -left-2 w-4 h-4 border-b border-l transition-colors duration-300 ${isLocked ? "border-red-500/50" : "border-violet-500/50"}`} />
            <div className={`absolute -bottom-2 -right-2 w-4 h-4 border-b border-r transition-colors duration-300 ${isLocked ? "border-red-500/50" : "border-violet-500/50"}`} />

            <div 
                ref={containerRef}
                className={`relative w-[320px] h-[320px] bg-background/50 backdrop-blur-sm rounded-sm border shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden cursor-crosshair touch-none transition-colors duration-300 ${isLocked ? "border-red-900/50" : "border-white/5"}`}
                onPointerEnter={handlePointerEnter}
                onPointerLeave={handlePointerLeave}
                onPointerMove={handlePointerMove}
                onPointerDown={() => setIsLocked(true)}
                onPointerUp={() => setIsLocked(false)}
            >
            
            {/* Grid Pattern */}
            <div 
                className="absolute inset-0 opacity-20 pointer-events-none transition-opacity duration-500 group-hover:opacity-40"
                style={{ 
                    backgroundImage: `linear-gradient(${isLocked ? "rgba(239,68,68,0.3)" : "rgba(139,92,246,0.3)"} 1px, transparent 1px), linear-gradient(90deg, ${isLocked ? "rgba(239,68,68,0.3)" : "rgba(139,92,246,0.3)"} 1px, transparent 1px)`,
                    backgroundSize: "40px 40px",
                    backgroundPosition: "-1px -1px"
                }}
            />

            {/* Dynamic "Radar" Sweep */}
            <div className={`absolute inset-0 bg-gradient-to-b from-transparent ${isLocked ? "via-red-500/10" : "via-violet-500/10"} to-transparent h-[200%] w-full animate-[scan_4s_linear_infinite] pointer-events-none`} />

            {/* OPERATIONAL TARGETS ON GRID */}
            <div className="absolute inset-0 pointer-events-none">
              {operationalTargets.map((t, i) => (
                <div 
                  key={i}
                  className={`absolute flex flex-col items-center justify-center transition-colors duration-300 ${isLocked ? "text-red-500/40" : "text-violet-500/40"}`}
                  style={{ left: `${t.x}%`, top: `${t.y}%`, transform: 'translate(-50%, -50%)' }}
                >
                  <span className="text-[6px] mb-[2px] opacity-70">[{t.x},{t.y}]</span>
                  <div className="flex items-center gap-1">
                    <span className="w-1 h-1 bg-current rounded-none" />
                    <span className="text-[8px] font-mono tracking-widest">{t.label}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* CROSSHAIRS */}
            <motion.div 
                className={`absolute top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent ${isLocked ? "via-red-400/80" : "via-violet-400/50"} to-transparent pointer-events-none transition-colors duration-300`} 
                style={{ left: crosshairX }}
            />
            <motion.div 
                className={`absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent ${isLocked ? "via-red-400/80" : "via-violet-400/50"} to-transparent pointer-events-none transition-colors duration-300`} 
                style={{ top: crosshairY }}
            />

            {/* --- THE RETICLE / PUCK --- */}
            <motion.div
                className="absolute w-0 h-0 z-20"
                style={{ left: crosshairX, top: crosshairY }}
            >
                <motion.div 
                    className="relative -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
                    animate={{ scale: isActive ? (isLocked ? 0.9 : 1) : 0 }}
                    style={{ rotateX: velocityY, rotateY: velocityX }}
                >
                    <div className={`w-1 h-1 shadow-[0_0_10px_currentColor] rounded-full transition-colors duration-300 ${isLocked ? "bg-red-50 text-red-50" : "bg-violet-50 text-violet-50"}`} />
                    
                    <motion.div 
                        className={`absolute border shadow-[0_0_15px_rgba(0,0,0,0.3)] transition-colors duration-300 ${isLocked ? "border-red-500 shadow-red-500/20" : "border-violet-400/80 shadow-[0_0_15px_rgba(139,92,246,0.3)]"}`}
                        initial={false}
                        animate={{ 
                            width: isActive ? (isLocked ? 30 : 50) : 0, 
                            height: isActive ? (isLocked ? 30 : 50) : 0,
                            opacity: isActive ? 1 : 0
                        }}
                    >
                         <div className={`absolute top-0 left-0 w-1.5 h-1.5 border-t border-l transition-colors duration-300 ${isLocked ? "border-red-200" : "border-violet-200"}`} />
                         <div className={`absolute top-0 right-0 w-1.5 h-1.5 border-t border-r transition-colors duration-300 ${isLocked ? "border-red-200" : "border-violet-200"}`} />
                         <div className={`absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l transition-colors duration-300 ${isLocked ? "border-red-200" : "border-violet-200"}`} />
                         <div className={`absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r transition-colors duration-300 ${isLocked ? "border-red-200" : "border-violet-200"}`} />
                    </motion.div>

                    <AnimatePresence>
                        {isActive && !isLocked && (
                            <motion.div 
                                initial={{ scale: 0.5, opacity: 1 }}
                                animate={{ scale: 2, opacity: 0 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 1, repeat: Infinity }}
                                className="absolute border border-violet-500/50 rounded-full w-10 h-10"
                            />
                        )}
                    </AnimatePresence>
                </motion.div>
            </motion.div>

            <motion.div 
                className={`absolute bottom-3 right-3 text-[9px] pointer-events-none font-mono transition-colors duration-300 ${isLocked ? "text-red-500" : "text-violet-500/50"}`}
                animate={{ opacity: isActive ? 1 : 0.3 }}
            >
                {isLocked ? "HEDEF_KİLİTLENDİ" : "TARANIYOR..."}
            </motion.div>
            </div>
        </div>

        {/* DATA READOUT PANELS */}
        <div className="flex gap-4 w-[320px]">
            <DataPanel label="X_KOORD" value={coords.x} isActive={isActive} isLocked={isLocked} />
            <DataPanel label="Y_KOORD" value={coords.y} isActive={isActive} isLocked={isLocked} />
        </div>

      </div>
    </div>
  );
}

function DataPanel({ label, value, isActive, isLocked }) {
    return (
        <div className="relative flex-1 bg-background/50 backdrop-blur-sm border border-white/5 p-2 overflow-hidden group">
            <div className={`absolute inset-0 transition-opacity duration-300 ${isActive ? "opacity-100" : "opacity-0"} ${isLocked ? "bg-red-900/20" : "bg-violet-900/20"}`} />
            
            <div className={`relative z-10 flex flex-col items-start pl-2 border-l-2 transition-colors duration-300 ${isLocked ? "border-red-500" : (isActive ? "border-violet-500" : "border-white/5")}`}>
                <span className="text-[9px] text-neutral-500 tracking-widest mb-1">{label}</span>
                <div className="flex items-baseline gap-1">
                    <span className={`text-2xl font-bold tabular-nums leading-none tracking-tighter transition-colors duration-300 ${isLocked ? "text-red-400" : (isActive ? "text-violet-400" : "text-neutral-400")}`}>
                        {value.toString().padStart(3, '0')}
                    </span>
                    <span className="text-[9px] text-neutral-600">%</span>
                </div>
            </div>
        </div>
    )
}
