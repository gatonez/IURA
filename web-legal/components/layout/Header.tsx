"use client";

export function Header() {
  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-glass-border shrink-0">
      <div className="flex items-center gap-2">
        <span className="text-2xl">⚖️</span>
        <span className="text-lg font-semibold tracking-wide text-white">
          khi<span className="text-copper">pu</span>
        </span>
      </div>
      <span className="text-xs text-gray-500">Asesor Jurídico Peruano · v2.0</span>
    </header>
  );
}
