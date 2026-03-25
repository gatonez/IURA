from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings


def add_cors(app: FastAPI):
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.origins_list,
        allow_credentials=False,
        allow_methods=["GET", "POST"],
        allow_headers=["Content-Type"],
    )
