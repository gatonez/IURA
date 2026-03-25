from pydantic import BaseModel, Field, field_validator
from typing import Optional

VALID_MATERIAS = {
    "General", "Tributario", "Consumidor", "Judicial",
    "Registral", "Administrativo", "Laboral", "Salud", "Regulatorio",
}


class ChatRequest(BaseModel):
    prompt: str = Field(..., min_length=1, max_length=5000)
    materia: str = Field(default="General")

    @field_validator("materia")
    @classmethod
    def validate_materia(cls, v: str) -> str:
        if v not in VALID_MATERIAS:
            return "General"
        return v


class ChatResponse(BaseModel):
    respuesta: str
    materia_used: str
    sources: list[str]
