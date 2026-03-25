import { memo } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSanitize from "rehype-sanitize";
import type { Message } from "@/lib/types";

interface Props {
  message: Message;
}

export const MessageBubble = memo(function MessageBubble({ message }: Props) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} px-4`}>
      {/* Avatar — solo para mensajes del asistente */}
      {!isUser && (
        <div className="w-6 h-6 rounded-sm bg-ink-700 border border-ink-500 flex items-center justify-center mr-2 mt-1 shrink-0">
          <span className="text-copper text-xs font-bold font-serif">I</span>
        </div>
      )}

      <div
        className={`
          max-w-[75%] rounded-sm px-4 py-3 text-sm leading-relaxed
          ${isUser
            ? "bg-copper-muted border border-copper-border text-sand rounded-br-none"
            : "bg-ink-800 border border-ink-600 text-sand-dark rounded-bl-none"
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
              p:      ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
              ul:     ({ children }) => <ul className="list-disc pl-4 mb-2 space-y-1">{children}</ul>,
              ol:     ({ children }) => <ol className="list-decimal pl-4 mb-2 space-y-1">{children}</ol>,
              li:     ({ children }) => <li>{children}</li>,
              strong: ({ children }) => <strong className="text-copper-light font-semibold">{children}</strong>,
              h2:     ({ children }) => <h2 className="font-serif text-sand font-bold text-base mt-3 mb-2">{children}</h2>,
              h3:     ({ children }) => <h3 className="font-serif text-copper font-semibold mt-3 mb-1">{children}</h3>,
              blockquote: ({ children }) => (
                <blockquote className="border-l-2 border-copper-dark pl-3 text-sand-muted italic my-2">{children}</blockquote>
              ),
              code: ({ children }) => (
                <code className="bg-ink-700 border border-ink-500 px-1 py-0.5 rounded-sm text-xs font-mono text-sand-dark">{children}</code>
              ),
            }}
          >
            {message.content}
          </ReactMarkdown>
        )}

        {message.sources && message.sources.length > 0 && (
          <div className="mt-3 pt-2 border-t border-ink-500">
            <p className="text-xs text-sand-muted mb-1.5 font-medium uppercase tracking-wider">Fuentes</p>
            <div className="flex flex-wrap gap-1.5">
              {message.sources.map((src) => (
                <span
                  key={src}
                  className="text-xs bg-ink-700 border border-copper-border text-copper px-2 py-0.5 rounded-sm"
                >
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
