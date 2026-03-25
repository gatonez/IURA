"use client";

import type { Materia } from "@/lib/types";

interface Props {
  materia: Materia;
  active: boolean;
  onClick: (id: string) => void;
}

export function MateriaPill({ materia, active, onClick }: Props) {
  return (
    <button
      onClick={() => onClick(materia.id)}
      className={`
        px-3 py-1.5 rounded-full text-sm border transition-all duration-200 text-left whitespace-nowrap
        ${
          active
            ? "bg-copper-muted border-copper-border text-white shadow-[0_0_15px_rgba(184,115,51,0.1)]"
            : "bg-glass-bg border-glass-border text-gray-400 hover:border-copper-border hover:text-gray-200"
        }
      `}
    >
      {materia.label}
    </button>
  );
}
