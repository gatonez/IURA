import Link from "next/link";
import type { Publication } from "@/lib/data";

interface Props {
  article: Publication;
  variant?: "default" | "horizontal" | "compact";
}

export function ArticleCard({ article, variant = "default" }: Props) {
  if (variant === "compact") {
    return (
      <Link href={`/publicacion/${article.id}`} className="group flex gap-3 py-3 border-b border-ink-600 last:border-0">
        <div
          className="w-16 h-16 rounded shrink-0"
          style={{ backgroundColor: article.imageColor ?? "#1a1a1a" }}
        />
        <div className="min-w-0">
          <span className="text-2xs text-copper font-semibold uppercase tracking-wider">{article.area}</span>
          <p className="text-sm text-sand group-hover:text-copper transition-colors font-medium leading-snug mt-0.5 line-clamp-2">
            {article.title}
          </p>
          <span className="text-2xs text-sand-muted mt-1 block">{article.date}</span>
        </div>
      </Link>
    );
  }

  if (variant === "horizontal") {
    return (
      <Link href={`/publicacion/${article.id}`} className="group flex gap-4 py-4 border-b border-ink-600 last:border-0">
        <div
          className="w-24 h-20 rounded shrink-0"
          style={{ backgroundColor: article.imageColor ?? "#1a1a1a" }}
        />
        <div className="min-w-0 flex flex-col justify-between">
          <div>
            <span className="text-2xs text-copper font-semibold uppercase tracking-wider">{article.area}</span>
            <h3 className="text-sm text-sand group-hover:text-copper transition-colors font-semibold leading-snug mt-1 line-clamp-2">
              {article.title}
            </h3>
          </div>
          <div className="flex items-center gap-2 text-2xs text-sand-muted mt-2">
            <span>{article.author}</span>
            <span>·</span>
            <span>{article.date}</span>
            <span>·</span>
            <span>{article.readTime} min</span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/publicacion/${article.id}`} className="group flex flex-col">
      <div
        className="w-full h-44 rounded-sm mb-3"
        style={{ backgroundColor: article.imageColor ?? "#1a1a1a" }}
      />
      <span className="text-2xs text-copper font-semibold uppercase tracking-wider mb-1">{article.area}</span>
      <h3 className="text-sm md:text-base text-sand group-hover:text-copper transition-colors font-semibold leading-snug line-clamp-3 mb-2 font-serif">
        {article.title}
      </h3>
      <p className="text-sm text-sand-muted leading-relaxed line-clamp-2 flex-1">
        {article.excerpt}
      </p>
      <div className="flex items-center gap-2 text-2xs text-sand-muted mt-3 pt-3 border-t border-ink-600">
        <span className="text-sand-dark font-medium">{article.author}</span>
        <span>·</span>
        <span>{article.date}</span>
        <span>·</span>
        <span>{article.readTime} min lectura</span>
      </div>
    </Link>
  );
}
