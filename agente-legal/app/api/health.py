import logging
import httpx
from fastapi import APIRouter
from app.config import settings
from app.rag.engine import engine

logger = logging.getLogger(__name__)
router = APIRouter()


async def _check_ollama() -> bool:
    try:
        async with httpx.AsyncClient(timeout=3.0) as client:
            resp = await client.get(f"{settings.ollama_base_url}/api/tags")
            return resp.status_code == 200
    except (httpx.TimeoutException, httpx.ConnectError) as e:
        logger.debug("Ollama no disponible: %s", e)
    except Exception as e:
        logger.warning("Error inesperado al verificar Ollama: %s", e)
    return False


@router.get("/health")
async def health():
    ollama_ok = await _check_ollama()
    return {
        "status": "ok" if engine.is_loaded else "degraded",
        "index_loaded": engine.is_loaded,
        "ollama_reachable": ollama_ok,
        "demo_mode": engine.demo_mode,
    }


@router.get("/ready")
async def ready():
    """Readiness probe: devuelve 200 solo cuando el motor RAG está completamente cargado."""
    if not engine.is_loaded:
        from fastapi.responses import JSONResponse
        return JSONResponse(status_code=503, content={"ready": False})
    return {"ready": True}
