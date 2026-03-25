"""
engine.py — Motor RAG principal de khipu.

Stack real: Voyage AI voyage-law-2 (embeddings) + MongoDB Atlas (vector store)
            + Ollama o OpenRouter (LLM).
Modo DEMO: sin dependencias externas, respuestas simuladas sin time.sleep.
"""
from __future__ import annotations

import logging
import os
from typing import Optional, Generator

logger = logging.getLogger(__name__)

_DEMO_MODE_DEFAULT = os.getenv("DEMO_MODE", "false").lower() == "true"

# ── Demo responses para todas las materias ──────────────────────────────────
_DEMO_RESPONSES: dict[str, str] = {
    "General": (
        "## Consulta Legal\n\n"
        "Soy **khipu**, tu asesor jurídico peruano. Estoy en **modo demo**.\n\n"
        "Puedo orientarte sobre trámites ante:\n"
        "- SUNAT · Indecopi · Poder Judicial · SUNARP\n"
        "- Municipalidades · SERVIR · SUSALUD · OSINERGMIN\n\n"
        "> *[MODO DEMO — configura Ollama + Voyage AI + MongoDB Atlas para respuestas reales]*"
    ),
    "Tributario": (
        "## Reclamación Tributaria ante SUNAT\n\n"
        "Para presentar una reclamación ante SUNAT debes:\n\n"
        "- **Escrito fundamentado** con argumentos de hecho y derecho\n"
        "- **Poder vigente** si actúas como representante legal\n"
        "- **Pruebas documentales** que sustenten tu posición\n\n"
        "**Plazo:** 20 días hábiles desde la notificación del acto reclamable.\n\n"
        "> *[MODO DEMO]*"
    ),
    "Consumidor": (
        "## Denuncia ante Indecopi\n\n"
        "Para presentar una denuncia por protección al consumidor:\n\n"
        "- **Copia de DNI** del denunciante\n"
        "- **Comprobante de pago o contrato** que acredite la relación de consumo\n"
        "- **Hoja de Reclamación** del proveedor (reclamo previo obligatorio)\n\n"
        "**Tasa:** S/ 36.00 aprox. | **Lugar:** Mesa de Partes Virtual Indecopi\n\n"
        "> *[MODO DEMO]*"
    ),
    "Judicial": (
        "## Demanda ante el Poder Judicial\n\n"
        "Para interponer una demanda de alimentos:\n\n"
        "- **Partida de nacimiento** del menor (original)\n"
        "- **Copia de DNI** del demandante\n"
        "- **Pruebas de capacidad económica** del demandado\n"
        "- **Dirección exacta** del demandado\n\n"
        "**Tasa:** Exento en la mayoría de casos | **Mesa de Partes Electrónica (SINOE)**\n\n"
        "> *[MODO DEMO]*"
    ),
    "Registral": (
        "## Inscripción en SUNARP\n\n"
        "Para inscribir una compraventa de inmueble:\n\n"
        "- **Parte Notarial** de la Escritura Pública\n"
        "- **Formulario de solicitud** de inscripción\n"
        "- **Pago de derechos registrales**\n\n"
        "**Lugar:** Plataforma Digital de SUNARP\n\n"
        "> *[MODO DEMO]*"
    ),
    "Administrativo": (
        "## Trámite Municipal\n\n"
        "Para obtener una Licencia de Funcionamiento:\n\n"
        "- **Declaración Jurada** de cumplimiento de condiciones\n"
        "- **Vigencia de Poder** (si eres representante)\n"
        "- **Certificado ITSE** (Inspección Técnica de Seguridad — Defensa Civil)\n\n"
        "**Lugar:** Plataforma de Atención al Ciudadano de tu municipalidad\n\n"
        "> *[MODO DEMO]*"
    ),
    "Laboral": (
        "## Apelación ante SERVIR\n\n"
        "Para apelar una sanción disciplinaria:\n\n"
        "- **Recurso de apelación** dirigido al Tribunal del Servicio Civil\n"
        "- **Acto administrativo impugnado** (resolución de sanción)\n"
        "- **Pruebas de descargo**\n\n"
        "**Plazo:** 15 días hábiles | **Mesa de Partes de la Entidad Empleadora**\n\n"
        "> *[MODO DEMO]*"
    ),
    "Salud": (
        "## Queja ante SUSALUD\n\n"
        "Para presentar una queja por vulneración de derechos en salud:\n\n"
        "- **DNI** del paciente o representante\n"
        "- **Historia Clínica** (si la tienes)\n"
        "- **Respuesta de la IPRESS** (si ya reclamaste ante el prestador)\n\n"
        "**Lugar:** Plataforma Virtual de SUSALUD\n\n"
        "> *[MODO DEMO]*"
    ),
    "Regulatorio": (
        "## Reclamo ante OSINERGMIN\n\n"
        "Para reclamar por facturación eléctrica:\n\n"
        "- **Copia del recibo** objeto del reclamo\n"
        "- **DNI del titular** del suministro\n"
        "- **Lectura actual del medidor**\n\n"
        "**Plazo de resolución:** 30 días hábiles | **Oficinas de la concesionaria (Luz del Sur/Enel)**\n\n"
        "> *[MODO DEMO]*"
    ),
}

_DEMO_SOURCES: dict[str, list[str]] = {
    "General":        [],
    "Tributario":     ["SUNAT - Reclamación Tributaria"],
    "Consumidor":     ["Indecopi - Denuncia Protección al Consumidor"],
    "Judicial":       ["Poder Judicial - Demanda de Alimentos"],
    "Registral":      ["SUNARP - Inscripción de Compraventa de Inmueble"],
    "Administrativo": ["Municipalidades - Licencia de Funcionamiento"],
    "Laboral":        ["SERVIR - Apelación de Sanción Disciplinaria"],
    "Salud":          ["SUSALUD - Queja por Vulneración de Derechos en Salud"],
    "Regulatorio":    ["OSINERGMIN - Reclamo por Facturación Eléctrica"],
}


def _demo_stream(materia: str):
    """Stream demo sin time.sleep — el throttle lo hace el event loop del frontend."""
    response = _DEMO_RESPONSES.get(materia, _DEMO_RESPONSES["General"])
    sources = _DEMO_SOURCES.get(materia, [])

    def token_gen() -> Generator[str, None, None]:
        # Emite word-by-word para que se note el streaming en la UI
        for word in response.split(" "):
            yield word + " "

    return token_gen(), sources


def _extract_sources(source_nodes) -> list[str]:
    """Extrae fuentes únicas manteniendo el orden de relevancia."""
    if not source_nodes:
        return []
    seen: set[str] = set()
    sources: list[str] = []
    for node in source_nodes:
        src = node.metadata.get("source", "")
        if src and src not in seen:
            sources.append(src)
            seen.add(src)
    return sources


class RAGEngine:
    """
    Motor RAG de khipu — pipeline de 2 etapas:

      1. Atlas Vector Search (voyage-law-2)  → retrieval_top_k candidatos
      2. Voyage reranker (rerank-2.5-lite)   → reranker_top_n mejores al LLM

    Parámetros:
        demo_mode          — sin dependencias externas
        llm_model          — modelo Ollama (ej: "llama3.2")
        ollama_base_url    — URL del servidor Ollama
        ollama_timeout     — timeout en segundos
        voyage_api_key     — clave Voyage AI (lee VOYAGE_API_KEY si None)
        mongodb_uri        — connection string Atlas (lee MONGODB_URI si None)
        mongodb_db         — base de datos
        mongodb_collection — colección
        mongodb_index      — nombre del índice vectorial en Atlas
        retrieval_top_k    — candidatos a recuperar antes del reranking (etapa 1)
        reranker_top_n     — documentos finales tras el reranking (etapa 2)
    """

    def __init__(
        self,
        demo_mode: Optional[bool] = None,
        # LLM provider
        llm_provider: str = "ollama",
        # Ollama
        llm_model: str = "llama3.2",
        ollama_base_url: str = "http://localhost:11434",
        ollama_timeout: float = 120.0,
        # OpenRouter
        openrouter_api_key: Optional[str] = None,
        openrouter_model: str = "nvidia/llama-3.1-nemotron-70b-instruct:free",
        # Embeddings + vector store
        voyage_api_key: Optional[str] = None,
        mongodb_uri: Optional[str] = None,
        mongodb_db: str = "khipu",
        mongodb_collection: str = "legal_docs",
        mongodb_index: str = "vector_index",
        retrieval_top_k: int = 15,
        reranker_top_n: int = 5,
    ):
        self._demo = _DEMO_MODE_DEFAULT if demo_mode is None else demo_mode
        self._llm_provider = llm_provider
        self._llm_model = llm_model
        self._ollama_base_url = ollama_base_url
        self._ollama_timeout = ollama_timeout
        self._openrouter_api_key = openrouter_api_key
        self._openrouter_model = openrouter_model
        self._voyage_api_key = voyage_api_key
        self._mongodb_uri = mongodb_uri or os.getenv("MONGODB_URI", "")
        self._mongodb_db = mongodb_db
        self._mongodb_collection = mongodb_collection
        self._mongodb_index = mongodb_index
        self._retrieval_top_k = retrieval_top_k
        self._reranker_top_n = reranker_top_n
        self._index = None
        self._reranker = None

    # ── Carga ─────────────────────────────────────────────────────────────

    def load(self) -> None:
        if self._demo:
            logger.info("RAGEngine: modo DEMO activo.")
            return
        self._index = self._connect_index()
        self._reranker = self._build_reranker()

    def _connect_index(self):
        from llama_index.core import VectorStoreIndex, StorageContext, Settings as LlamaSettings
        from rag_core.llm import build_llm
        from rag_core.embeddings import build_voyage_embed
        from rag_core.vector_store import build_vector_store

        LlamaSettings.llm = build_llm(
            provider=self._llm_provider,
            ollama_base_url=self._ollama_base_url,
            ollama_model=self._llm_model,
            ollama_timeout=self._ollama_timeout,
            openrouter_api_key=self._openrouter_api_key,
            openrouter_model=self._openrouter_model,
        )
        logger.info("LLM provider: %s", self._llm_provider)
        LlamaSettings.embed_model = build_voyage_embed(self._voyage_api_key)

        vector_store = build_vector_store(
            mongodb_uri=self._mongodb_uri,
            db_name=self._mongodb_db,
            collection_name=self._mongodb_collection,
            index_name=self._mongodb_index,
        )
        storage_context = StorageContext.from_defaults(vector_store=vector_store)
        index = VectorStoreIndex.from_vector_store(vector_store, storage_context=storage_context)
        logger.info(
            "Índice cargado — db=%s col=%s idx=%s",
            self._mongodb_db, self._mongodb_collection, self._mongodb_index,
        )
        return index

    def _build_reranker(self):
        from rag_core.reranker import build_reranker
        reranker = build_reranker(
            api_key=self._voyage_api_key,
            top_n=self._reranker_top_n,
        )
        logger.info(
            "Pipeline RAG: retrieval_top_k=%d → reranker_top_n=%d",
            self._retrieval_top_k, self._reranker_top_n,
        )
        return reranker

    # ── Estado ────────────────────────────────────────────────────────────

    @property
    def is_loaded(self) -> bool:
        return self._demo or self._index is not None

    @property
    def demo_mode(self) -> bool:
        return self._demo

    # ── Query engine interno ───────────────────────────────────────────────

    def _make_query_engine(self, system_prompt: str, streaming: bool = False):
        """
        Construye el query engine con el pipeline de 2 etapas:
          - similarity_top_k: recupera más candidatos de Atlas (etapa 1)
          - node_postprocessors=[reranker]: reordena por relevancia (etapa 2)
        """
        postprocessors = [self._reranker] if self._reranker else []
        return self._index.as_query_engine(
            similarity_top_k=self._retrieval_top_k,
            streaming=streaming,
            system_prompt=system_prompt,
            node_postprocessors=postprocessors,
        )

    # ── Consulta completa ─────────────────────────────────────────────────

    def query(self, prompt: str, materia: str = "General") -> dict:
        if self._demo:
            token_gen, sources = _demo_stream(materia)
            return {"respuesta": "".join(token_gen), "materia_used": materia, "sources": sources}

        if not self._index:
            raise RuntimeError("El índice no está cargado.")

        from rag_core.prompts import get_system_prompt
        response = self._make_query_engine(get_system_prompt(materia)).query(prompt)
        return {
            "respuesta": str(response),
            "materia_used": materia,
            "sources": _extract_sources(getattr(response, "source_nodes", None)),
        }

    # ── Streaming ─────────────────────────────────────────────────────────

    def stream_query(self, prompt: str, materia: str = "General"):
        if self._demo:
            return _demo_stream(materia)

        if not self._index:
            raise RuntimeError("El índice no está cargado.")

        from rag_core.prompts import get_system_prompt
        streaming_response = self._make_query_engine(
            get_system_prompt(materia), streaming=True
        ).query(prompt)
        sources = _extract_sources(getattr(streaming_response, "source_nodes", None))
        return streaming_response.response_gen, sources


engine = RAGEngine()
