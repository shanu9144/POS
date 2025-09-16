POS System

Monorepo for a production-grade Grocery POS / Retail Management application.

- Backend: Node.js + Express + Sequelize (MySQL)
- Frontend: React 18 + Tailwind + Redux
- Desktop: Electron (Windows/macOS/Linux)
- Realtime: Socket.IO

Quick start (Docker)

1. Copy envs and adjust as needed:

```
cp backend/.env.example backend/.env
```

2. Start stack:

```
cd infra && docker-compose up -d --build
```

3. Run DB migrations and seeders:

```
docker exec -it $(docker ps -qf name=backend) npx sequelize-cli db:migrate
docker exec -it $(docker ps -qf name=backend) npx sequelize-cli db:seed:all
```

- API: http://localhost:4000/healthz
- Frontend: http://localhost:8080

Structure
See `docs/architecture.md` and `docs/api-spec.yaml`.


