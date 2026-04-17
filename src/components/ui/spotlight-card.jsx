import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";

export const GlowCard = ({ children, className, customSize = false, glowColor = "purple" }) => {
  const divRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const colorMap = {
    purple: "rgba(123, 97, 255, 0.4)", // Plasma
    blue: "rgba(59, 130, 246, 0.4)", // Blue
  };

  const handleMouseMove = (e) => {
    if (!divRef.current) return;
    const div = divRef.current;
    const rect = div.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={cn(
        "relative rounded-3xl border border-white/10 bg-surface/40 overflow-hidden shadow-2xl transition-colors hover:border-white/20",
        customSize ? className : "w-full min-h-[420px]"
      )}
    >
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-500 z-0"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, ${colorMap[glowColor] || colorMap.purple}, transparent 35%)`,
        }}
      />
      <div className="relative z-10 w-full h-full p-2 flex flex-col">
        {children}
      </div>
    </div>
  );
};
