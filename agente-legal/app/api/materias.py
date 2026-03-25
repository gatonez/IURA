from fastapi import APIRouter

router = APIRouter()

MATERIAS = [
    {"id": "General",       "label": "General",                "icon": "scale"},
    {"id": "Tributario",    "label": "Tributario (SUNAT)",     "icon": "landmark"},
    {"id": "Consumidor",    "label": "Consumidor (Indecopi)",  "icon": "shield"},
    {"id": "Judicial",      "label": "Poder Judicial",         "icon": "gavel"},
    {"id": "Registral",     "label": "Registral (SUNARP)",     "icon": "file-text"},
    {"id": "Administrativo","label": "Administrativo",         "icon": "building"},
    {"id": "Laboral",       "label": "Laboral (SERVIR)",       "icon": "briefcase"},
    {"id": "Salud",         "label": "Salud (SUSALUD)",        "icon": "heart"},
    {"id": "Regulatorio",   "label": "Regulatorio (OSINERGMIN)","icon": "zap"},
]


@router.get("/materias")
async def get_materias():
    return {"materias": MATERIAS}
