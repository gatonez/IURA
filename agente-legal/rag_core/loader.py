import json
from pathlib import Path

# Mapping from institution to legal materia
INSTITUCION_MATERIA: dict[str, str] = {
    "SUNAT": "Tributario",
    "Indecopi": "Consumidor",
    "Poder Judicial": "Judicial",
    "SUNARP": "Registral",
    "Notarías": "Registral",
    "Municipalidades": "Administrativo",
    "SERVIR": "Laboral",
    "SUSALUD": "Salud",
    "OSINERGMIN": "Regulatorio",
}


def load_tupa_documents(data_path: str = "./data/tupa_database.json") -> list:
    # Import llama_index lazily — only called in real (non-demo) mode
    from llama_index.core import Document  # noqa: PLC0415

    path = Path(data_path)
    if not path.exists():
        raise FileNotFoundError(f"No se encontró: {data_path}")

    with open(path, encoding="utf-8") as f:
        db: dict = json.load(f)

    documents = []

    for institucion, tramites in db.items():
        materia = INSTITUCION_MATERIA.get(institucion, "General")
        for tramite, detalles in tramites.items():
            parts = [
                f"Institución: {institucion}",
                f"Trámite: {tramite}",
                f"Materia: {materia}",
            ]
            if "requisitos" in detalles:
                reqs = "\n  - ".join(detalles["requisitos"])
                parts.append(f"Requisitos:\n  - {reqs}")
            if "plazo" in detalles:
                parts.append(f"Plazo: {detalles['plazo']}")
            if "tasa" in detalles:
                parts.append(f"Tasa: {detalles['tasa']}")
            if "lugar" in detalles:
                parts.append(f"Lugar de presentación: {detalles['lugar']}")

            text = "\n".join(parts)
            documents.append(
                Document(
                    text=text,
                    metadata={
                        "institucion": institucion,
                        "tramite": tramite,
                        "materia": materia,
                        "source": f"{institucion} - {tramite}",
                    },
                )
            )

    return documents
