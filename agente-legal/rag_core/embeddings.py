"""
embeddings.py — Integración con Voyage AI para khipu.

Modelo usado: voyage-law-2
  - Especializado en recuperación semántica de texto legal
  - Supera a OpenAI text-embedding-3-large en +15% en tareas legales
  - Soporta hasta 120K tokens de entrada total

Documentación: https://docs.voyageai.com/docs/embeddings
LlamaIndex:    llama-index-embeddings-voyageai
"""
from __future__ import annotations

import os
from typing import Optional
from llama_index.embeddings.voyageai import VoyageEmbedding

VOYAGE_LAW_MODEL = "voyage-law-2"


def build_voyage_embed(api_key: Optional[str] = None) -> VoyageEmbedding:
    """
    Construye el modelo de embeddings Voyage AI voyage-law-2.

    Args:
        api_key: Clave de API de Voyage AI. Si es None, lee VOYAGE_API_KEY del entorno.

    Returns:
        VoyageEmbedding listo para usar con LlamaIndex.
    """
    key = api_key or os.environ.get("VOYAGE_API_KEY", "")
    if not key:
        raise EnvironmentError(
            "VOYAGE_API_KEY no encontrada. "
            "Obtén una clave en https://www.voyageai.com y agrégala al .env"
        )

    return VoyageEmbedding(
        api_key=key,
        model_name=VOYAGE_LAW_MODEL,
        # "document" optimiza para indexación; usa "query" en búsqueda si es necesario
        input_type="document",
    )
