import logging
import os
from contextlib import asynccontextmanager
from fastapi import FastAPI

from app.middleware.cors import add_cors
from app.middleware.rate_limit import add_rate_limit
from app.api import health, materias, chat
from app.rag.engine import engine

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
)
logger = logging.getLogger(__name__)

_ENV = os.getenv("ENVIRONMENT", "development")


@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("Cargando índice RAG...")
    try:
        engine.load()
    except Exception:
        logger.exception("Error al cargar el índice RAG — el servidor inicia en estado degradado.")
    logger.info("API lista.")
    yield
    logger.info("Apagando servidor.")


app = FastAPI(
    title="khipu — Agente Legal Peruano",
    version="2.0.0",
    lifespan=lifespan,
    # Deshabilitar docs en producción
    docs_url="/docs" if _ENV != "production" else None,
    redoc_url=None,
)

add_cors(app)
add_rate_limit(app)

app.include_router(health.router)
app.include_router(materias.router)
app.include_router(chat.router)


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host=os.getenv("UVICORN_HOST", "127.0.0.1"),
        port=int(os.getenv("UVICORN_PORT", "8000")),
        reload=_ENV == "development",
    )
