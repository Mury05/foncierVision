from fastapi import APIRouter, HTTPException, Query
from typing import List
from app.models.parcelle import Parcelle, ParcelleSearch
from app.services.parcelle_service import ParcelleService

router = APIRouter(prefix="/parcelles", tags=["parcelles"])
parcelle_service = ParcelleService()

@router.get("/search", response_model=List[Parcelle])
async def search_parcelles(
    latitude: float = Query(..., description="Latitude GPS"),
    longitude: float = Query(..., description="Longitude GPS"),
    rayon: float = Query(100, description="Rayon de recherche en mètres")
):
    search_params = ParcelleSearch(
        latitude=latitude,
        longitude=longitude,
        rayon=rayon
    )
    return parcelle_service.search_by_location(search_params)

@router.get("/{parcelle_id}", response_model=Parcelle)
async def get_parcelle_details(parcelle_id: str):
    parcelle = parcelle_service.get_by_id(parcelle_id)
    if not parcelle:
        raise HTTPException(status_code=404, detail="Parcelle non trouvée")
    return parcelle

@router.get("/{parcelle_id}/documents")
async def get_parcelle_documents(parcelle_id: str):
    documents = parcelle_service.get_documents(parcelle_id)
    if documents is None:
        raise HTTPException(status_code=404, detail="Parcelle non trouvée")
    return {"documents": documents}