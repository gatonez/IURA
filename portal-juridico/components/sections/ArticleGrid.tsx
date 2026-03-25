import { ArticleCard } from "@/components/cards/ArticleCard";
import { PUBLICATIONS } from "@/lib/data";

export function ArticleGrid() {
  const publications = PUBLICATIONS.filter((p) => !p.featured);

  return (
    <section id="publicaciones">
      <div className="flex items-center gap-3 mb-6">
        <span className="w-1 h-5 bg-copper rounded-full inline-block" />
        <h2 className="text-sand font-serif font-bold text-xl">Publicaciones del Estudio</h2>
        <div className="flex-1 h-px bg-ink-600" />
      </div>
      <p className="text-sand-muted text-sm mb-6 leading-relaxed">
        Análisis jurídicos elaborados por los socios de IURA sobre legislación, jurisprudencia y temas de actualidad legal.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {publications.map((pub) => (
          <ArticleCard key={pub.id} article={pub} variant="default" />
        ))}
      </div>
    </section>
  );
}
