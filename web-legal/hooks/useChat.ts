"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { streamChat } from "@/lib/api";
import type { Message } from "@/lib/types";

export function useChat(materia: string) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Cancelar stream en curso al cambiar materia o desmontar
  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, [materia]);

  const sendMessage = useCallback(
    async (prompt: string) => {
      if (!prompt.trim()) return;

      // Cancelar cualquier stream previo
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setError(null);
      const assistantId = crypto.randomUUID();

      setMessages((prev) => [
        ...prev,
        { id: crypto.randomUUID(), role: "user", content: prompt },
        { id: assistantId, role: "assistant", content: "" },
      ]);
      setIsLoading(true);

      try {
        const response = await streamChat(prompt, materia, controller.signal);

        if (!response.ok) {
          const data = await response.json().catch(() => ({}));
          throw new Error(data.error ?? `Error ${response.status}`);
        }

        const reader = response.body?.getReader();
        if (!reader) throw new Error("Sin stream disponible.");

        const decoder = new TextDecoder();
        let buffer = "";

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";

          for (const line of lines) {
            if (!line.startsWith("data:")) continue;
            const raw = line.slice(5).trim();
            if (!raw) continue;

            try {
              const parsed = JSON.parse(raw);

              // Validar tipos antes de usar
              if (parsed.error && typeof parsed.error === "string") {
                throw new Error(parsed.error);
              }

              if (parsed.token && typeof parsed.token === "string") {
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === assistantId
                      ? { ...m, content: m.content + parsed.token }
                      : m
                  )
                );
              }

              if (parsed.done === true) {
                const validSources = Array.isArray(parsed.sources)
                  ? (parsed.sources as unknown[]).filter(
                      (s): s is string => typeof s === "string" && s.length < 500
                    )
                  : [];
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === assistantId ? { ...m, sources: validSources } : m
                  )
                );
              }
            } catch (parseErr) {
              if (parseErr instanceof SyntaxError) continue;
              throw parseErr;
            }
          }
        }
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;
        const msg = err instanceof Error ? err.message : "Error desconocido";
        setError(msg);
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId ? { ...m, content: `⚠️ ${msg}` } : m
          )
        );
      } finally {
        setIsLoading(false);
      }
    },
    [materia] // isLoading eliminado del dep array — evita re-creación innecesaria
  );

  const clearMessages = useCallback(() => {
    abortRef.current?.abort();
    setMessages([]);
    setError(null);
  }, []);

  return { messages, sendMessage, isLoading, error, clearMessages };
}
