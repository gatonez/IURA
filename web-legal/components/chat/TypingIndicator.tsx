export function TypingIndicator() {
  return (
    <div className="flex items-center gap-1 px-4 py-3 h-10">
      <span className="text-xs text-gray-500 mr-1">khipu está analizando</span>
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
