"use client";

import { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { ChatWindow } from "@/components/chat/ChatWindow";
import { InputBar } from "@/components/chat/InputBar";
import { useChat } from "@/hooks/useChat";
import { fetchMaterias } from "@/lib/api";
import type { Materia } from "@/lib/types";

export default function ChatPage() {
  const [materias, setMaterias] = useState<Materia[]>([]);
  const [materiasError, setMateriasError] = useState(false);
  const [activeMateria, setActiveMateria] = useState("General");

  const { messages, sendMessage, isLoading, error, clearMessages } = useChat(activeMateria);

  useEffect(() => {
    fetchMaterias()
      .then((data) => {
        if (data.length === 0) setMateriasError(true);
        else setMaterias(data);
      })
      .catch(() => setMateriasError(true));
  }, []);

  const handleSelectMateria = (id: string) => {
    if (id !== activeMateria) {
      setActiveMateria(id);
      clearMessages();
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          materias={materias}
          active={activeMateria}
          onSelect={handleSelectMateria}
          error={materiasError}
        />
        <main className="flex flex-col flex-1 overflow-hidden">
          {error && (
            <div className="mx-4 mt-3 px-3 py-2 rounded-lg bg-red-950/30 border border-red-900/40 text-red-400 text-xs shrink-0">
              {error}
            </div>
          )}
          <ChatWindow messages={messages} isLoading={isLoading} />
          <InputBar onSend={sendMessage} disabled={isLoading} />
        </main>
      </div>
    </div>
  );
}
