"""
llm.py — Builders de LLM para agente-legal.

Proveedores soportados:
  - ollama:      LLM local vía Ollama (por defecto)
  - openrouter:  Modelos gratuitos/pagos vía OpenRouter (API OpenAI-compatible)
"""
from __future__ import annotations

import os
from typing import Optional


def build_ollama_llm(
    base_url: str = "http://localhost:11434",
    model: str = "llama3.2",
    timeout: float = 120.0,
):
    from llama_index.llms.ollama import Ollama
    return Ollama(
        model=model,
        base_url=base_url,
        request_timeout=timeout,
    )


def build_openrouter_llm(
    api_key: Optional[str] = None,
    model: str = "nvidia/llama-3.1-nemotron-70b-instruct:free",
):
    from llama_index.llms.openai import OpenAI

    key = api_key or os.getenv("OPENROUTER_API_KEY", "")
    if not key:
        raise ValueError(
            "OPENROUTER_API_KEY no configurada. "
            "Obtén tu clave en https://openrouter.ai/settings/keys"
        )

    return OpenAI(
        model=model,
        api_key=key,
        api_base="https://openrouter.ai/api/v1",
        default_headers={
            "HTTP-Referer": "https://iura.pe",
            "X-Title": "IURA AI",
        },
    )


def build_llm(
    provider: str = "ollama",
    # Ollama
    ollama_base_url: str = "http://localhost:11434",
    ollama_model: str = "llama3.2",
    ollama_timeout: float = 120.0,
    # OpenRouter
    openrouter_api_key: Optional[str] = None,
    openrouter_model: str = "nvidia/llama-3.1-nemotron-70b-instruct:free",
):
    """Factory que devuelve el LLM según el provider configurado."""
    if provider == "openrouter":
        return build_openrouter_llm(
            api_key=openrouter_api_key,
            model=openrouter_model,
        )
    # default: ollama
    return build_ollama_llm(
        base_url=ollama_base_url,
        model=ollama_model,
        timeout=ollama_timeout,
    )
