# TaskFlow API — E2

API REST Node.js/Express avec authentification JWT et persistance PostgreSQL.

## Démarrage

1. Lancer la base fournie (dossier `e2-base-de-donnees/`) :
   ```
   docker compose up -d
   ```
2. Copier `.env.example` en `.env` et ajuster si besoin.
3. Installer les dépendances :
   ```
   npm install
   ```
4. Initialiser le schéma (via Adminer http://localhost:8090, ou psql) en exécutant `src/db/init.sql`.
5. Lancer l'API :
   ```
   npm run dev
   ```

## Endpoints

- `POST /auth/register` — { username, password }
- `POST /auth/login` — { username, password } → { token }
- `GET /tasks` — liste des tâches du user authentifié (Bearer token)
- `POST /tasks` — { title, description?, status? }
- `GET /tasks/:id`
- `PATCH /tasks/:id`
- `DELETE /tasks/:id`
- `POST /tasks/:id/assign` — { assigneeId }
- 
