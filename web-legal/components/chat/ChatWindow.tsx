"use client";

import { useEffect, useRef, useMemo } from "react";
import { MessageBubble } from "./MessageBubble";
import { TypingIndicator } from "./TypingIndicator";
import type { Message } from "@/lib/types";

interface Props {
  messages: Message[];
  isLoading: boolean;
}

export function ChatWindow({ messages, isLoading }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);
  const prevLengthRef = useRef(0);

  useEffect(() => {
    if (messages.length !== prevLengthRef.current) {
      prevLengthRef.current = messages.length;
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages.length]);

  useEffect(() => {
    if (isLoading) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [isLoading]);

  const renderedMessages = useMemo(
    () => messages.map((msg) => <MessageBubble key={msg.id} message={msg} />),
    [messages]
  );

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center px-6">
        {/* Logo mark */}
        <div className="w-14 h-14 rounded-sm bg-ink-800 border border-ink-600 flex items-center justify-center">
          <span className="font-serif text-2xl text-copper font-bold">I</span>
        </div>
        <div>
          <p className="font-serif text-sand text-lg font-semibold mb-1">IURA AI</p>
          <p className="text-sand-muted text-sm max-w-xs leading-relaxed">
            Asistente jurídico del Estudio IURA. Consulta sobre legislación, trámites y derechos en el Perú.
          </p>
        </div>
        <div className="border border-ink-600 rounded-sm px-5 py-3 max-w-sm">
          <p className="text-xs text-sand-muted leading-relaxed">
            Selecciona el área jurídica en el panel izquierdo y escribe tu consulta para comenzar.
          </p>
        </div>
        <p className="text-xs text-ink-500 italic">
          Las respuestas son orientativas y no constituyen asesoría legal.
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto py-4 space-y-3 chat-scroll">
      {renderedMessages}
      {isLoading && <TypingIndicator />}
      <div ref={bottomRef} />
    </div>
  );
}
