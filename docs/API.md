# API Documentation FoncierVision

## Base URL
`http://localhost:8000/api/v1`

## Endpoints

### GET /parcelles/search
Recherche de parcelles par géolocalisation

**Paramètres :**
- `latitude` (float, requis) : Latitude GPS
- `longitude` (float, requis) : Longitude GPS  
- `rayon` (float, optionnel) : Rayon de recherche en mètres (défaut: 100)

**Réponse :**
```json
[
  {
    "id": "P001",
    "numero_parcelle": "001-2024-001",
    "surface": 1500.0,
    "coordonnees": {
      "latitude": 48.8566,
      "longitude": 2.3522
    },
    "proprietaire": {
      "nom": "Dupont",
      "prenom": "Jean", 
      "adresse": "123 Rue de la Paix, Paris"
    },
    "statut": "libre",
    "prix_m2": 5000.0,
    "description": "Terrain constructible",
    "date_creation": "2024-01-15T10:00:00",
    "documents": ["titre_propriete.pdf"]
  }
]
```

### GET /parcelles/{parcelle_id}
Détails d'une parcelle spécifique

**Paramètres :**
- `parcelle_id` (string, requis) : ID de la parcelle

**Réponse :** Objet parcelle complet

### GET /parcelles/{parcelle_id}/documents
Liste des documents d'une parcelle

**Paramètres :**
- `parcelle_id` (string, requis) : ID de la parcelle

**Réponse :**
```json
{
  "documents": ["titre_propriete.pdf", "plan_cadastral.pdf"]
}
```

## Codes d'erreur

- `404` : Parcelle non trouvée
- `422` : Paramètres invalides
- `500` : Erreur serveur

## Statuts de parcelles

- `libre` : Disponible à la vente
- `occupé` : Terrain occupé
- `litige` : En cours de régularisation