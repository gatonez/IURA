"""
scripts/create_atlas_index.py — Crea el índice vectorial en MongoDB Atlas.

Debe ejecutarse UNA SOLA VEZ antes de hacer la primera ingesta.
Usa la API de Atlas para crear el índice de búsqueda vectorial.

Ejecutar:
    python scripts/create_atlas_index.py

Requiere en .env:
    MONGODB_URI=...
    MONGODB_DB=khipu
    MONGODB_COLLECTION=legal_docs
    MONGODB_INDEX=vector_index

IMPORTANTE: voyage-law-2 genera vectores de 1024 dimensiones.
El índice debe configurarse con numDimensions=1024.
"""
import sys
import os
import logging

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from dotenv import load_dotenv
load_dotenv()

logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")
logger = logging.getLogger(__name__)

import pymongo
from app.config import settings


# Definición del índice vectorial para voyage-law-2 (1024 dimensiones)
VECTOR_INDEX_DEFINITION = {
    "fields": [
        {
            "type": "vector",
            "path": "embedding",
            "numDimensions": 1024,
            "similarity": "cosine",
        },
        # Filtros por metadatos (permiten búsqueda por materia, institución, etc.)
        {
            "type": "filter",
            "path": "metadata.materia",
        },
        {
            "type": "filter",
            "path": "metadata.institucion",
        },
    ]
}


def main():
    if not settings.mongodb_uri:
        logger.error("MONGODB_URI no encontrada en .env — abortando.")
        sys.exit(1)

    client = pymongo.MongoClient(settings.mongodb_uri)

    try:
        client.admin.command("ping")
        logger.info("Conectado a MongoDB Atlas.")
    except Exception as e:
        logger.error("No se pudo conectar a Atlas: %s", e)
        sys.exit(1)

    db = client[settings.mongodb_db]
    collection = db[settings.mongodb_collection]

    # Verificar si el índice ya existe
    existing = list(collection.list_search_indexes())
    existing_names = [idx.get("name") for idx in existing]

    if settings.mongodb_index in existing_names:
        logger.info("El índice '%s' ya existe — nada que hacer.", settings.mongodb_index)
        client.close()
        return

    # Crear el índice
    logger.info(
        "Creando índice vectorial '%s' en %s.%s (1024 dims, cosine)...",
        settings.mongodb_index, settings.mongodb_db, settings.mongodb_collection,
    )

    collection.create_search_index(
        {
            "name": settings.mongodb_index,
            "type": "vectorSearch",
            "definition": VECTOR_INDEX_DEFINITION,
        }
    )

    logger.info("Índice creado exitosamente.")
    logger.info("Espera ~1 minuto a que Atlas lo active, luego ejecuta scripts/ingest.py")
    client.close()


if __name__ == "__main__":
    main()
