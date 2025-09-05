# Guide d'installation FoncierVision AR

## Prérequis

- Node.js 18+
- Python 3.8+
- Expo CLI
- Smartphone avec caméra et GPS

## Installation Backend

```bash
cd backend
pip install -r requirements.txt
```

## Démarrage Backend

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

L'API sera disponible sur http://localhost:8000
Documentation Swagger : http://localhost:8000/docs

## Installation Frontend

```bash
cd frontend
npm install
```

## Démarrage Frontend

```bash
expo start
```

Scannez le QR code avec l'app Expo Go sur votre téléphone.

## Configuration

### Backend
- Modifiez `app/services/parcelle_service.py` pour charger vos données
- Ajustez les coordonnées GPS dans les données de test

### Frontend  
- Modifiez `src/services/api.js` pour pointer vers votre serveur
- Ajustez les permissions dans `app.json` si nécessaire

## Test de l'API

```bash
# Recherche de parcelles
curl "http://localhost:8000/api/v1/parcelles/search?latitude=48.8566&longitude=2.3522&rayon=100"

# Détails d'une parcelle
curl "http://localhost:8000/api/v1/parcelles/P001"
```

## Démo

1. Lancez le backend
2. Lancez l'app mobile
3. Autorisez caméra et localisation
4. Pointez vers un terrain simulé
5. Touchez les marqueurs AR pour voir les détails