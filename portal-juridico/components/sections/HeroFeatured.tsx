import Link from "next/link";

export function HeroFeatured() {
  return (
    <section className="py-16 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text */}
        <div>
          <span className="inline-block text-xs text-copper font-semibold uppercase tracking-widest border border-copper-dark/50 px-3 py-1 rounded-sm mb-6">
            Estudio Jurídico — Lima, Perú
          </span>
          <h1 className="font-serif text-4xl md:text-5xl xl:text-6xl text-sand font-bold leading-tight mb-6">
            Excelencia jurídica al servicio de sus derechos
          </h1>
          <p className="text-sand-muted text-base md:text-lg leading-relaxed mb-8">
            IURA es un estudio jurídico especializado en asesoría legal integral para personas naturales y empresas. Combinamos rigor académico, experiencia en litigación y conocimiento profundo del ordenamiento jurídico peruano para defender sus intereses con eficacia.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="#contacto"
              className="inline-flex items-center gap-2 bg-copper hover:bg-copper-dark text-white text-sm font-semibold px-6 py-3 rounded-sm transition-colors"
            >
              Solicitar Consulta
            </Link>
            <Link
              href="#areas"
              className="inline-flex items-center gap-2 border border-ink-500 hover:border-copper-dark text-sand-dark hover:text-copper text-sm font-medium px-6 py-3 rounded-sm transition-colors"
            >
              Nuestras Áreas
            </Link>
          </div>
        </div>

        {/* Stats / credentials */}
        <div className="grid grid-cols-2 gap-4">
          {[
            { value: "+20", label: "Años de experiencia combinada" },
            { value: "+500", label: "Casos resueltos exitosamente" },
            { value: "8",   label: "Áreas de práctica jurídica" },
            { value: "2",   label: "Socios fundadores especializados" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-ink-900 border border-ink-600 rounded-sm p-6 flex flex-col gap-2 hover:border-copper-dark/50 transition-colors"
            >
              <span className="font-serif text-3xl text-copper font-bold">{stat.value}</span>
              <span className="text-sand-muted text-sm leading-snug">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Values strip */}
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-ink-600 pt-10">
        {[
          {
            icon: "⚖",
            title: "Rigor Jurídico",
            desc: "Cada caso es estudiado con profundidad, aplicando la doctrina y jurisprudencia más actualizada.",
          },
          {
            icon: "◈",
            title: "Ética Profesional",
            desc: "Actuamos con absoluta transparencia, confidencialidad y compromiso con los más altos estándares éticos.",
          },
          {
            icon: "§",
            title: "Resultados",
            desc: "Orientados a obtener el mejor resultado posible para nuestros clientes en cada etapa del proceso.",
          },
        ].map((v) => (
          <div key={v.title} className="flex gap-4 items-start">
            <span className="text-copper text-xl mt-0.5 shrink-0">{v.icon}</span>
            <div>
              <h3 className="text-sand font-semibold text-sm mb-1">{v.title}</h3>
              <p className="text-sand-muted text-sm leading-relaxed">{v.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
