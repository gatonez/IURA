"use client";

import { useState, KeyboardEvent } from "react";
import { CopperButton } from "@/components/ui/CopperButton";

interface Props {
  onSend: (prompt: string) => void;
  disabled: boolean;
}

const MAX_CHARS = 5000;

export function InputBar({ onSend, disabled }: Props) {
  const [value, setValue] = useState("");

  const handleSend = () => {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // No slice — previene estado si ya está en el límite, sin crear strings extras
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const next = e.target.value;
    if (next.length <= MAX_CHARS) setValue(next);
  };

  const charCount = value.length;
  const nearLimit = charCount > MAX_CHARS * 0.9;

  return (
    <div className="shrink-0 px-4 py-4 border-t border-glass-border">
      <div className="max-w-3xl mx-auto">
        <div className="relative flex items-end gap-2 bg-[rgba(20,20,20,0.7)] backdrop-blur-lg border border-glass-border rounded-3xl px-4 py-3 focus-within:border-copper-border transition-colors">
          <textarea
            value={value}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder="Escribe tu consulta legal… (Enter para enviar)"
            disabled={disabled}
            rows={1}
            className="flex-1 bg-transparent text-sm text-gray-200 placeholder-gray-600 resize-none outline-none max-h-40 overflow-y-auto"
            style={{ scrollbarWidth: "none" }}
          />
          <div className="flex items-center gap-2 shrink-0">
            {charCount > 0 && (
              <span className={`text-xs ${nearLimit ? "text-copper" : "text-gray-600"}`}>
                {charCount}/{MAX_CHARS}
              </span>
            )}
            <CopperButton onClick={handleSend} disabled={disabled || !value.trim()} className="px-3 py-1.5 text-xs">
              {disabled ? "…" : "Enviar"}
            </CopperButton>
          </div>
        </div>
        <p className="text-xs text-gray-700 text-center mt-2">
          khipu puede cometer errores. Verifica con un profesional legal.
        </p>
      </div>
    </div>
  );
}
