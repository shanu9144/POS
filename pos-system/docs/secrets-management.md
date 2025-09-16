Secrets Management

Local development
- Create backend .env from template below and set secure random values for JWT secrets.

Backend .env template
```
NODE_ENV=development
PORT=4000
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=pos_system
DB_USER=pos_user
DB_PASSWORD=pos_pass
JWT_ACCESS_SECRET=replace_with_strong_random
JWT_REFRESH_SECRET=replace_with_strong_random
JWT_ACCESS_TTL=15m
JWT_REFRESH_TTL=7d
```

Frontend .env template
```
VITE_API_URL=http://localhost:4000/api
```

Production guidance
- Store secrets in a managed vault (AWS Secrets Manager, GCP Secret Manager, HashiCorp Vault).
- Inject into runtime as environment variables or mounted files; never bake into images.
- Rotate JWT secrets and database credentials periodically; use refresh token rotation (implemented).
- Use distinct secrets per environment and least-privilege DB users.

Kubernetes
- Use Secret objects (see infra/k8s/secrets-example.yaml) populated via GitOps/External Secrets from your vault.


