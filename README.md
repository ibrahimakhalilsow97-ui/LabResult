# LabResult — application pédagogique MERN

Application simple de gestion de patients et de saisie de résultats biologiques fictifs.

## Prérequis
- Node.js et npm
- MongoDB local ou compte MongoDB Atlas

## Installation
Depuis le dossier racine :

```bash
npm install
npm run install:all
```

Copier `server/.env.example` vers `server/.env`, puis renseigner `MONGODB_URI`.

## Développement
Dans un premier terminal :

```bash
npm run dev
```

React tourne sur http://localhost:5173 et l'API Express sur http://localhost:5000.

## Production / Azure
```bash
npm run build
```
Le serveur Express sert automatiquement le contenu de `client/dist` après compilation. Définir `MONGODB_URI` et `NODE_ENV=production` dans les variables d'environnement de l'hébergeur, puis lancer `npm start` depuis la racine (ou `npm start --prefix server` après installation des dépendances du serveur).

## API
- `GET /api/health`
- `GET /api/patients`
- `POST /api/patients`
- `GET /api/results`
- `POST /api/results`
- `DELETE /api/results/:id`

> Projet de démonstration uniquement : utiliser exclusivement des données fictives. Il ne remplace pas un SIL/LIS clinique validé et ne doit pas servir à la validation médicale de vrais résultats.
