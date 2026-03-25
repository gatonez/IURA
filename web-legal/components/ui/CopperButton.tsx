"use client";

import { ButtonHTMLAttributes } from "react";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost";
}

export function CopperButton({ variant = "primary", className = "", ...props }: Props) {
  const base = "rounded-sm px-4 py-2 text-sm font-semibold transition-colors flex items-center gap-2 disabled:opacity-50";
  const styles = {
    primary: "bg-copper hover:bg-copper-dark text-white",
    ghost:   "text-sand-muted hover:text-copper hover:bg-ink-700 border border-ink-600 hover:border-copper-border",
  };
  return <button className={`${base} ${styles[variant]} ${className}`} {...props} />;
}
