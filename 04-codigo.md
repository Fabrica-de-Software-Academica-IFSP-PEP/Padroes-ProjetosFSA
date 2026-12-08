# 4. Código

## Idioma

A equipe escolhe o idioma dos nomes no Plano de Engenharia e mantém em todo o projeto. A recomendação da Fábrica é **português para o que é do negócio** (`Aluno`, `matricula`, `calcularMedia`) e deixar em inglês só o que vem da linguagem e das bibliotecas.

O que não pode é misturar no mesmo nome ou no mesmo assunto: `getAlunos` ao lado de `buscarProfessores`, `userTurma`.

Mensagens para o usuário, commits, Pull Requests e documentação: português.

## Nomes

| Tipo | Regra | Exemplo |
|---|---|---|
| Variável | o que ela guarda, sem abreviar | `senha`, não `s`; `alunosAtivos`, não `lst` |
| Booleano | uma pergunta | `estaAtivo`, `podeEditar` |
| Função | um verbo | `buscarTurma`, `validarProntuario` |
| Classe | um substantivo | `Turma`, `ServicoDeMatricula` |

Letra única só em laço curto (`i`) ou em parâmetro de função curta (`a => a.id`).

## Formatação e lint

- **`.editorconfig`**: o editor usa a mesma indentação e codificação para todos. Copie o de [`configs/`](configs/.editorconfig).
- **Formatador** (Prettier, Black ou o da linguagem): formate ao salvar e não discuta espaço em revisão.
- **Linter** (ESLint, Ruff, Checkstyle): pega erros de verdade, como promessa não aguardada, variável não usada, `catch` vazio e comparação com `==`. A base em [`configs/eslint.config.mjs`](configs/eslint.config.mjs) liga só regras que evitam bug.

O linter **não** pega nome ruim, regra de negócio errada ou falta de verificação de permissão. Isso é trabalho da revisão ([página 3](03-pull-request.md)).

## Boas práticas que mais faltam

- **Não engula erros.** `catch` vazio esconde o problema até ele aparecer em produção. Trate, registre ou deixe subir.
- **Verifique a permissão no servidor.** Esconder o botão na tela não protege nada.
- **Valide a entrada no servidor**, mesmo que a tela já valide.
- **Consultas ao banco parametrizadas**, nunca montadas concatenando texto.
- **Não deixe código morto** nem `console.log` ou `print` de depuração.
- **Comentário explica o porquê**, não o quê. Se o código precisa de comentário para dizer o que faz, mude o nome.
- **Nada fixo no código** que muda por ambiente: endereço, porta, senha, chave. Vai para o `.env`.
