export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: string[];
}

export interface ChatRequest {
  prompt: string;
  materia: string;
  session_id?: string;
}

export interface Materia {
  id: string;
  label: string;
  icon: string;
}
