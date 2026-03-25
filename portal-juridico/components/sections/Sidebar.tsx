import Link from "next/link";
import { PUBLICATIONS, NORMAS_RECIENTES, JURISPRUDENCIA } from "@/lib/data";
import { ArticleCard } from "@/components/cards/ArticleCard";

export function Sidebar() {
  const recent = PUBLICATIONS.slice(0, 4);

  return (
    <aside className="flex flex-col gap-8">
      {/* Recent publications */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <span className="w-1 h-5 bg-copper rounded-full inline-block" />
          <h3 className="text-sand font-semibold text-sm uppercase tracking-wider">Publicaciones Recientes</h3>
        </div>
        <div>
          {recent.map((pub) => (
            <ArticleCard key={pub.id} article={pub} variant="compact" />
          ))}
        </div>
      </div>

      {/* Contact CTA */}
      <div id="contacto" className="bg-ink-800 border border-copper-dark/40 rounded-sm p-5">
        <span className="text-2xs text-copper font-semibold uppercase tracking-wider">Consulta Inicial</span>
        <h3 className="font-serif text-sand font-bold text-lg mt-2 mb-2">¿Necesita asesoría legal?</h3>
        <p className="text-sand-muted text-sm mb-4 leading-relaxed">
          Contáctenos para una evaluación preliminar de su caso sin compromiso.
        </p>
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-sand-muted">
            <span className="text-copper">✆</span>
            <a href="tel:+5112345678" className="hover:text-copper transition-colors">+51 (1) 234-5678</a>
          </div>
          <div className="flex items-center gap-2 text-sm text-sand-muted">
            <span className="text-copper">✉</span>
            <a href="mailto:contacto@iura.pe" className="hover:text-copper transition-colors">contacto@iura.pe</a>
          </div>
          <div className="flex items-center gap-2 text-sm text-sand-muted">
            <span className="text-copper">◎</span>
            <span>Av. Larco 1301, Miraflores, Lima</span>
          </div>
        </div>
        <a
          href="mailto:contacto@iura.pe"
          className="block w-full bg-copper hover:bg-copper-dark text-white text-sm font-semibold py-2.5 rounded text-center transition-colors"
        >
          Escribirnos
        </a>
      </div>

      {/* Normas recientes */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <span className="w-1 h-5 bg-copper rounded-full inline-block" />
          <h3 className="text-sand font-semibold text-sm uppercase tracking-wider">Normas Recientes</h3>
        </div>
        <ul className="space-y-0">
          {NORMAS_RECIENTES.map((n) => (
            <li key={n.numero} className="border-b border-ink-600 last:border-0 py-3">
              <span className="text-2xs text-copper font-semibold block mb-0.5">{n.numero}</span>
              <Link href="#" className="text-sm text-sand hover:text-copper transition-colors leading-snug">
                {n.titulo}
              </Link>
              <span className="text-2xs text-sand-muted block mt-0.5">{n.fecha}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Jurisprudencia */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <span className="w-1 h-5 bg-copper rounded-full inline-block" />
          <h3 className="text-sand font-semibold text-sm uppercase tracking-wider">Jurisprudencia de Interés</h3>
        </div>
        <ul className="space-y-0">
          {JURISPRUDENCIA.map((j) => (
            <li key={j.exp} className="border-b border-ink-600 last:border-0 py-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-2xs bg-ink-700 border border-ink-500 text-sand-muted px-1.5 py-0.5 rounded font-mono">
                  {j.tribunal}
                </span>
                <span className="text-2xs text-sand-muted font-mono truncate">{j.exp}</span>
              </div>
              <Link href="#" className="text-sm text-sand hover:text-copper transition-colors leading-snug">
                {j.tema}
              </Link>
              <span className="text-2xs text-sand-muted block mt-0.5">{j.fecha}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
