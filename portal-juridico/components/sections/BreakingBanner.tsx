"use client";

import { useState } from "react";

const ANNOUNCEMENTS = [
  "IURA — Estudio Jurídico fundado con el compromiso de defender sus derechos con excelencia y ética",
  "Consulta inicial sin costo · Contáctenos: contacto@iura.pe · +51 (1) 234-5678",
  "Nuevas publicaciones jurídicas disponibles · Análisis de legislación y jurisprudencia peruana",
];

export function BreakingBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="bg-ink-800 border-b border-copper-dark/40 text-xs py-2 px-4">
      <div className="max-w-7xl mx-auto flex items-center gap-3">
        <span className="shrink-0 text-copper font-bold text-2xs uppercase tracking-wider border border-copper-dark px-2 py-0.5 rounded-sm">
          IURA
        </span>
        <div className="flex-1 overflow-hidden">
          <div className="flex gap-12 animate-[slide_25s_linear_infinite] whitespace-nowrap">
            {[...ANNOUNCEMENTS, ...ANNOUNCEMENTS].map((item, i) => (
              <span key={i} className="shrink-0 text-sand-muted">
                {item}
              </span>
            ))}
          </div>
        </div>
        <button
          onClick={() => setDismissed(true)}
          className="shrink-0 text-sand-muted hover:text-sand ml-2"
          aria-label="Cerrar"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
