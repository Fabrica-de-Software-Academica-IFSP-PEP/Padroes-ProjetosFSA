# 2. Branches e commits

## A `main` é a versão estável

A Fábrica usa o **GitHub Flow**:

1. A `main` sempre compila e funciona. É dela que sai o que vai para homologação e produção.
2. Cada item do Product Backlog é feito numa branch própria, criada a partir da `main` atualizada.
3. A branch volta para a `main` por Pull Request, depois de revisada ([página 3](03-pull-request.md)).
4. Depois do merge, a branch é apagada.

Ninguém faz commit direto na `main`.

## Nome da branch

```
tipo/numero-descricao-curta
```

| Exemplo | Quando |
|---|---|
| `feat/12-cadastro-de-turma` | funcionalidade nova |
| `fix/31-login-com-senha-expirada` | correção de erro |
| `docs/manual-de-instalacao` | só documentação |

O número é o do item no Product Backlog ou da issue. Sem acento, sem espaço, em minúsculas.

Branch curta é branch que dá pouco conflito. Se ela passou de uma semana, quebre o item em partes menores. Traga a `main` para a sua branch com frequência (`git pull origin main`).

## Mensagem de commit

A Fábrica usa o padrão **Conventional Commits**, em português:

```
tipo(escopo): o que muda, em minúsculas
```

| Tipo | Uso |
|---|---|
| `feat` | funcionalidade nova |
| `fix` | correção de erro |
| `docs` | documentação |
| `refactor` | muda o código sem mudar o comportamento |
| `test` | testes |
| `style` | formatação, sem mudar a lógica |
| `chore` | dependências, configuração, build |

O escopo é a parte do sistema afetada: `turmas`, `login`, `banco`.

| Bom | Ruim |
|---|---|
| `feat(turmas): importa alunos da planilha do SUAP` | `atualizações gerais` |
| `fix(login): bloqueia após cinco tentativas erradas` | `arrumei o erro` |
| `docs(readme): explica como criar o banco` | `commit 10` |

A mensagem diz **o que muda para quem usa ou mantém o sistema**, não o que você fez no dia. Um commit, um assunto: se a mensagem precisa de "e", provavelmente são dois commits.

## Squash merge

Na hora do merge, use **Squash and merge**. Todos os commits da branch viram um só na `main`, com o título do Pull Request. Por isso o **título do Pull Request** precisa seguir o padrão acima. Os commits dentro da branch podem ser de trabalho.

Para deixar esse o único jeito de fazer merge, em *Settings → General → Pull Requests* deixe marcada só a opção *Allow squash merging*.

## Nunca

- `git push --force` na `main`.
- Commit com senha, chave ou `.env` ([página 5](05-seguranca.md)).
- Commit de `node_modules/`, build ou arquivo enviado por usuário.
