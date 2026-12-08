# 1. Estrutura do repositório

Todo projeto segue a mesma estrutura de pastas, para que qualquer aluno ou professor encontre as coisas no mesmo lugar, em qualquer sistema da Fábrica.

## Pastas e arquivos na raiz

```
backend/                     API e regras de negócio
frontend/                    interface
docs/                        manuais, diagramas, modelo do banco e documentos das Sprints
.env.example                 nomes das variáveis de ambiente, sem valores reais
.gitignore
.editorconfig
docker-compose.yml           ambiente de desenvolvimento
docker-compose.server.yml    servidor da Fábrica (veja a página 6)
README.md
```

- Sistema sem separação entre front e back (um app Django ou Laravel, por exemplo) pode ter uma pasta só com o nome do sistema, no lugar de `backend/` e `frontend/`.
- Cada parte tem o próprio gerenciador de dependências (`package.json`, `requirements.txt`, `pom.xml`) dentro da sua pasta.
- Dependências (`node_modules/`, `venv/`), saídas de build e arquivos enviados pelos usuários nunca entram no repositório. O [`.gitignore`](configs/.gitignore) de `configs/` já cobre isso.

## Dentro de `docs/`

```
docs/
  manuais/          Manual de Instalação e Manual de Implantação
  diagramas/        arquivos de origem (.asta, .drawio) e imagens exportadas
  banco/            modelo do banco e script de criação
  sprints/          Product Backlog, Sprint Backlogs e Relatórios das Sprints
```

O Manual do Usuário fica no repositório [Manuais](https://github.com/Fabrica-de-Software-Academica-IFSP-PEP/Manuais), na pasta `docs/<ano>-<semestre>-<Sistema>/` (por exemplo, `docs/2026-2-SACAE/`).

Guarde sempre o arquivo de origem do diagrama, não só a imagem. Sem a origem, a próxima turma tem que redesenhar.

## O README

O README responde, nesta ordem:

1. **O que é o sistema**, em duas ou três frases, e quem usa.
2. **Tecnologias e versões**: linguagem, framework, banco, versão do Node, Python ou Java.
3. **Como rodar do zero**: os comandos, do `git clone` até a tela de login, incluindo como criar o banco e o usuário inicial.
4. **Variáveis de ambiente**: aponta para o `.env.example` e explica as que não são óbvias.
5. **Como rodar os testes.**
6. **Como implantar**: link para o Manual de Implantação.
7. **Equipes**: semestre, integrantes e orientador de cada edição.

O teste do README é simples: alguém que nunca viu o projeto clona numa pasta nova, com o banco zerado, e chega à tela de login seguindo só o que está escrito. Se precisou perguntar alguma coisa, o README está incompleto.
