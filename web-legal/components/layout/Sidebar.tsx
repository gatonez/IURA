"use client";

import { MateriaPill } from "@/components/ui/MateriaPill";
import type { Materia } from "@/lib/types";

interface Props {
  materias: Materia[];
  active: string;
  onSelect: (id: string) => void;
  error?: boolean;
}

export function Sidebar({ materias, active, onSelect, error }: Props) {
  return (
    <aside className="hidden md:flex w-52 shrink-0 border-r border-glass-border p-4 flex-col gap-2 overflow-y-auto">
      <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">Materia</p>

      {error && (
        <p className="text-xs text-red-400 bg-red-950/30 border border-red-900/40 rounded-lg px-2 py-1.5">
          No se pudo cargar las materias. Verifica que el backend esté corriendo.
        </p>
      )}

      {!error && materias.length === 0 && (
        <div className="flex flex-col gap-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-8 rounded-full bg-glass-bg border border-glass-border animate-pulse" />
          ))}
        </div>
      )}

      {materias.map((m) => (
        <MateriaPill key={m.id} materia={m} active={active === m.id} onClick={onSelect} />
      ))}
    </aside>
  );
}
