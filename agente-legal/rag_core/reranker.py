"""
reranker.py — Reranker Voyage AI para khipu.

Modelo: rerank-2.5-lite
  - Contexto: 32K tokens
  - Optimizado para velocidad con alta precisión
  - Instrucción-following (puede recibir context hint)

Flujo de 2 etapas:
  1. Atlas Vector Search  → similarity_top_k candidatos (alta cobertura)
  2. VoyageAIRerank       → top_n más relevantes  (alta precisión)
  └─► LLM recibe solo los mejores fragmentos

Documentación: https://docs.voyageai.com/docs/reranker
LlamaIndex:    llama-index-postprocessor-voyageai-rerank
"""
from __future__ import annotations

import logging
import os
from typing import Optional

from llama_index.postprocessor.voyageai_rerank import VoyageAIRerank

logger = logging.getLogger(__name__)

RERANK_MODEL = "rerank-2.5-lite"


def build_reranker(
    api_key: Optional[str] = None,
    top_n: int = 5,
) -> VoyageAIRerank:
    """
    Construye el reranker Voyage AI (rerank-2.5-lite).

    Args:
        api_key: Clave Voyage AI. Si es None, lee VOYAGE_API_KEY del entorno.
        top_n:   Número de documentos a devolver tras el reranking.
                 El query engine debe recuperar más candidatos que top_n
                 (se recomienda similarity_top_k = top_n * 3).

    Returns:
        VoyageAIRerank listo para usar como node_postprocessor.
    """
    key = api_key or os.environ.get("VOYAGE_API_KEY", "")
    if not key:
        raise EnvironmentError(
            "VOYAGE_API_KEY no encontrada. "
            "Necesaria tanto para embeddings (voyage-law-2) como para reranking (rerank-2.5-lite)."
        )

    logger.info("Reranker configurado: %s | top_n=%d", RERANK_MODEL, top_n)

    return VoyageAIRerank(
        api_key=key,
        model=RERANK_MODEL,
        top_n=top_n,
    )
