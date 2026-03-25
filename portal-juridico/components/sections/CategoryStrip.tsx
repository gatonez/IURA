import Link from "next/link";
import { PRACTICE_AREAS } from "@/lib/data";

const ICONS: Record<string, string> = {
  civil:          "§",
  penal:          "⚖",
  laboral:        "✦",
  constitucional: "📜",
  administrativo: "🏛",
  tributario:     "₡",
  comercial:      "◈",
  familia:        "❧",
};

export function CategoryStrip() {
  return (
    <section id="areas" className="border-y border-ink-600 bg-ink-900 py-10 mb-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-3 mb-8">
          <span className="w-1 h-5 bg-copper rounded-full inline-block" />
          <h2 className="text-sand font-serif font-bold text-xl">Áreas de Práctica</h2>
          <div className="flex-1 h-px bg-ink-600" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {PRACTICE_AREAS.map((area) => (
            <Link
              key={area.id}
              href={`#${area.slug}`}
              className="group flex flex-col items-center gap-2 p-4 rounded-sm border border-ink-600 hover:border-copper-dark hover:bg-ink-800 transition-colors text-center"
              title={area.description}
            >
              <span className="w-9 h-9 rounded-full bg-ink-700 group-hover:bg-copper-dark/20 border border-ink-500 flex items-center justify-center text-copper text-base transition-colors">
                {ICONS[area.id] ?? "§"}
              </span>
              <span className="text-2xs text-sand-muted group-hover:text-sand transition-colors leading-snug font-medium">
                {area.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
