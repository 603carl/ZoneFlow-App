"use client";

import { cn } from "@/lib/utils";
import { forwardRef } from "react";

export type ButtonVariant = "primary" | "outline" | "ghost" | "link";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  asChild?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = "primary", size = "md", ...props },
  ref
) {
  const base =
    "inline-flex items-center justify-center rounded-[var(--radius-md)] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed";

  const sizes: Record<ButtonSize, string> = {
    sm: "h-9 px-3 text-sm",
    md: "h-11 px-5 text-[15px]",
    lg: "h-12 px-6 text-base",
  };

  const variants: Record<ButtonVariant, string> = {
    primary:
      "bg-[var(--primary)] text-white hover:brightness-95 focus-visible:ring-[var(--primary)] ring-offset-background",
    outline:
      "border border-[color-mix(in oklab,var(--foreground) 14%, transparent)] text-[var(--foreground)] hover:bg-[color-mix(in oklab,var(--primary) 8%, transparent)]",
    ghost: "text-[var(--foreground)] hover:bg-[color-mix(in oklab,var(--foreground) 6%, transparent)]",
    link: "text-[var(--primary)] underline-offset-4 hover:underline px-0 h-auto",
  };

  return (
    <button ref={ref} className={cn(base, sizes[size], variants[variant], className)} {...props} />
  );
});