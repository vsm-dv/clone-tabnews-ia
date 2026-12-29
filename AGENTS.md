# Orientações para agentes

- Siga o GitHub Flow: atualize a `main` local a partir de `origin/main` antes de iniciar qualquer trabalho e crie uma branch de trabalho baseada nessa `main` atualizada.
- Após o merge do PR, apague a branch de trabalho local e a branch correspondente no remoto.
- Trate o README como referência para a direção pretendida do projeto e confirme no código as funcionalidades existentes antes de descrevê-las ou ampliá-las.
- Mantenha a interface em português do Brasil e preserve `lang="pt-BR"` enquanto essa for a convenção do projeto.
- Ao alterar páginas ou metadados, mantenha-os coerentes com a funcionalidade implementada.
- Toda rota deve ter um teste E2E que acesse o servidor e o banco de dados reais.

## Comandos do projeto

- `npm run dev`: inicia o servidor de desenvolvimento.
- `npm run build`: gera a versão de produção.
- `npm run start`: inicia o servidor de produção após o build.
- `npm run lint`: executa o ESLint.
- `npm run format`: formata os arquivos com Prettier.
- `npm run format:check`: verifica se os arquivos estão formatados.
