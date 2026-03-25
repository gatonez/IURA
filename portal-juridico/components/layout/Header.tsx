"use client";

import { useState } from "react";
import Link from "next/link";
import { PRACTICE_AREAS } from "@/lib/data";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-ink-900 border-b border-ink-600 sticky top-0 z-50">
      {/* Top bar */}
      <div className="border-b border-ink-700 py-1.5 px-4 hidden md:flex items-center justify-between max-w-7xl mx-auto">
        <span className="text-sand-muted text-xs tracking-wide">
          Estudio Jurídico IURA &nbsp;·&nbsp; Lima, Perú &nbsp;·&nbsp; Asesoría legal especializada
        </span>
        <div className="flex items-center gap-4 text-xs text-sand-muted">
          <Link href="#contacto" className="hover:text-copper transition-colors">Contacto</Link>
          <Link href="#miembros" className="hover:text-copper transition-colors">El Estudio</Link>
          <a href="tel:+5112345678" className="hover:text-copper transition-colors">+51 (1) 234-5678</a>
        </div>
      </div>

      {/* Logo row */}
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
        <Link href="/" className="group flex flex-col leading-none">
          <span className="font-serif text-2xl md:text-3xl text-sand font-bold tracking-tight">
            <span className="text-copper">IURA</span>
          </span>
          <span className="text-2xs text-sand-muted tracking-widest uppercase font-sans mt-0.5">
            Estudio Jurídico
          </span>
        </Link>

        {/* Tagline center — desktop */}
        <p className="hidden md:block text-xs text-sand-muted italic font-serif flex-1 text-center px-8">
          "Defendemos sus derechos con excelencia, ética y rigor jurídico."
        </p>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <Link
            href="#contacto"
            className="inline-flex items-center gap-2 bg-copper hover:bg-copper-dark text-white text-xs font-semibold px-4 py-2 rounded transition-colors"
          >
            Consulta Inicial
          </Link>
          <a
            href="http://localhost:3001"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-copper hover:bg-copper-dark text-white text-xs font-semibold px-4 py-2 rounded transition-colors"
          >
            IURA IA
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-sand-muted hover:text-sand p-1"
          aria-label="Menú"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </div>

      {/* Copper accent */}
      <div className="copper-rule" />

      {/* Nav */}
      <nav className="hidden md:block bg-ink-800">
        <div className="max-w-7xl mx-auto px-4">
          <ul className="flex items-center text-sm">
            <li>
              <Link href="/" className="block px-3.5 py-3 text-sand hover:text-copper hover:bg-ink-700 transition-colors font-medium">
                Inicio
              </Link>
            </li>
            <li>
              <Link href="#areas" className="block px-3.5 py-3 text-sand-dark hover:text-copper hover:bg-ink-700 transition-colors font-medium">
                Áreas de Práctica
              </Link>
            </li>
            {PRACTICE_AREAS.slice(0, 5).map((area) => (
              <li key={area.id}>
                <Link
                  href={`#${area.slug}`}
                  className="block px-3 py-3 text-sand-dark hover:text-copper hover:bg-ink-700 transition-colors text-xs"
                >
                  {area.label}
                </Link>
              </li>
            ))}
            <li className="ml-auto">
              <Link href="#publicaciones" className="block px-3.5 py-3 text-sand-dark hover:text-copper hover:bg-ink-700 transition-colors font-medium">
                Publicaciones
              </Link>
            </li>
            <li>
              <Link href="#miembros" className="block px-3.5 py-3 text-copper font-semibold hover:text-copper-light transition-colors">
                Miembros
              </Link>
            </li>
            <li>
              <Link href="#contacto" className="block px-3.5 py-3 text-copper font-semibold hover:text-copper-light transition-colors">
                Contacto
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* Mobile nav */}
      {menuOpen && (
        <nav className="md:hidden bg-ink-800 border-t border-ink-600 px-4 py-3">
          <ul className="space-y-0.5">
            {[
              ["Inicio", "/"],
              ["Áreas de Práctica", "#areas"],
              ["Publicaciones", "#publicaciones"],
              ["Miembros", "#miembros"],
              ["Contacto", "#contacto"],
            ].map(([label, href]) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="block px-2 py-2.5 text-sand-dark hover:text-copper text-sm font-medium border-b border-ink-700"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
