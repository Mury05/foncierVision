import json
import math
from typing import List, Optional
from app.models.parcelle import Parcelle, ParcelleSearch, Coordonnees, Proprietaire
from datetime import datetime

class ParcelleService:
    def __init__(self):
        self.parcelles = self._load_sample_data()
    
    def _load_sample_data(self) -> List[Parcelle]:
        # Données fictives pour la démo
        sample_data = [
            {
                "id": "P001",
                "numero_parcelle": "001-2024-001",
                "surface": 1500.0,
                "coordonnees": {"latitude": 48.8566, "longitude": 2.3522},
                "proprietaire": {"nom": "Dupont", "prenom": "Jean", "adresse": "123 Rue de la Paix, Paris"},
                "statut": "libre",
                "prix_m2": 5000.0,
                "description": "Terrain constructible en zone urbaine",
                "date_creation": "2024-01-15T10:00:00",
                "documents": ["titre_propriete.pdf", "plan_cadastral.pdf"]
            },
            {
                "id": "P002", 
                "numero_parcelle": "001-2024-002",
                "surface": 2000.0,
                "coordonnees": {"latitude": 48.8576, "longitude": 2.3532},
                "proprietaire": {"nom": "Martin", "prenom": "Marie", "adresse": "456 Avenue des Champs, Paris"},
                "statut": "occupé",
                "prix_m2": 4500.0,
                "description": "Terrain avec construction existante",
                "date_creation": "2024-01-20T14:30:00",
                "documents": ["titre_propriete.pdf"]
            }
        ]
        
        return [
            Parcelle(
                **{**data, "date_creation": datetime.fromisoformat(data["date_creation"])}
            ) for data in sample_data
        ]
    
    def search_by_location(self, search: ParcelleSearch) -> List[Parcelle]:
        results = []
        for parcelle in self.parcelles:
            distance = self._calculate_distance(
                search.latitude, search.longitude,
                parcelle.coordonnees.latitude, parcelle.coordonnees.longitude
            )
            if distance <= search.rayon:
                results.append(parcelle)
        return results
    
    def get_by_id(self, parcelle_id: str) -> Optional[Parcelle]:
        for parcelle in self.parcelles:
            if parcelle.id == parcelle_id:
                return parcelle
        return None
    
    def get_documents(self, parcelle_id: str) -> Optional[List[str]]:
        parcelle = self.get_by_id(parcelle_id)
        return parcelle.documents if parcelle else None
    
    def _calculate_distance(self, lat1: float, lon1: float, lat2: float, lon2: float) -> float:
        # Distance en mètres entre deux points GPS
        R = 6371000  # Rayon de la Terre en mètres
        phi1 = math.radians(lat1)
        phi2 = math.radians(lat2)
        delta_phi = math.radians(lat2 - lat1)
        delta_lambda = math.radians(lon2 - lon1)
        
        a = math.sin(delta_phi/2)**2 + math.cos(phi1) * math.cos(phi2) * math.sin(delta_lambda/2)**2
        c = 2 * math.atan2(math.sqrt(a), math.sqrt(1-a))
        
        return R * c