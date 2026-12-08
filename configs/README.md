# Arquivos para copiar

Copie para a raiz do projeto e ajuste ao que ele usa.

| Arquivo | Para quê |
|---|---|
| [`.editorconfig`](.editorconfig) | Mesma indentação, codificação e fim de linha em qualquer editor |
| [`.gitignore`](.gitignore) | Mantém fora do Git dependências, builds, `.env` e arquivos enviados pelos usuários |
| [`eslint.config.mjs`](eslint.config.mjs) | ESLint para TypeScript, só com regras que evitam bug |
| [`.github/pull_request_template.md`](.github/pull_request_template.md) | Modelo que o GitHub abre a cada Pull Request |
| [`.github/ISSUE_TEMPLATE/`](.github/ISSUE_TEMPLATE/) | Formulários para relatar erro e propor melhoria |

A pasta `.github/` vai para a raiz do repositório do projeto, com esse mesmo nome.

## ESLint

```
npm install --save-dev eslint typescript-eslint
npx eslint .
```

O arquivo usa o formato do ESLint 9 em diante (`eslint.config.mjs`). Em projeto Angular, prefira o `ng add angular-eslint` e acrescente as regras daqui no arquivo que ele gerar.

Para Python, o equivalente é o [Ruff](https://docs.astral.sh/ruff/); para Java, o Checkstyle.
