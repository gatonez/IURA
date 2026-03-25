import Link from "next/link";
import { PRACTICE_AREAS } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-ink-900 border-t border-ink-600 mt-4">
      <div className="copper-rule" />

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex flex-col leading-none mb-4">
              <span className="font-serif text-3xl text-sand font-bold">
                <span className="text-copper">IURA</span>
              </span>
              <span className="text-2xs text-sand-muted tracking-widest uppercase mt-0.5">
                Estudio Jurídico
              </span>
            </Link>
            <p className="text-sm text-sand-muted leading-relaxed mb-4">
              Asesoría jurídica especializada para personas naturales y empresas en Lima, Perú.
            </p>
            <div className="space-y-1.5 text-sm text-sand-muted">
              <p className="flex items-center gap-2">
                <span className="text-copper text-xs">✆</span>
                <a href="tel:+5112345678" className="hover:text-copper transition-colors">+51 (1) 234-5678</a>
              </p>
              <p className="flex items-center gap-2">
                <span className="text-copper text-xs">✉</span>
                <a href="mailto:contacto@iura.pe" className="hover:text-copper transition-colors">contacto@iura.pe</a>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-copper text-xs mt-0.5">◎</span>
                <span>Av. Larco 1301, Miraflores<br />Lima, Perú</span>
              </p>
            </div>
          </div>

          {/* Practice areas */}
          <div>
            <h4 className="text-sand font-semibold text-sm mb-4 uppercase tracking-wider">Áreas de Práctica</h4>
            <ul className="space-y-2">
              {PRACTICE_AREAS.map((area) => (
                <li key={area.id}>
                  <Link href={`#${area.slug}`} className="text-sand-muted text-sm hover:text-copper transition-colors">
                    {area.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* The firm */}
          <div>
            <h4 className="text-sand font-semibold text-sm mb-4 uppercase tracking-wider">El Estudio</h4>
            <ul className="space-y-2">
              {[
                ["Inicio",         "/"],
                ["Socios Fundadores", "#miembros"],
                ["Publicaciones",  "#publicaciones"],
                ["Áreas de Práctica", "#areas"],
                ["Contacto",       "#contacto"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-sand-muted text-sm hover:text-copper transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sand font-semibold text-sm mb-4 uppercase tracking-wider">Legal</h4>
            <ul className="space-y-2">
              {[
                ["Política de Privacidad", "/privacidad"],
                ["Términos de Uso",        "/terminos"],
                ["Aviso Legal",            "/aviso-legal"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-sand-muted text-sm hover:text-copper transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 p-4 bg-ink-800 border border-ink-600 rounded-sm">
              <p className="text-2xs text-sand-muted leading-relaxed">
                La información publicada en este sitio tiene carácter orientativo y no constituye asesoría legal. Consulte a un abogado para su caso específico.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Subfooter */}
      <div className="border-t border-ink-700 bg-ink">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-sand-muted">
          <span>© 2026 Estudio Jurídico IURA. Todos los derechos reservados.</span>
          <span>Lima, Perú · Colegio de Abogados de Lima</span>
        </div>
      </div>
    </footer>
  );
}
