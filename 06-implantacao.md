# 6. Implantação

Os sistemas da Fábrica rodam em contêineres Docker no servidor da Fábrica, todos no mesmo padrão. Assim, quem administra o servidor sobe qualquer sistema do mesmo jeito.

## O padrão do servidor

- Cada sistema tem um **`docker-compose.server.yml`** na raiz.
- Os contêineres entram na rede Docker compartilhada **`shared-infra`**, que já existe no servidor.
- O banco é o **MySQL central** da rede (`shared-db-mysql`). Cada sistema tem o próprio banco e o próprio usuário, sem privilégio de administrador.
- As portas são publicadas só no **loopback** (`127.0.0.1`). Quem recebe o acesso externo é o proxy reverso do servidor, que encaminha para elas.
- Cada imagem é construída por um **Dockerfile em estágios**: um estágio compila e o estágio `prod` leva só o necessário para rodar, com um usuário sem privilégio.
- O `.env` do servidor é preenchido a partir do `.env.example` e fica só no servidor.

Esqueleto, para um sistema com API e interface:

```yaml
services:
  backend:
    build: { context: ./backend, target: prod }
    container_name: nomedosistema-backend
    restart: always
    env_file: [.env]
    ports:
      - "127.0.0.1:${BACKEND_PORT_HOST}:3000"
    environment:
      DB_HOST: shared-db-mysql
    volumes:
      - ./uploads:/app/uploads     # só se o sistema recebe arquivos
    networks: [default, shared-infra]

  frontend:
    build: { context: ./frontend, target: prod }
    container_name: nomedosistema-frontend
    restart: always
    ports:
      - "127.0.0.1:${FRONTEND_PORT_HOST}:80"
    networks: [default, shared-infra]

networks:
  default:
  shared-infra:
    external: true
```

As portas do host (`BACKEND_PORT_HOST`, `FRONTEND_PORT_HOST`) são definidas por quem administra o servidor, para não colidirem com as de outro sistema.

Para subir ou atualizar:

```
docker compose -p nomedosistema -f docker-compose.server.yml up -d --build
```

## Banco de dados

- A estrutura do banco muda só por **migração versionada** no repositório. Sincronização automática do ORM (`synchronize`, `ddl-auto=update`) fica desligada fora da máquina de desenvolvimento: ela pode apagar colunas com dados.
- Antes de cada implantação em produção, **backup do banco**, com a restauração testada pelo menos uma vez.

## Homologação a cada Sprint

A partir da Sprint em que o ambiente de homologação estiver disponível, a equipe publica o incremento ao fim de cada Sprint, e a Revisão da Sprint é feita no sistema rodando no servidor, não na máquina de um aluno. Assim a implantação deixa de ficar toda para a última semana.

Registre no Relatório da Sprint o commit que está em homologação.

## Se a implantação em produção falhar

Volte à versão anterior: a imagem ou o commit que estava rodando antes e, se a migração mudou o banco, o backup. A correção vira um item no Product Backlog e segue pelo fluxo normal, de branch e Pull Request. Não se corrige direto no servidor.

## O Manual de Implantação

Fica em `docs/manuais/` e descreve, para quem administra o servidor:

- as variáveis do `.env` e de onde vem cada valor;
- o banco a criar e o usuário dele;
- os comandos para subir, atualizar e voltar à versão anterior;
- como fazer e restaurar o backup;
- como conferir que subiu (o endereço e o que deve aparecer).
