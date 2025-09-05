# FoncierVision AR

Application de réalité augmentée pour la visualisation de données foncières.

## Architecture

- **Frontend**: React Native + Expo + AR.js/ViroReact
- **Backend**: FastAPI + SQLite + Uvicorn
- **Tests**: Jest + Expo Testing Library

## Structure du projet

```
foncierVision/
├── frontend/          # Application React Native
├── backend/           # API FastAPI
├── data/             # Datasets et données de test
└── docs/             # Documentation
```

## Installation rapide

### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

### Frontend
```bash
cd frontend
npm install
expo start
```

## Démo

L'application permet de :
1. Pointer la caméra vers un terrain
2. Visualiser les informations de parcelles en AR
3. Accéder aux détails complets des parcelles
4. Naviguer entre différentes parcelles

Durée de démo : 3-5 minutes