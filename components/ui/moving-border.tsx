import React from "react";
import { cn } from "@/lib/utils";

export function Button({
  borderRadius = "1.75rem",
  children,
  as: Component = "button",
  containerClassName,
  className,
  ...otherProps
}: {
  borderRadius?: string;
  children: React.ReactNode;
  as?: React.ElementType;
  containerClassName?: string;
  borderClassName?: string;
  duration?: number;
  className?: string;
  [key: string]: unknown;
}) {
  return (
    <Component
      className={cn(
        "relative text-xl overflow-hidden group",
        containerClassName
      )}
      style={{
        borderRadius: borderRadius,
      }}
      {...otherProps}
    >
      <div
        className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 opacity-80 group-hover:opacity-100 transition-opacity duration-300"
        style={{ borderRadius: borderRadius }}
      />
      
      <div
        className={cn(
          "relative bg-slate-900/90 backdrop-blur-xl text-white flex items-center justify-center w-full h-full text-sm antialiased m-[2px]",
          className
        )}
        style={{
          borderRadius: `calc(${borderRadius} * 0.9)`,
        }}
      >
        {children}
      </div>
    </Component>
  );
}
