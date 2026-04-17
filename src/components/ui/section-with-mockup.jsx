import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const SectionWithMockup = ({
  title,
  description,
  primaryImageSrc,
  secondaryImageSrc,
  reverseLayout = false,
}) => {
  return (
    <div className={cn("py-20 lg:py-28 flex flex-col gap-12 lg:gap-20 w-full items-center", reverseLayout ? "lg:flex-row-reverse" : "lg:flex-row")}>
      
      {/* Mobile Görüntüler Önce (order-1), Desktop Normal (lg:order-none) */}
      <div className="w-full lg:w-1/2 relative min-h-[350px] md:min-h-[500px] order-1 lg:order-none">
        
        {/* Secondary Image (Behind & Slightly Offset) */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 0.6, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.1 }}
          viewport={{ once: true }}
          className={cn("absolute w-[75%] rounded-3xl overflow-hidden border border-white/5", reverseLayout ? "right-0 top-0" : "left-0 top-0")}
        >
          <div className="absolute inset-0 bg-accent/10 mix-blend-color" />
          <img src={secondaryImageSrc} alt="Secondary View" className="w-full aspect-[4/3] object-cover grayscale opacity-60" />
        </motion.div>

        {/* Primary Image (Front & Center) */}
        <motion.div 
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className={cn("absolute w-[80%] rounded-[2rem] overflow-hidden shadow-2xl border border-white/10 z-10", reverseLayout ? "left-0 top-20" : "right-0 top-20")}
        >
          <img src={primaryImageSrc} alt="Primary View" className="w-full aspect-video object-cover" />
        </motion.div>
        
      </div>

      {/* Metin İçeriği (order-2) */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center order-2 lg:order-none relative z-20">
        <h3 className="font-serif italic text-4xl lg:text-5xl text-white mb-6 whitespace-pre-line leading-tight">
          {title}
        </h3>
        <p className="font-sans text-lg text-textMuted leading-relaxed max-w-xl whitespace-pre-line">
          {description}
        </p>
      </div>

    </div>
  );
};
