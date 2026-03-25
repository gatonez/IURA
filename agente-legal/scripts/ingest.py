"""
scripts/ingest.py — Ingesta de documentos legales en MongoDB Atlas.

Carga tupa_database.json, genera embeddings con voyage-law-2
y los almacena en la colección de Atlas configurada en .env.

Ejecutar una sola vez (o cuando cambies los documentos):
    python scripts/ingest.py

Requiere en .env:
    VOYAGE_API_KEY=...
    MONGODB_URI=...
    DEMO_MODE=false
"""
import sys
import os
import logging

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from dotenv import load_dotenv
load_dotenv()

logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")
logger = logging.getLogger(__name__)

from app.config import settings
from rag_core.loader import load_tupa_documents
from rag_core.embeddings import build_voyage_embed
from rag_core.vector_store import build_vector_store
from llama_index.core import VectorStoreIndex, StorageContext, Settings as LlamaSettings
from llama_index.llms.ollama import Ollama


def main():
    if not settings.voyage_api_key:
        logger.error("VOYAGE_API_KEY no encontrada en .env — abortando.")
        sys.exit(1)
    if not settings.mongodb_uri:
        logger.error("MONGODB_URI no encontrada en .env — abortando.")
        sys.exit(1)

    logger.info("Iniciando ingesta → Atlas db=%s col=%s", settings.mongodb_db, settings.mongodb_collection)

    LlamaSettings.llm = Ollama(
        model=settings.llm_model,
        base_url=settings.ollama_base_url,
        request_timeout=settings.ollama_timeout,
    )
    LlamaSettings.embed_model = build_voyage_embed(settings.voyage_api_key)

    vector_store = build_vector_store(
        mongodb_uri=settings.mongodb_uri,
        db_name=settings.mongodb_db,
        collection_name=settings.mongodb_collection,
        index_name=settings.mongodb_index,
    )

    logger.info("Cargando documentos desde tupa_database.json...")
    documents = load_tupa_documents()
    logger.info("%d documentos cargados.", len(documents))

    logger.info("Generando embeddings con voyage-law-2 e insertando en Atlas...")
    storage_context = StorageContext.from_defaults(vector_store=vector_store)
    VectorStoreIndex.from_documents(documents, storage_context=storage_context, show_progress=True)

    logger.info("Ingesta completada. Documentos disponibles en Atlas.")
    logger.info("Siguiente paso: asegúrate de tener el índice vectorial creado (scripts/create_atlas_index.py)")


if __name__ == "__main__":
    main()
