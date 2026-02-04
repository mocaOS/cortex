"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "default" | "lg";
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant = "primary", size = "default", children, ...props },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center whitespace-nowrap font-semibold uppercase tracking-wider transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 active:translate-y-px";

    const variants = {
      primary: "relative text-accent px-0 group",
      secondary:
        "border border-foreground text-foreground bg-transparent hover:bg-foreground hover:text-background px-6",
      ghost:
        "text-muted-foreground hover:text-foreground px-4 relative group",
      outline:
        "border border-border text-foreground bg-transparent hover:border-foreground px-6",
    };

    const sizes = {
      sm: "py-2 text-xs gap-2",
      default: "py-3 text-sm gap-2.5",
      lg: "py-4 text-base gap-3",
    };

    return (
      <button
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        ref={ref}
        {...props}
      >
        {children}
        {/* Animated underline for primary variant */}
        {variant === "primary" && (
          <span className="absolute bottom-0 left-0 h-0.5 w-full bg-accent transform origin-left transition-transform duration-150 group-hover:scale-x-110" />
        )}
        {/* Animated underline for ghost variant */}
        {variant === "ghost" && (
          <span className="absolute bottom-0 left-0 h-px w-full bg-foreground transform origin-left scale-x-0 transition-transform duration-150 group-hover:scale-x-100" />
        )}
      </button>
    );
  }
);
Button.displayName = "Button";

export interface ButtonLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "default" | "lg";
}

const ButtonLink = React.forwardRef<HTMLAnchorElement, ButtonLinkProps>(
  (
    { className, variant = "primary", size = "default", children, ...props },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center whitespace-nowrap font-semibold uppercase tracking-wider transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background active:translate-y-px";

    const variants = {
      primary: "relative text-accent px-0 group",
      secondary:
        "border border-foreground text-foreground bg-transparent hover:bg-foreground hover:text-background px-6",
      ghost:
        "text-muted-foreground hover:text-foreground px-4 relative group",
      outline:
        "border border-border text-foreground bg-transparent hover:border-foreground px-6",
    };

    const sizes = {
      sm: "py-2 text-xs gap-2",
      default: "py-3 text-sm gap-2.5",
      lg: "py-4 text-base gap-3",
    };

    return (
      <a
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        ref={ref}
        {...props}
      >
        {children}
        {/* Animated underline for primary variant */}
        {variant === "primary" && (
          <span className="absolute bottom-0 left-0 h-0.5 w-full bg-accent transform origin-left transition-transform duration-150 group-hover:scale-x-110" />
        )}
        {/* Animated underline for ghost variant */}
        {variant === "ghost" && (
          <span className="absolute bottom-0 left-0 h-px w-full bg-foreground transform origin-left scale-x-0 transition-transform duration-150 group-hover:scale-x-100" />
        )}
      </a>
    );
  }
);
ButtonLink.displayName = "ButtonLink";

export { Button, ButtonLink };
