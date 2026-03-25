"use client";

import { ButtonHTMLAttributes } from "react";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost";
}

export function CopperButton({ variant = "primary", className = "", ...props }: Props) {
  const base = "rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 flex items-center gap-2 disabled:opacity-50";
  const styles = {
    primary: "bg-copper text-black hover:bg-copper-light active:scale-95",
    ghost: "text-gray-400 hover:text-copper hover:bg-copper-glow",
  };
  return <button className={`${base} ${styles[variant]} ${className}`} {...props} />;
}
