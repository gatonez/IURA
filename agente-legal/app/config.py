from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    demo_mode: bool = False

    # Ollama — LLM local
    ollama_base_url: str = "http://localhost:11434"
    llm_model: str = "llama3.2"
    ollama_timeout: float = 120.0

    # LLM provider — "ollama" | "openrouter"
    llm_provider: str = "ollama"

    # OpenRouter — modelos gratuitos (activo cuando llm_provider=openrouter)
    openrouter_api_key: str = ""
    openrouter_model: str = "nvidia/llama-3.1-nemotron-70b-instruct:free"

    # Voyage AI — embeddings voyage-law-2
    voyage_api_key: str = ""

    # MongoDB Atlas — vector store
    mongodb_uri: str = ""
    mongodb_db: str = "khipu"
    mongodb_collection: str = "legal_docs"
    mongodb_index: str = "vector_index"

    # RAG pipeline — 2-stage retrieval
    retrieval_top_k: int = 15   # candidatos Atlas (etapa 1)
    reranker_top_n: int = 5     # mejores tras reranking (etapa 2)

    # FastAPI
    allowed_origins: str = "http://localhost:3000"
    rate_limit_chat: str = "10/minute"

    class Config:
        env_file = ".env"

    @property
    def origins_list(self) -> list[str]:
        return [o.strip() for o in self.allowed_origins.split(",")]


settings = Settings()
