from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class Coordonnees(BaseModel):
    latitude: float
    longitude: float

class Proprietaire(BaseModel):
    nom: str
    prenom: str
    adresse: str

class Parcelle(BaseModel):
    id: str
    numero_parcelle: str
    surface: float  # en m²
    coordonnees: Coordonnees
    proprietaire: Proprietaire
    statut: str  # "libre", "occupé", "litige"
    prix_m2: Optional[float] = None
    description: Optional[str] = None
    date_creation: datetime
    documents: List[str] = []

class ParcelleSearch(BaseModel):
    latitude: float
    longitude: float
    rayon: float = 100  # rayon de recherche en mètres