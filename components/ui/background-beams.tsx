"use client";

import { cn } from "@/lib/utils";
import React from "react";

export const BackgroundBeams = ({ className }: { className?: string }) => {
  const beams = Array.from({ length: 10 });

  return (
    <div
      className={cn(
        "absolute inset-0 h-full w-full overflow-hidden",
        className
      )}
    >
      <div className="absolute inset-0">
        {beams.map((_, index) => (
          <div
            key={index}
            className="absolute h-full w-[1px] animate-pulse"
            style={{
              left: `${(index + 1) * 10}%`,
              background: `linear-gradient(to bottom, transparent, rgba(124, 58, 237, 0.3), transparent)`,
              animationDelay: `${index * 0.2}s`,
              animationDuration: `${3 + index * 0.3}s`,
            }}
          />
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
    </div>
  );
};
