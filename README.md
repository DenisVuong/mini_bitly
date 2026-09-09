# mini_bitly

Un raccourcisseur d'URL minimaliste — clone simplifié de Bitly.

## Stack

- **Frontend** : React + Vite
- **Backend** : Node.js + Express
- **Base de données** : PostgreSQL
- **Conteneurisation** : Docker + Docker Compose

---

## Lancer le projet

### Prérequis

- [Docker](https://www.docker.com/) et Docker Compose installés

### 1. Configurer les variables d'environnement

Copier le fichier `.env.example` et le renseigner :

```bash
cp frontend/.env.example frontend/.env
```

Éditer `frontend/.env` :

```env
VITE_API_URL=http://localhost:3000
```

Créer un `.env` à la racine du projet (ou vérifier qu'il existe) :

```env
POSTGRES_USER=postgres
POSTGRES_PASSWORD=ton_mot_de_passe
POSTGRES_DB=postgres
VITE_API_URL=http://localhost:3000
```

### 2. Lancer avec Docker Compose

```bash
docker compose up --build
```

L'application sera disponible sur :

| Service         | URL                    |
|-----------------|------------------------|
| Frontend        | http://localhost       |
| Backend         | http://localhost:3000  |
| Base de données | localhost:5432         |

### 3. Arrêter le projet

```bash
docker compose down
```

Pour aussi supprimer les données (volume PostgreSQL) :

```bash
docker compose down -v
```

---

## Développement local (sans Docker)

### Backend

```bash
cd backend
npm install
node server.js
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Le frontend sera accessible sur `http://localhost:5173`.

> ⚠️ Penser à avoir une instance PostgreSQL locale et à configurer les variables d'environnement en conséquence.
