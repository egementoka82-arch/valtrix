import React from 'react';
import { motion } from 'framer-motion';

export const GradientTracing = ({
  width = 1920,
  height = 2,
  baseColor = "#ffffff",
  gradientColors = ["#8B5CF6", "#A78BFA", "#6D28D9"],
  animationDuration = 3,
  strokeWidth = 1,
  path = "M0,1 L1920,1"
}) => {
  return (
    <svg
      width="100%"
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
    >
      <path
        d={path}
        stroke={baseColor}
        strokeWidth={strokeWidth}
        strokeOpacity="0.05"
      />
      <motion.path
        d={path}
        stroke={`url(#gradient-${gradientColors.join("-").replace(/#/g,'')})`}
        strokeWidth={strokeWidth}
        initial={{ pathLength: 0, pathOffset: 0 }}
        animate={{
          pathLength: [0.05, 0.4, 0.05],
          pathOffset: [0, 1, 1],
        }}
        transition={{
          duration: animationDuration,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop"
        }}
      />
      <defs>
        <linearGradient
          id={`gradient-${gradientColors.join("-").replace(/#/g,'')}`}
          x1="0"
          y1="0"
          x2="1"
          y2="0"
        >
          {gradientColors.map((color, idx) => (
            <stop
              key={idx}
              offset={`${idx === 0 ? 0 : idx === gradientColors.length - 1 ? 1 : idx / (gradientColors.length - 1)}`}
              stopColor={color}
            />
          ))}
        </linearGradient>
      </defs>
    </svg>
  );
};
