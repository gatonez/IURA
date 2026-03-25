import type { Materia } from "./types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export async function fetchMaterias(): Promise<Materia[]> {
  const res = await fetch(`${API_BASE}/materias`);
  if (!res.ok) return [];
  const data = await res.json();
  return data.materias ?? [];
}

export async function checkHealth(): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/health`, { cache: "no-store" });
    const data = await res.json();
    return data.status === "ok";
  } catch {
    return false;
  }
}

/**
 * Opens an SSE stream to POST /chat.
 * Returns the raw Response so the caller can read the stream.
 */
export async function streamChat(
  prompt: string,
  materia: string,
  signal?: AbortSignal
): Promise<Response> {
  return fetch(`${API_BASE}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt, materia }),
    signal,
  });
}
