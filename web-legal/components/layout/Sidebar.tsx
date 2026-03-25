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
    <aside className="hidden md:flex w-52 shrink-0 border-r border-ink-600 bg-ink-900 flex-col overflow-y-auto">
      {/* Header */}
      <div className="px-4 pt-5 pb-3 border-b border-ink-600">
        <div className="flex items-center gap-2 mb-1">
          <span className="w-1 h-4 bg-copper rounded-full inline-block" />
          <p className="text-xs text-sand font-semibold uppercase tracking-wider">Área de Consulta</p>
        </div>
        <p className="text-xs text-sand-muted pl-3">Selecciona la materia jurídica</p>
      </div>

      {/* Items */}
      <div className="flex-1 p-3 flex flex-col gap-1">
        {error && (
          <p className="text-xs text-red-400 bg-red-950/30 border border-red-900/40 rounded-sm px-2 py-2 m-1">
            No se pudo cargar las materias. Verifica que el backend esté activo.
          </p>
        )}

        {!error && materias.length === 0 && (
          <div className="flex flex-col gap-1.5 p-1">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-8 rounded-sm bg-ink-700 border border-ink-600 animate-pulse" />
            ))}
          </div>
        )}

        {materias.map((m) => (
          <MateriaPill key={m.id} materia={m} active={active === m.id} onClick={onSelect} />
        ))}
      </div>

      {/* Footer note */}
      <div className="px-4 py-3 border-t border-ink-600">
        <p className="text-xs text-sand-muted leading-relaxed">
          Las respuestas son orientativas. Consulte a un abogado para su caso.
        </p>
      </div>
    </aside>
  );
}
