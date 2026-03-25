"use client";

import Link from "next/link";

export function Header() {
  return (
    <header className="shrink-0 bg-ink-900 border-b border-ink-600">
      {/* Copper accent line */}
      <div className="copper-rule" />

      <div className="flex items-center justify-between px-6 py-3">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <Link href="http://localhost:3002" className="flex flex-col leading-none group">
            <span className="font-serif text-xl text-sand font-bold tracking-tight">
              <span className="text-copper">IURA</span>
              <span className="text-sand-muted font-sans font-medium text-sm ml-1.5">AI</span>
            </span>
            <span className="text-[0.6rem] text-sand-muted tracking-widest uppercase mt-0.5">
              Asistente Jurídico
            </span>
          </Link>

          <span className="hidden sm:block w-px h-6 bg-ink-500" />

          <span className="hidden sm:block text-xs text-sand-muted italic font-serif">
            Estudio Jurídico IURA
          </span>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <span className="hidden md:block text-xs text-sand-muted">
            Consultas legales · Legislación peruana
          </span>
          <Link
            href="http://localhost:3002"
            className="text-xs text-copper hover:text-copper-light border border-copper-border hover:border-copper px-3 py-1.5 rounded-sm transition-colors font-medium"
          >
            ← Volver al Portal
          </Link>
        </div>
      </div>
    </header>
  );
}
