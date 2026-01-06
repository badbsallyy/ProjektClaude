"use client";

import React, { useId } from "react";
import { motion } from "framer-motion";

interface SparklesProps {
  children: React.ReactNode;
  className?: string;
  sparkleCount?: number;
}

export const SparklesCore = ({
  children,
  className,
  sparkleCount = 8,
}: SparklesProps) => {
  const id = useId();
  const sparkles = Array.from({ length: sparkleCount });

  return (
    <div className={`relative inline-block ${className || ""}`}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {sparkles.map((_, index) => (
          <motion.span
            key={`${id}-${index}`}
            initial={{
              opacity: 0,
              x: Math.random() * 100 + "%",
              y: Math.random() * 100 + "%",
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 2 + 1,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut",
            }}
            className="absolute inline-block"
          >
            <svg
              className="text-yellow-400"
              width="8"
              height="8"
              viewBox="0 0 8 8"
              fill="currentColor"
            >
              <circle cx="4" cy="4" r="1.5" />
            </svg>
          </motion.span>
        ))}
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
};
