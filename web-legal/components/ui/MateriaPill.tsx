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
        w-full px-3 py-2 rounded-sm text-sm text-left transition-colors border font-medium
        ${active
          ? "bg-copper-muted border-copper-border text-sand"
          : "bg-transparent border-ink-600 text-sand-muted hover:border-copper-border hover:text-sand hover:bg-ink-700"
        }
      `}
    >
      {active && <span className="text-copper mr-1.5 text-xs">▸</span>}
      {materia.label}
    </button>
  );
}
