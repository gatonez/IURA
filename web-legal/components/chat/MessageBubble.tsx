import { memo } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSanitize from "rehype-sanitize";
import type { Message } from "@/lib/types";

interface Props {
  message: Message;
}

// memo: evita re-renderizar mensajes anteriores cuando llegan nuevos tokens
export const MessageBubble = memo(function MessageBubble({ message }: Props) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} px-4`}>
      <div
        className={`
          max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed
          ${
            isUser
              ? "bg-copper-muted border border-copper-border text-white rounded-br-sm"
              : "bg-glass-bg border border-glass-border text-gray-200 rounded-bl-sm"
          }
        `}
      >
        {isUser ? (
          <p>{message.content}</p>
        ) : (
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeSanitize]}
            components={{
              p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
              ul: ({ children }) => <ul className="list-disc pl-4 mb-2">{children}</ul>,
              ol: ({ children }) => <ol className="list-decimal pl-4 mb-2">{children}</ol>,
              li: ({ children }) => <li className="mb-1">{children}</li>,
              strong: ({ children }) => <strong className="text-copper-light font-semibold">{children}</strong>,
              h3: ({ children }) => <h3 className="text-copper font-semibold mt-3 mb-1">{children}</h3>,
              code: ({ children }) => (
                <code className="bg-black-soft px-1 py-0.5 rounded text-xs font-mono">{children}</code>
              ),
            }}
          >
            {message.content}
          </ReactMarkdown>
        )}

        {message.sources && message.sources.length > 0 && (
          <div className="mt-3 pt-2 border-t border-glass-border">
            <p className="text-xs text-gray-500 mb-1">Fuentes:</p>
            <div className="flex flex-wrap gap-1">
              {message.sources.map((src) => (
                <span key={src} className="text-xs bg-copper-glow text-copper px-2 py-0.5 rounded-full border border-copper-border">
                  {src}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}, (prev, next) =>
  prev.message.id === next.message.id &&
  prev.message.content === next.message.content &&
  prev.message.sources === next.message.sources
);
