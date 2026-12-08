# 5. Segurança e dados pessoais

Os sistemas da Fábrica guardam dados de alunos, servidores e da comunidade, às vezes de menores de idade e às vezes sensíveis (saúde, deficiência, situação socioeconômica). Um vazamento é problema do câmpus, não só da equipe.

## Senhas e chaves fora do repositório

- O `.env` com os valores reais **nunca** é versionado. O [`.gitignore`](configs/.gitignore) já o exclui.
- No repositório fica só o **`.env.example`**, com os nomes das variáveis e valores vazios ou fictícios, e um comentário em cada uma que não seja óbvia.
- Quem precisa de uma credencial a recebe da pessoa responsável, nunca pelo grupo da turma:

| Credencial | Quem guarda |
|---|---|
| Produção | Quem administra o servidor da Fábrica |
| Homologação | O orientador, numa pasta restrita compartilhada com a equipe do semestre |
| Desenvolvimento | Cada aluno, na própria máquina, com valores locais |

- No fim do semestre, as credenciais de homologação são trocadas e o acesso da turma é retirado.

## Se uma senha ou chave foi para o repositório

Apagar o arquivo **não resolve**: ele continua no histórico do Git e em todos os clones.

1. **Troque a credencial agora**: a senha do banco, a chave do JWT, a senha do e-mail, o token da API.
2. Avise o orientador.
3. Remova o arquivo do repositório e confira se o `.gitignore` o cobre.
4. Só depois, se quiser, limpe o histórico.

O passo 1 é o único que realmente protege.

## Dados pessoais (LGPD)

- Colete só o que o sistema precisa, e diga ao usuário para quê.
- **Nenhum dado pessoal real** em dados de exemplo, testes, prints, manuais ou ferramentas de IA. Use nomes e documentos fictícios.
- A forma de desativar ou excluir os dados de uma pessoa é combinada com o stakeholder.

## Checklist antes de publicar

A **Parte A** é conferida antes da primeira publicação em homologação. A **Parte B**, antes da produção. Item marcado como "não se aplica" precisa de justificativa.

### Parte A: código e dados

**Autenticação e sessão**
- [ ] Senhas guardadas com hash forte (bcrypt, Argon2 ou equivalente)
- [ ] Login limita tentativas repetidas
- [ ] A sessão expira, e o token ou cookie não carrega dado sensível
- [ ] Sessão por cookie: `HttpOnly`, `Secure`, `SameSite` e proteção contra CSRF

**Autorização**
- [ ] Toda operação de escrita verifica a permissão no servidor, não só na tela
- [ ] Ninguém acessa registro de outra pessoa trocando o identificador na URL ou na requisição
- [ ] O caminho negado foi testado: quem não pode é barrado

**Entrada e saída de dados**
- [ ] Dados validados no servidor
- [ ] Consultas ao banco parametrizadas
- [ ] Conteúdo digitado pelo usuário é exibido escapado, sem executar HTML ou script
- [ ] Uploads validados por tipo e tamanho, fora de pasta pública e baixados só por quem tem permissão

**Dependências e segredos**
- [ ] Auditoria das dependências de produção (`npm audit --omit=dev`, `pip-audit`) sem vulnerabilidade crítica ou alta, ou com o risco justificado
- [ ] Nenhum segredo no repositório; chaves trocadas se algum dia foram versionadas
- [ ] O sistema acessa o banco com usuário próprio, sem privilégio de administrador
- [ ] Mensagens de erro e logs sem senhas, tokens ou dados pessoais

**Dados pessoais**
- [ ] Coleta só dos dados necessários, com a finalidade informada ao usuário
- [ ] Dados sensíveis com acesso restrito a quem precisa
- [ ] Dados de menores de idade tratados só no necessário e com acesso restrito
- [ ] Nenhum dado pessoal real em testes, prints, dados de exemplo ou ferramentas de IA
- [ ] Desativação ou exclusão de dados combinada com o stakeholder

### Parte B: produção

Feita pela equipe com quem administra o servidor.

- [ ] Itens da Parte A conferidos de novo na versão que vai para produção
- [ ] Segredos e banco de produção separados dos de homologação
- [ ] HTTPS ativo (ou rede interna justificada) e CORS restrito ao endereço do sistema
- [ ] Modo de depuração e documentação da API desligados
- [ ] Aplicação e contêiner não rodam como administrador (`root`)
