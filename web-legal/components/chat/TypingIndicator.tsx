export function TypingIndicator() {
  return (
    <div className="flex items-center gap-2 px-4 py-3 h-10">
      <div className="w-6 h-6 rounded-sm bg-ink-700 border border-ink-500 flex items-center justify-center shrink-0">
        <span className="text-copper text-xs font-bold font-serif">I</span>
      </div>
      <span className="text-xs text-sand-muted">IURA AI está analizando</span>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-copper animate-bounce"
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </div>
  );
}
