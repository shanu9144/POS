Architecture

Components
- Backend: Express API with Sequelize ORM, JWT auth, Socket.IO.
- Frontend: React + Tailwind, Electron shell for offline-first.
- DB: MySQL 8 with schema indexing for POS workloads.

Runtime
- Stateless API, MySQL primary+replicas, Electron terminals syncing via Socket.IO.

Security
- Helmet, rate limit, input validation, hashed refresh tokens, least-privilege DB user.


