"""
vector_store.py — MongoDB Atlas Vector Search con connection pooling.

Usa un cliente pymongo singleton para evitar conexiones redundantes.
Verifica que el índice vectorial exista antes de servir consultas.

voyage-law-2 → 1024 dimensiones, similaridad cosine.
"""
from __future__ import annotations

import logging
from typing import Optional

import pymongo
from llama_index.vector_stores.mongodb import MongoDBAtlasVectorSearch

logger = logging.getLogger(__name__)

VOYAGE_LAW_2_DIMENSIONS = 1024

# ── Singleton del cliente MongoDB ────────────────────────────────────────────
_mongo_client: Optional[pymongo.MongoClient] = None


def get_mongo_client(mongodb_uri: str) -> pymongo.MongoClient:
    """Devuelve el cliente singleton con connection pooling configurado."""
    global _mongo_client
    if _mongo_client is None:
        _mongo_client = pymongo.MongoClient(
            mongodb_uri,
            maxPoolSize=50,
            minPoolSize=5,
            serverSelectionTimeoutMS=5000,
            connectTimeoutMS=5000,
        )
        try:
            _mongo_client.admin.command("ping")
            logger.info("Conectado a MongoDB Atlas (pool min=5 max=50)")
        except Exception as e:
            _mongo_client = None
            raise ConnectionError(f"No se pudo conectar a MongoDB Atlas: {e}") from e
    return _mongo_client


def build_vector_store(
    mongodb_uri: str,
    db_name: str = "khipu",
    collection_name: str = "legal_docs",
    index_name: str = "vector_index",
) -> MongoDBAtlasVectorSearch:
    """
    Construye y valida el vector store de Atlas.

    Lanza IndexError si el índice vectorial no existe.
    Ejecuta scripts/create_atlas_index.py para crearlo.
    """
    if not mongodb_uri:
        raise EnvironmentError(
            "MONGODB_URI no encontrada. "
            "Copia el connection string desde Atlas → Connect → Drivers."
        )

    client = get_mongo_client(mongodb_uri)
    collection = client[db_name][collection_name]

    # Verificar que el índice vectorial exista
    try:
        existing = [idx.get("name") for idx in collection.list_search_indexes()]
        if index_name not in existing:
            raise IndexError(
                f"El índice vectorial '{index_name}' no existe en {db_name}.{collection_name}. "
                "Ejecuta: python scripts/create_atlas_index.py"
            )
        logger.info("Índice vectorial '%s' verificado en Atlas", index_name)
    except IndexError:
        raise
    except Exception as e:
        logger.warning("No se pudo verificar el índice (puede ser normal en Atlas free tier): %s", e)

    return MongoDBAtlasVectorSearch(
        mongodb_client=client,
        db_name=db_name,
        collection_name=collection_name,
        vector_index_name=index_name,
    )
