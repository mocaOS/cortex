"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: "default" | "inverted";
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, variant = "default", ...props }, ref) => {
    const variants = {
      default:
        "bg-input border-border text-foreground placeholder:text-muted-foreground focus:border-accent",
      inverted:
        "bg-transparent border-background/30 text-background placeholder:text-background/50 focus:border-accent",
    };

    return (
      <input
        type={type}
        className={cn(
          "flex h-12 md:h-14 w-full border px-4 text-base transition-colors duration-150 outline-none disabled:cursor-not-allowed disabled:opacity-50 file:border-0 file:bg-transparent file:text-sm file:font-medium",
          variants[variant],
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
