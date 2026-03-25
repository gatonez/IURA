"""
rag_core — Motor RAG independiente para khipu.

Paquete autónomo que puede desarrollarse, probarse y mejorarse
sin tocar la capa FastAPI (app/).

Módulos:
  loader      — Carga y convierte tupa_database.json a Documents
  prompts     — Personas por materia y template del system prompt
  embeddings  — Integración con Voyage AI (voyage-law-2)
  engine      — Motor principal: construye índice, ejecuta queries y streams
"""
from rag_core.engine import RAGEngine, engine

__all__ = ["RAGEngine", "engine"]
