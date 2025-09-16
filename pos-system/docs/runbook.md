Runbook

Local
- docker-compose up -d
- Migrate: sequelize-cli db:migrate
- Seed: sequelize-cli db:seed:all

Prod
- Deploy DB
- Apply migrations
- Rollout backend deployment
- Validate healthz and metrics

Backups
- See backup-restore guide.


