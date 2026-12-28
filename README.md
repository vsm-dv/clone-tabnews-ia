# clone-tabnews-ia

implementar o clone-tabnews utilizando agentes de IA

## Banco de dados local

O PostgreSQL 19.0 roda em Docker Compose. As credenciais locais ficam em
`.env.development`, que não é versionado.

```bash
docker compose --env-file .env.development -f infra/compose.yaml up -d
```

O banco fica disponível em `localhost:5432`. A aplicação lê host, porta, usuário,
senha e nome do banco de `.env.development`. Para parar o serviço, execute
`docker compose --env-file .env.development -f infra/compose.yaml down`; os dados persistem no volume
`postgres_data`.
