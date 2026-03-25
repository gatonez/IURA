import json
import logging
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from sse_starlette.sse import EventSourceResponse

from app.models import ChatRequest, ChatResponse, VALID_MATERIAS
from app.rag.engine import engine
from app.middleware.rate_limit import limiter
from app.config import settings

logger = logging.getLogger(__name__)
router = APIRouter()


@router.post("/chat")
@limiter.limit(settings.rate_limit_chat)
async def chat_stream(request: Request, body: ChatRequest):
    if not engine.is_loaded:
        return JSONResponse(
            status_code=503,
            content={"error": "El modelo local no está disponible. Verifique que Ollama esté ejecutándose."},
        )

    async def event_generator():
        try:
            token_gen, sources = engine.stream_query(body.prompt, body.materia)
            for token in token_gen:
                if token:
                    yield {"data": json.dumps({"token": token})}
            yield {"data": json.dumps({"done": True, "materia_used": body.materia, "sources": sources})}
        except Exception:
            logger.exception("Error en stream_query")
            yield {"data": json.dumps({"error": "Error interno al procesar la consulta."})}

    return EventSourceResponse(event_generator())


@router.get("/chat")
@limiter.limit(settings.rate_limit_chat)
async def chat_sync(request: Request, prompt: str, materia: str = "General"):
    if not engine.is_loaded:
        return JSONResponse(
            status_code=503,
            content={"error": "El modelo local no está disponible. Verifique que Ollama esté ejecutándose."},
        )
    if not prompt.strip():
        return JSONResponse(status_code=400, content={"error": "La consulta no puede estar vacía."})

    if materia not in VALID_MATERIAS:
        materia = "General"

    try:
        result = engine.query(prompt[:5000], materia)
        return ChatResponse(**result)
    except Exception:
        logger.exception("Error en query")
        return JSONResponse(status_code=500, content={"error": "Error interno al procesar la consulta."})
