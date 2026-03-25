"""
Wrapper de app/ hacia rag_core.
Todo el motor RAG vive en rag_core/ — aquí solo se instancia con los settings.
"""
from rag_core.engine import RAGEngine
from app.config import settings

engine = RAGEngine(
    demo_mode=settings.demo_mode,
    llm_provider=settings.llm_provider,
    llm_model=settings.llm_model,
    ollama_base_url=settings.ollama_base_url,
    ollama_timeout=settings.ollama_timeout,
    openrouter_api_key=settings.openrouter_api_key,
    openrouter_model=settings.openrouter_model,
    voyage_api_key=settings.voyage_api_key,
    mongodb_uri=settings.mongodb_uri,
    mongodb_db=settings.mongodb_db,
    mongodb_collection=settings.mongodb_collection,
    mongodb_index=settings.mongodb_index,
    retrieval_top_k=settings.retrieval_top_k,
    reranker_top_n=settings.reranker_top_n,
)
