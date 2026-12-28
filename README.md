# clone-tabnews-ia

implementar o clone-tabnews utilizando agentes de IA

## Banco de dados local

O PostgreSQL 19.0 roda em Docker Compose. As credenciais locais ficam em
`.env.development`, que não é versionado.

```bash
docker compose -f infra/compose.yaml up -d
```

O banco fica disponível em `localhost:5432`, e a aplicação pode usar a variável
`DATABASE_URL` definida em `.env.development`. Para parar o serviço, execute
`docker compose -f infra/compose.yaml down`; os dados persistem no volume
`postgres_data`.
