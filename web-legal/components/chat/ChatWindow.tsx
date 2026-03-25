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

  // Scroll solo cuando se agrega un mensaje nuevo, no en cada token
  useEffect(() => {
    if (messages.length !== prevLengthRef.current) {
      prevLengthRef.current = messages.length;
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages.length]);

  // Scroll al aparecer el TypingIndicator
  useEffect(() => {
    if (isLoading) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [isLoading]);

  // Memoizar la lista para no re-renderizar burbujas pasadas
  const renderedMessages = useMemo(
    () => messages.map((msg) => <MessageBubble key={msg.id} message={msg} />),
    [messages]
  );

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-3 text-center px-6">
        <span className="text-4xl">⚖️</span>
        <p className="text-gray-400 text-sm max-w-xs">
          Consulta sobre trámites legales peruanos: SUNAT, Indecopi, Poder Judicial, SUNARP y más.
        </p>
        <p className="text-xs text-gray-600">Selecciona una materia en el panel izquierdo para comenzar.</p>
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
